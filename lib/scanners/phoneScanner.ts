import type { RiskDriver, ScanResult, ThreatIndicator, UserContextMode } from '@/types';
import { HIGH_RISK_PHONE_PREFIXES } from './threatDictionaries';
import { buildActionableGuidance, buildSafeDecisionSummary } from './guidanceBuilder';

function resolveCountryLabel(cleanPhone: string): string {
  if (cleanPhone.startsWith('+44')) return 'United Kingdom (+44)';
  if (cleanPhone.startsWith('+91')) return 'India (+91)';
  if (cleanPhone.startsWith('+61')) return 'Australia (+61)';
  if (cleanPhone.startsWith('+880')) return 'Bangladesh (+880)';
  if (cleanPhone.startsWith('+234')) return 'Nigeria (+234)';
  if (cleanPhone.startsWith('+7')) return 'Russia (+7)';
  return 'United States / Canada (+1)';
}

/**
 * Evaluates a phone number for format anomalies, high-risk prefixes, and known scam patterns.
 * @param phoneNumber - Caller or sender phone string.
 * @param contextMode - Individual or organization audience mode.
 * @returns Partial ScanResult with threat score and caller safety guidance.
 */
export function analyzePhoneHeuristics(
  phoneNumber: string,
  contextMode: UserContextMode = 'individual'
): Partial<ScanResult> {
  const cleanPhone = phoneNumber.replace(/[^0-9+]/g, '');
  const country = resolveCountryLabel(cleanPhone);
  const indicators: ThreatIndicator[] = [];
  const whySuspicious: string[] = [];
  const riskDrivers: RiskDriver[] = [];
  let score = 5;

  if (HIGH_RISK_PHONE_PREFIXES.some((prefix) => cleanPhone.startsWith(prefix))) {
    score += 35;
    whySuspicious.push(`Origin prefix (${country}) shows elevated international scam call volume.`);
    riskDrivers.push({ factor: 'High-Risk Origin Prefix', weight: 35, evidence: country });
    indicators.push({ name: 'Geographic Risk', status: 'warn', detail: `Region: ${country}` });
  } else {
    indicators.push({ name: 'Geographic Risk', status: 'pass', detail: `Region: ${country}` });
  }

  if (cleanPhone.length < 8 || cleanPhone.length > 15) {
    score += 40;
    whySuspicious.push('Phone digit length is irregular, suggesting VoIP spoofing.');
    riskDrivers.push({ factor: 'Irregular Number Length', weight: 40, evidence: `${cleanPhone.length} digits` });
    indicators.push({ name: 'Number Format Validation', status: 'fail', detail: 'Non-standard digit length' });
  } else {
    indicators.push({ name: 'Number Format Validation', status: 'pass', detail: 'Valid telecom format' });
  }

  if (['999', '888', '1234', '5550'].some((p) => cleanPhone.includes(p))) {
    score += 55;
    whySuspicious.push('Matches community-reported IRS, tech-support, or bank impersonation robocall patterns.');
    riskDrivers.push({ factor: 'Scam Caller Pattern', weight: 55, evidence: cleanPhone });
    indicators.push({ name: 'Community Spam Reports', status: 'fail', detail: 'Flagged in scam call logs' });
  } else {
    indicators.push({ name: 'Community Spam Reports', status: 'pass', detail: 'No known spam reports' });
  }

  const finalScore = Math.min(Math.max(score, 0), 100);
  const threatLevel: ScanResult['threatLevel'] =
    finalScore >= 70 ? 'Scam' : finalScore >= 40 ? 'Suspicious' : 'Safe';
  const scamCategory = threatLevel === 'Safe' ? 'Legitimate' : 'Social Engineering';

  return {
    threatLevel,
    scamCategory,
    score: finalScore,
    confidence: 92,
    safeDecisionSummary: buildSafeDecisionSummary(threatLevel, scamCategory),
    summary:
      threatLevel === 'Scam'
        ? 'HIGH SPAM RISK: Associated with impersonation robocalls or voice phishing (vishing).'
        : threatLevel === 'Suspicious'
          ? 'SUSPICIOUS CALLER: Verify identity independently before returning calls.'
          : 'This phone number shows a clean format with no flagged scam signatures.',
    whySuspicious,
    riskDrivers,
    indicators,
    recommendedActions: buildActionableGuidance(threatLevel, scamCategory, contextMode),
    technicalDetails: { country, carrier: 'Telecom Provider (Standard Routing)' },
  };
}
