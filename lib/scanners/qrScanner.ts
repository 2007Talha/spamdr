import type { ScanResult, UserContextMode } from '@/types';
import { analyzeUrlHeuristics } from './urlScanner';
import { buildActionableGuidance, buildSafeDecisionSummary } from './guidanceBuilder';

/**
 * Evaluates decoded QR code payloads by routing embedded URLs to the URL scam analyzer.
 * @param qrPayload - Decoded QR string or URL payload.
 * @param contextMode - Individual or organization audience mode.
 * @returns Partial ScanResult explaining QR link or text safety.
 */
export function analyzeQrHeuristics(
  qrPayload: string,
  contextMode: UserContextMode = 'individual'
): Partial<ScanResult> {
  const clean = qrPayload.trim();
  if (clean.startsWith('http://') || clean.startsWith('https://') || clean.includes('.')) {
    const urlResult = analyzeUrlHeuristics(clean, contextMode);
    return {
      ...urlResult,
      summary: `QR Code Target: ${urlResult.summary ?? 'Evaluated link.'}`,
      technicalDetails: {
        ...urlResult.technicalDetails,
        extractedUrls: [clean],
      },
    };
  }

  return {
    threatLevel: 'Safe',
    scamCategory: 'Legitimate',
    score: 10,
    confidence: 90,
    safeDecisionSummary: buildSafeDecisionSummary('Safe', 'Legitimate'),
    summary: 'QR code contains plain text or contact data rather than an external web link.',
    whySuspicious: [],
    riskDrivers: [],
    indicators: [{ name: 'QR Payload Type', status: 'pass', detail: 'Non-URL text payload' }],
    recommendedActions: buildActionableGuidance('Safe', 'Legitimate', contextMode),
  };
}
