import type { RiskDriver, ScanResult, ThreatIndicator, UserContextMode } from '@/types';
import { FAKE_OFFER_PHRASES, SOCIAL_ENGINEERING_PHRASES, URGENCY_PHRASES } from './threatDictionaries';
import { buildActionableGuidance, buildSafeDecisionSummary } from './guidanceBuilder';

function matchPhrases(text: string, dictionary: ReadonlyArray<string>): string[] {
  return dictionary.filter((phrase) => text.includes(phrase));
}

/**
 * Analyzes text for social-engineering pretexting, coercion, and fake promotional/investment offers.
 * @param rawInput - Message or scenario text to evaluate.
 * @param contextMode - Individual or organization audience mode.
 * @returns Partial ScanResult detailing psychological manipulation and fake offer drivers.
 */
export function analyzeSocialEngineeringHeuristics(
  rawInput: string,
  contextMode: UserContextMode = 'individual'
): Partial<ScanResult> {
  const text = rawInput.toLowerCase();
  const indicators: ThreatIndicator[] = [];
  const whySuspicious: string[] = [];
  const riskDrivers: RiskDriver[] = [];
  let score = 5;

  const urgencyHits = matchPhrases(text, URGENCY_PHRASES);
  const offerHits = matchPhrases(text, FAKE_OFFER_PHRASES);
  const pretextHits = matchPhrases(text, SOCIAL_ENGINEERING_PHRASES);
  const urlMatches = rawInput.match(/(https?:\/\/[^\s]+)/gi) ?? [];

  if (pretextHits.length > 0) {
    const weight = Math.min(35 + pretextHits.length * 10, 55);
    score += weight;
    const ev = pretextHits.slice(0, 3).join(', ');
    whySuspicious.push(`Uses social-engineering coercion or secrecy cues (${ev}).`);
    riskDrivers.push({ factor: 'Social-Engineering Pretext', weight, evidence: ev });
    indicators.push({ name: 'Coercion & Secrecy Tactics', status: 'fail', detail: `Matched: ${ev}` });
  } else {
    indicators.push({ name: 'Coercion & Secrecy Tactics', status: 'pass', detail: 'No authority/secrecy coercion detected' });
  }

  if (offerHits.length > 0) {
    const weight = Math.min(30 + offerHits.length * 10, 50);
    score += weight;
    const ev = offerHits.slice(0, 3).join(', ');
    whySuspicious.push(`Promises unrealistic rewards, giveaways, or guaranteed financial returns (${ev}).`);
    riskDrivers.push({ factor: 'Fake Offer Bait', weight, evidence: ev });
    indicators.push({ name: 'Fake Offer / Prize Bait', status: 'fail', detail: `Unsolicited lure: ${ev}` });
  } else {
    indicators.push({ name: 'Fake Offer / Prize Bait', status: 'pass', detail: 'No unrealistic reward bait detected' });
  }

  if (urgencyHits.length > 0) {
    const weight = 25;
    score += weight;
    const ev = urgencyHits.slice(0, 3).join(', ');
    whySuspicious.push(`Creates artificial deadline panic (${ev}) to bypass careful judgment.`);
    riskDrivers.push({ factor: 'Manufactured Urgency', weight, evidence: ev });
    indicators.push({ name: 'Urgency Manipulation', status: 'warn', detail: `Pressure terms: ${ev}` });
  } else {
    indicators.push({ name: 'Urgency Manipulation', status: 'pass', detail: 'No high-pressure deadline language' });
  }

  if (urlMatches.length > 0) {
    score += 15;
    riskDrivers.push({ factor: 'External Call-to-Action Link', weight: 15, evidence: urlMatches[0] ?? 'link' });
    indicators.push({ name: 'Embedded Link', status: 'warn', detail: `${urlMatches.length} link(s) found` });
  }

  const finalScore = Math.min(Math.max(score, 0), 100);
  const scamCategory =
    offerHits.length > pretextHits.length && offerHits.length > 0
      ? 'Fake Offer'
      : finalScore >= 35
        ? 'Social Engineering'
        : 'Legitimate';

  const threatLevel: ScanResult['threatLevel'] =
    finalScore >= 75 ? 'Scam' : finalScore >= 35 ? 'Suspicious' : 'Safe';

  return {
    threatLevel,
    scamCategory,
    score: finalScore,
    confidence: 95,
    safeDecisionSummary: buildSafeDecisionSummary(threatLevel, scamCategory),
    summary:
      threatLevel === 'Safe'
        ? 'No strong social-engineering or fake-offer indicators detected.'
        : `${scamCategory.toUpperCase()} ALERT: Psychological manipulation or deceptive reward tactics detected.`,
    whySuspicious,
    riskDrivers,
    indicators,
    recommendedActions: buildActionableGuidance(threatLevel, scamCategory, contextMode),
    technicalDetails: { extractedUrls: urlMatches },
  };
}
