import type { RiskDriver, ScanResult, ThreatIndicator, UserContextMode } from '@/types';
import { FAKE_OFFER_PHRASES, URGENCY_PHRASES } from './threatDictionaries';
import { buildActionableGuidance, buildSafeDecisionSummary } from './guidanceBuilder';

const FINANCIAL_PHRASES = [
  'invoiceattached', 'unpaid bill', 'gift card', 'bitcoin',
  'crypto', 'claim reward', 'refund processed', 'wire money',
];

function hasSpoofedBrandSender(text: string): boolean {
  const checks: ReadonlyArray<[string, string]> = [
    ['from: microsoft', '@microsoft.com'],
    ['from: paypal', '@paypal.com'],
    ['from: google', '@google.com'],
    ['from: apple', '@apple.com'],
    ['from: amazon', '@amazon.com'],
  ];
  return checks.some(([claim, domain]) => text.includes(claim) && !text.includes(domain));
}

function classifyEmailRisk(score: number): { threatLevel: ScanResult['threatLevel']; summary: string } {
  if (score >= 80) {
    return {
      threatLevel: 'Phishing',
      summary: 'DANGER: Suspicious phishing email attempting to harvest credentials or coerce payment.',
    };
  }
  if (score >= 50) {
    return {
      threatLevel: 'Spam',
      summary: 'SPAM / SCAM ALERT: Exhibits classic deceptive marketing or fake invoice traits.',
    };
  }
  if (score >= 30) {
    return {
      threatLevel: 'Suspicious',
      summary: 'SUSPICIOUS: Unusual requests or unverified links detected in this email.',
    };
  }
  return {
    threatLevel: 'Safe',
    summary: 'This email appears genuine with no strong phishing or spoofing signals.',
  };
}

/**
 * Analyzes email headers and body content for spoofing, urgency, financial lures, and risky links.
 * @param emailText - Raw email headers and/or body text.
 * @param contextMode - Individual or organization audience mode.
 * @returns Partial ScanResult explaining risk drivers and protective actions.
 */
export function analyzeEmailHeuristics(
  emailText: string,
  contextMode: UserContextMode = 'individual'
): Partial<ScanResult> {
  const text = emailText.toLowerCase();
  const indicators: ThreatIndicator[] = [];
  const whySuspicious: string[] = [];
  const riskDrivers: RiskDriver[] = [];
  let score = 5;

  const urgentHits = URGENCY_PHRASES.filter((p) => text.includes(p));
  if (urgentHits.length > 0) {
    score += 30;
    const ev = urgentHits.slice(0, 3).join(', ');
    whySuspicious.push(`Uses high-pressure scare language (${ev}) to force hasty decisions.`);
    riskDrivers.push({ factor: 'Urgency & Scare Tactics', weight: 30, evidence: ev });
    indicators.push({ name: 'Urgency & Psychological Pressure', status: 'fail', detail: `Detected: ${ev}` });
  } else {
    indicators.push({ name: 'Urgency & Psychological Pressure', status: 'pass', detail: 'Normal conversational tone' });
  }

  const finHits = [...FINANCIAL_PHRASES, ...FAKE_OFFER_PHRASES].filter((p) => text.includes(p));
  if (finHits.length > 0) {
    score += 25;
    const ev = finHits.slice(0, 3).join(', ');
    whySuspicious.push(`Contains unexpected financial demands or prize lures (${ev}).`);
    riskDrivers.push({ factor: 'Financial / Offer Lure', weight: 25, evidence: ev });
    indicators.push({ name: 'Financial & Offer Safety', status: 'warn', detail: `Matched: ${ev}` });
  } else {
    indicators.push({ name: 'Financial & Offer Safety', status: 'pass', detail: 'No unexpected payment or prize lures' });
  }

  if (hasSpoofedBrandSender(text)) {
    score += 45;
    whySuspicious.push('Sender display name impersonates a major brand from an unrelated email domain.');
    riskDrivers.push({ factor: 'Sender Domain Spoofing', weight: 45, evidence: 'Display name/domain mismatch' });
    indicators.push({ name: 'Sender Identity Verification', status: 'fail', detail: 'Brand/domain mismatch' });
  } else {
    indicators.push({ name: 'Sender Identity Verification', status: 'pass', detail: 'No obvious sender spoofing' });
  }

  const extractedUrls = emailText.match(/(https?:\/\/[^\s]+)/g) ?? [];
  const riskyUrls = extractedUrls.filter(
    (u) => u.includes('bit.ly') || u.includes('.xyz') || u.includes('.info') || u.includes('login') || u.includes('verify')
  );
  if (riskyUrls.length > 0) {
    score += 25;
    whySuspicious.push('Contains shortened or suspicious authentication links inside the email body.');
    riskDrivers.push({ factor: 'Suspicious Embedded Links', weight: 25, evidence: riskyUrls[0] ?? '' });
    indicators.push({ name: 'Embedded Links', status: 'fail', detail: `${riskyUrls.length} suspicious link(s) found` });
  } else {
    indicators.push({ name: 'Embedded Links', status: 'pass', detail: `${extractedUrls.length} link(s) checked` });
  }

  const hasSpfFail = text.includes('spf=fail') || text.includes('dkim=fail') || text.includes('dmarc=fail');
  if (hasSpfFail) {
    score += 35;
    whySuspicious.push('Email failed cryptographic origin authentication (SPF/DKIM/DMARC).');
    riskDrivers.push({ factor: 'SPF/DKIM Failure', weight: 35, evidence: 'Authentication header failure' });
    indicators.push({ name: 'Email Authentication (SPF/DKIM)', status: 'fail', detail: 'Header verification failed' });
  } else {
    indicators.push({ name: 'Email Authentication (SPF/DKIM)', status: 'pass', detail: 'No SPF/DKIM failure markers' });
  }

  const finalScore = Math.min(Math.max(score, 0), 100);
  const { threatLevel, summary } = classifyEmailRisk(finalScore);
  const scamCategory = threatLevel === 'Safe' ? 'Legitimate' : 'Suspicious Email';

  return {
    threatLevel,
    scamCategory,
    score: finalScore,
    confidence: 96,
    safeDecisionSummary: buildSafeDecisionSummary(threatLevel, scamCategory),
    summary,
    whySuspicious,
    riskDrivers,
    indicators,
    recommendedActions: buildActionableGuidance(threatLevel, scamCategory, contextMode),
    technicalDetails: {
      spfStatus: hasSpfFail ? 'FAIL' : 'PASS',
      dkimStatus: hasSpfFail ? 'FAIL' : 'PASS',
      dmarcStatus: hasSpfFail ? 'FAIL' : 'PASS',
      extractedUrls,
    },
  };
}
