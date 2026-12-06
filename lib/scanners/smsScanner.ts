import type { RiskDriver, ScanResult, ThreatIndicator, UserContextMode } from '@/types';
import { FAKE_OFFER_PHRASES } from './threatDictionaries';
import { buildActionableGuidance, buildSafeDecisionSummary } from './guidanceBuilder';

/**
 * Analyzes SMS or messaging content for OTP theft, bank lockouts, fake offers, and courier scams.
 * @param smsText - Raw SMS, WhatsApp, or chat message text.
 * @param contextMode - Individual or organization audience mode.
 * @returns Partial ScanResult with threat score, whySuspicious reasons, and guidance.
 */
export function analyzeSmsHeuristics(
  smsText: string,
  contextMode: UserContextMode = 'individual'
): Partial<ScanResult> {
  const text = smsText.toLowerCase();
  const indicators: ThreatIndicator[] = [];
  const whySuspicious: string[] = [];
  const riskDrivers: RiskDriver[] = [];
  let score = 5;

  const asksOtp = (text.includes('otp') || text.includes('code') || text.includes('pin')) &&
    (text.includes('share') || text.includes('verify') || text.includes('click') || text.includes('send'));
  if (asksOtp) {
    score += 45;
    whySuspicious.push('Requests an OTP, PIN, or verification code—legitimate banks never ask for codes.');
    riskDrivers.push({ factor: 'OTP / Credential Harvesting', weight: 45, evidence: 'OTP/PIN request detected' });
    indicators.push({ name: 'OTP & Password Request', status: 'fail', detail: 'Requests one-time password sharing' });
  } else {
    indicators.push({ name: 'OTP & Password Request', status: 'pass', detail: 'No OTP sharing requested' });
  }

  const lockoutTerms = ['account blocked', 'kyc expired', 'pan card', 'electricity disconnect', 'bill unpaid', 'bank'];
  if (lockoutTerms.some((term) => text.includes(term))) {
    score += 40;
    whySuspicious.push('Threatens imminent bank lockout or utility disconnection to induce panic.');
    riskDrivers.push({ factor: 'Account Lockout Pretext', weight: 40, evidence: 'Service cutoff threat' });
    indicators.push({ name: 'Account Lockout / KYC Threat', status: 'fail', detail: 'Coercive service cutoff claim' });
  } else {
    indicators.push({ name: 'Account Lockout / KYC Threat', status: 'pass', detail: 'No lockout coercion' });
  }

  const offerMatch = FAKE_OFFER_PHRASES.find((p) => text.includes(p));
  if (offerMatch || text.includes('lottery') || text.includes('claim $')) {
    score += 35;
    whySuspicious.push('Promises unsolicited cash prizes, lottery wins, or free rewards.');
    riskDrivers.push({ factor: 'Fake Prize / Offer', weight: 35, evidence: offerMatch ?? 'unsolicited reward' });
    indicators.push({ name: 'Prize & Fake Offer Bait', status: 'warn', detail: 'Unsolicited reward lure' });
  } else {
    indicators.push({ name: 'Prize & Fake Offer Bait', status: 'pass', detail: 'No unsolicited prize claims' });
  }

  const urlMatches = smsText.match(/(https?:\/\/[^\s]+|\b[a-z0-9-]+\.[a-z]{2,}\/[^\s]*)/gi) ?? [];
  const isDeliveryScam = ['package', 'fedex', 'usps', 'dhl', 'delivery failed'].some((k) => text.includes(k));
  if (isDeliveryScam && urlMatches.length > 0) {
    score += 45;
    whySuspicious.push('Fake courier delivery alert linking to an unverified tracking domain.');
    riskDrivers.push({ factor: 'Courier Smishing Link', weight: 45, evidence: urlMatches[0] ?? 'link' });
    indicators.push({ name: 'Package & Courier Scam', status: 'fail', detail: 'Unofficial delivery tracking link' });
  } else if (urlMatches.length > 0) {
    score += 20;
    whySuspicious.push(`Contains external web link (${urlMatches[0]}) inside SMS text.`);
    riskDrivers.push({ factor: 'External SMS Link', weight: 20, evidence: urlMatches[0] ?? 'link' });
    indicators.push({ name: 'Web Link in Message', status: 'warn', detail: 'SMS includes external link' });
  } else {
    indicators.push({ name: 'Web Link in Message', status: 'pass', detail: 'No external web links included' });
  }

  const finalScore = Math.min(Math.max(score, 0), 100);
  const threatLevel: ScanResult['threatLevel'] =
    finalScore >= 70 ? 'Scam' : finalScore >= 40 ? 'Suspicious' : 'Safe';
  const scamCategory =
    threatLevel === 'Safe' ? 'Legitimate' : offerMatch ? 'Fake Offer' : 'Phishing Message';

  return {
    threatLevel,
    scamCategory,
    score: finalScore,
    confidence: 95,
    safeDecisionSummary: buildSafeDecisionSummary(threatLevel, scamCategory),
    summary:
      threatLevel === 'Scam'
        ? 'SCAM WARNING: Fraudulent message engineered to steal credentials, OTPs, or money.'
        : threatLevel === 'Suspicious'
          ? 'SUSPICIOUS MESSAGE: Verify independently before clicking links or replying.'
          : 'This message appears legitimate with no smishing indicators detected.',
    whySuspicious,
    riskDrivers,
    indicators,
    recommendedActions: buildActionableGuidance(threatLevel, scamCategory, contextMode),
    technicalDetails: { extractedUrls: urlMatches },
  };
}
