import type { ScanResult, UserContextMode } from '@/types';
import { analyzeUrlHeuristics } from './urlScanner';
import { analyzeSmsHeuristics } from './smsScanner';
import { analyzeSocialEngineeringHeuristics } from './socialEngineeringScanner';
import { buildActionableGuidance, buildSafeDecisionSummary } from './guidanceBuilder';

/**
 * Analyzes text extracted from screenshots or images for embedded scam links and coercion cues.
 * @param extractedText - OCR text or pasted screenshot caption.
 * @param contextMode - Individual or organization audience mode.
 * @returns Partial ScanResult evaluating screenshot text risk.
 */
export function analyzeImageTextHeuristics(
  extractedText: string,
  contextMode: UserContextMode = 'individual'
): Partial<ScanResult> {
  const text = extractedText.trim();
  if (!text) {
    return {
      threatLevel: 'Safe',
      scamCategory: 'Legitimate',
      score: 0,
      confidence: 85,
      safeDecisionSummary: buildSafeDecisionSummary('Safe', 'Legitimate'),
      summary: 'No readable text, URLs, or phone numbers were supplied from this image.',
      whySuspicious: [],
      riskDrivers: [],
      indicators: [{ name: 'OCR Text Extraction', status: 'pass', detail: 'No text triggers present' }],
      recommendedActions: buildActionableGuidance('Safe', 'Legitimate', contextMode),
    };
  }

  const urls = text.match(/(https?:\/\/[^\s]+|\b[a-z0-9-]+\.[a-z]{2,}\/[^\s]*)/gi) ?? [];
  if (urls[0]) {
    const urlResult = analyzeUrlHeuristics(urls[0], contextMode);
    return {
      ...urlResult,
      summary: `Screenshot Scan (${urls[0]}): ${urlResult.summary ?? ''}`,
      technicalDetails: { ...urlResult.technicalDetails, extractedUrls: urls },
    };
  }

  const smsResult = analyzeSmsHeuristics(text, contextMode);
  const socialResult = analyzeSocialEngineeringHeuristics(text, contextMode);
  const best = (socialResult.score ?? 0) > (smsResult.score ?? 0) ? socialResult : smsResult;

  return {
    ...best,
    summary: `Screenshot OCR Scan: ${best.summary ?? ''}`,
  };
}
