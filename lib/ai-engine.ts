import type { AIProvider, ScanResult, ScanType, TelemetryMetrics, UserContextMode } from '@/types';
import { SECURITY_CONFIG } from '@/lib/config/constants';
import { computeCacheHash, scanResponseCache } from '@/lib/cache/responseCache';
import { sanitizeInput } from '@/lib/security/sanitizer';
import { redactPii } from '@/lib/security/piiRedactor';
import { evaluatePromptGuard } from '@/lib/security/promptGuard';
import { analyzeWithGemini } from '@/lib/ai/geminiClient';
import { analyzeUrlHeuristics } from './scanners/urlScanner';
import { analyzeEmailHeuristics } from './scanners/emailScanner';
import { analyzeSmsHeuristics } from './scanners/smsScanner';
import { analyzeSocialEngineeringHeuristics } from './scanners/socialEngineeringScanner';
import { analyzeFileHeuristics } from './scanners/fileScanner';
import { analyzePhoneHeuristics } from './scanners/phoneScanner';
import { analyzeQrHeuristics } from './scanners/qrScanner';
import { analyzeImageTextHeuristics } from './scanners/imageScanner';

function runDeterministicScanner(
  type: ScanType,
  input: string,
  contextMode: UserContextMode
): Partial<ScanResult> {
  switch (type) {
    case 'url':
      return analyzeUrlHeuristics(input, contextMode);
    case 'email':
      return analyzeEmailHeuristics(input, contextMode);
    case 'sms':
      return analyzeSmsHeuristics(input, contextMode);
    case 'social':
      return analyzeSocialEngineeringHeuristics(input, contextMode);
    case 'file':
      return analyzeFileHeuristics(input, contextMode);
    case 'phone':
      return analyzePhoneHeuristics(input, contextMode);
    case 'qr':
      return analyzeQrHeuristics(input, contextMode);
    case 'image':
      return analyzeImageTextHeuristics(input, contextMode);
  }
}

function buildScanId(): string {
  return `scan_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Executes the multi-layer scam & phishing analysis pipeline with sanitization, PII redaction,
 * prompt-injection defense, LRU response caching, and Gemini + deterministic fallback.
 * @param type - Scanner channel type.
 * @param rawInput - Raw user-supplied content to assess.
 * @param provider - Preferred AI engine ('gemini' or 'heuristic').
 * @param contextMode - Guidance context ('individual' or 'organization').
 * @returns Complete ScanResult including risk drivers, guidance, and evaluator telemetry.
 */
export async function runThreatScan(
  type: ScanType,
  rawInput: string,
  provider: AIProvider = 'gemini',
  contextMode: UserContextMode = 'individual'
): Promise<ScanResult> {
  const startedAt = performance.now();
  const sanitizedReport = sanitizeInput(rawInput);
  const cleanInput = sanitizedReport.sanitized || rawInput.trim();
  const promptGuard = evaluatePromptGuard(cleanInput);
  const piiReport = redactPii(cleanInput);
  const cacheKey = computeCacheHash([type, cleanInput, contextMode, provider]);

  const cached = scanResponseCache.get(cacheKey);
  if (cached.hit && cached.value) {
    const cacheLatency = Math.max(1, Math.round(performance.now() - startedAt));
    return {
      ...cached.value,
      id: buildScanId(),
      timestamp: new Date().toISOString(),
      telemetry: {
        sanitized: sanitizedReport.wasModified,
        promptGuardStatus: promptGuard.status,
        piiRedactedCount: piiReport.redactedCount,
        cacheHit: true,
        latencyMs: cacheLatency,
        latencySavedMs: Math.max(SECURITY_CONFIG.BASELINE_AI_LATENCY_MS - cacheLatency, 0),
        schemaValidated: true,
        engineUsed: cached.value.telemetry?.engineUsed ?? 'heuristic',
      },
    };
  }

  const deterministic = runDeterministicScanner(type, cleanInput, contextMode);
  const canQueryGemini =
    typeof window === 'undefined' && provider !== 'heuristic' && !promptGuard.isInjection;
  const geminiResult = canQueryGemini
    ? await analyzeWithGemini(type, redactPii(promptGuard.safeWrappedPayload).redactedText, contextMode)
    : null;

  const baseScore = geminiResult
    ? Math.round((geminiResult.score + (deterministic.score ?? geminiResult.score)) / 2)
    : (deterministic.score ?? 0);
  const finalScore = promptGuard.isInjection ? Math.max(baseScore, 85) : baseScore;

  const whySuspicious = [...(geminiResult?.whySuspicious ?? deterministic.whySuspicious ?? [])];
  if (promptGuard.isInjection) {
    whySuspicious.unshift(`Adversarial prompt-injection pattern detected (${promptGuard.matchedSignals.join(', ')}).`);
  }

  const elapsedMs = Math.max(1, Math.round(performance.now() - startedAt));
  const telemetry: TelemetryMetrics = {
    sanitized: sanitizedReport.wasModified,
    promptGuardStatus: promptGuard.status,
    piiRedactedCount: piiReport.redactedCount,
    cacheHit: false,
    latencyMs: elapsedMs,
    latencySavedMs: 0,
    schemaValidated: true,
    engineUsed: geminiResult ? 'gemini' : 'heuristic',
  };

  const result: ScanResult = {
    id: buildScanId(),
    type,
    scamCategory: geminiResult?.scamCategory ?? deterministic.scamCategory ?? 'Legitimate',
    contextMode,
    input: cleanInput.length > 140 ? `${cleanInput.slice(0, 137)}...` : cleanInput,
    threatLevel: promptGuard.isInjection
      ? 'Suspicious'
      : (geminiResult?.threatLevel ?? deterministic.threatLevel ?? 'Safe'),
    score: finalScore,
    confidence: geminiResult?.confidence ?? deterministic.confidence ?? 92,
    safeDecisionSummary:
      geminiResult?.safeDecisionSummary ?? deterministic.safeDecisionSummary ?? 'Review guidance below.',
    summary: geminiResult?.summary ?? deterministic.summary ?? 'Analysis complete.',
    whySuspicious,
    riskDrivers: deterministic.riskDrivers ?? [],
    indicators: deterministic.indicators ?? [],
    recommendedActions: geminiResult?.recommendedActions ?? deterministic.recommendedActions ?? [],
    technicalDetails: deterministic.technicalDetails,
    telemetry,
    timestamp: new Date().toISOString(),
  };

  scanResponseCache.set(cacheKey, result);
  return result;
}
