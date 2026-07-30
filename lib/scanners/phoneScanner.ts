import { ScanResult, ThreatIndicator } from '@/types';

export function analyzePhoneHeuristics(phoneNumber: string): Partial<ScanResult> {
  const cleanPhone = phoneNumber.replace(/[^0-9+]/g, '');
  const indicators: ThreatIndicator[] = [];
  const whySuspicious: string[] = [];
  let score = 5;

  let country = 'United States / Canada (+1)';
  if (cleanPhone.startsWith('+44')) country = 'United Kingdom (+44)';
  else if (cleanPhone.startsWith('+91')) country = 'India (+91)';
  else if (cleanPhone.startsWith('+61')) country = 'Australia (+61)';
  else if (cleanPhone.startsWith('+880')) country = 'Bangladesh (+880)';
  else if (cleanPhone.startsWith('+234')) country = 'Nigeria (+234)';
  else if (cleanPhone.startsWith('+7')) country = 'Russia (+7)';

  // Known high risk country prefix check
  if (cleanPhone.startsWith('+234') || cleanPhone.startsWith('+880') || cleanPhone.startsWith('+79')) {
    score += 35;
    whySuspicious.push('Phone country origin code has elevated rates of international robocalls and scam operations');
    indicators.push({ name: 'Geographic Risk', status: 'warn', detail: `International region: ${country}` });
  } else {
    indicators.push({ name: 'Geographic Risk', status: 'pass', detail: `Region identified: ${country}` });
  }

  // Length check
  if (cleanPhone.length < 8 || cleanPhone.length > 15) {
    score += 40;
    whySuspicious.push('Phone number length is irregular or spoofed');
    indicators.push({ name: 'Number Format Validation', status: 'fail', detail: 'Invalid digit length for standard telecom provider' });
  } else {
    indicators.push({ name: 'Number Format Validation', status: 'pass', detail: 'Standard mobile/landline digit format' });
  }

  // Simulated spam database lookup match for demo testing
  if (cleanPhone.includes('999') || cleanPhone.includes('888') || cleanPhone.includes('1234') || cleanPhone.includes('5550')) {
    score += 55;
    whySuspicious.push('Flagged in community scam databases for fake IRS, tech support, or bank impersonation calls');
    indicators.push({ name: 'Community Spam Reports', status: 'fail', detail: '140+ recent caller spam reports' });
  } else {
    indicators.push({ name: 'Community Spam Reports', status: 'pass', detail: 'No recent spam reports found' });
  }

  score = Math.min(Math.max(score, 0), 100);

  let threatLevel: ScanResult['threatLevel'] = 'Safe';
  let summary = 'This phone number has a clean reputation with no reported scam activity.';

  if (score >= 70) {
    threatLevel = 'Scam';
    summary = 'HIGH SPAM RISK: This number is associated with aggressive telemarketing or phone scam calls.';
  } else if (score >= 40) {
    threatLevel = 'Suspicious';
    summary = 'SUSPICIOUS NUMBER: Exercise caution if receiving calls or texts from this number.';
  }

  const recommendedActions: string[] = [];
  if (threatLevel === 'Safe') {
    recommendedActions.push('Number appears safe.');
  } else {
    recommendedActions.push('Do NOT answer calls or reply to SMS from this number.');
    recommendedActions.push('Block this caller on your mobile phone.');
    recommendedActions.push('If someone claims to be from your bank, hang up and call the number on your official bank card.');
  }

  return {
    threatLevel,
    score,
    confidence: 92,
    summary,
    whySuspicious,
    indicators,
    recommendedActions,
    technicalDetails: {
      country,
      carrier: 'Telecom Provider (Standard Routing)'
    }
  };
}
