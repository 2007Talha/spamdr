import { ScanResult, ThreatIndicator } from '@/types';

export function analyzeSmsHeuristics(smsText: string): Partial<ScanResult> {
  const text = smsText.toLowerCase();
  const indicators: ThreatIndicator[] = [];
  const whySuspicious: string[] = [];
  let score = 5;

  // 1. OTP Scam Check
  if ((text.includes('otp') || text.includes('code') || text.includes('pin')) && (text.includes('share') || text.includes('verify') || text.includes('click'))) {
    score += 45;
    whySuspicious.push('Asks for an OTP or security code, which legitimate banks never request over SMS');
    indicators.push({ name: 'OTP & Password Request', status: 'fail', detail: 'Message requests one-time password sharing' });
  } else {
    indicators.push({ name: 'OTP & Password Request', status: 'pass', detail: 'No OTP sharing requested' });
  }

  // 2. Bank / KYC / Account Blocked Fraud
  if (text.includes('bank') || text.includes('account blocked') || text.includes('kyc expired') || text.includes('pan card') || text.includes('electricity disconnect') || text.includes('bill unpaid')) {
    score += 40;
    whySuspicious.push('Claims your bank account or service will be blocked/disconnected unless you click a link');
    indicators.push({ name: 'Account Lockout / KYC Threat', status: 'fail', detail: 'Scam pressure tactic threatening service cutoff' });
  } else {
    indicators.push({ name: 'Account Lockout / KYC Threat', status: 'pass', detail: 'No account lockout threats' });
  }

  // 3. Prize / Lottery / Reward / Free Money
  if (text.includes('congratulations') || text.includes('won') || text.includes('lottery') || text.includes('claim $') || text.includes('cash reward') || text.includes('free gift')) {
    score += 35;
    whySuspicious.push('Promises free money, prizes, or unexpected cash rewards');
    indicators.push({ name: 'Prize & Gift Promises', status: 'warn', detail: 'Offers unsolicited financial rewards or gifts' });
  } else {
    indicators.push({ name: 'Prize & Gift Promises', status: 'pass', detail: 'No unsolicited prize claims' });
  }

  // 4. Delivery / Package Scam
  if (text.includes('package') || text.includes('fedex') || text.includes('usps') || text.includes('dhl') || text.includes('delivery failed') || text.includes('update address')) {
    if (text.includes('http://') || text.includes('https://') || text.includes('.link') || text.includes('.top') || text.includes('bit.ly')) {
      score += 45;
      whySuspicious.push('Fake delivery notice containing an unverified tracking web link');
      indicators.push({ name: 'Package & Courier Scam', status: 'fail', detail: 'Delivery notification contains unofficial link' });
    }
  }

  // 5. Shortened / Suspicious URL in SMS
  const urlMatches = smsText.match(/(https?:\/\/[^\s]+|\b[a-z0-9-]+\.[a-z]{2,}\/[^\s]*)/gi) || [];
  if (urlMatches.length > 0) {
    score += 20;
    whySuspicious.push(`Contains web link (${urlMatches[0]}) in SMS text`);
    indicators.push({ name: 'Web Link in Message', status: 'warn', detail: 'SMS includes external link' });
  } else {
    indicators.push({ name: 'Web Link in Message', status: 'pass', detail: 'No external web links included' });
  }

  score = Math.min(Math.max(score, 0), 100);

  let threatLevel: ScanResult['threatLevel'] = 'Safe';
  let summary = 'This SMS message appears legitimate.';

  if (score >= 70) {
    threatLevel = 'Scam';
    summary = 'SCAM WARNING: This SMS is a fraudulent message designed to steal money or account credentials.';
  } else if (score >= 40) {
    threatLevel = 'Suspicious';
    summary = 'SUSPICIOUS SMS: Be careful. Do not click links or respond with personal information.';
  }

  const recommendedActions: string[] = [];
  if (threatLevel === 'Safe') {
    recommendedActions.push('No immediate security risks detected.');
  } else {
    recommendedActions.push('NEVER share OTP codes or PIN numbers with anyone.');
    recommendedActions.push('Do NOT click links in SMS messages from unknown senders.');
    recommendedActions.push('Block the sender phone number immediately.');
    recommendedActions.push('If a bank is mentioned, call your bank using the official phone number on your card.');
  }

  return {
    threatLevel,
    score,
    confidence: 95,
    summary,
    whySuspicious,
    indicators,
    recommendedActions,
    technicalDetails: {
      extractedUrls: urlMatches
    }
  };
}
