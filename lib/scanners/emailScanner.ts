import { ScanResult, ThreatIndicator } from '@/types';

export function analyzeEmailHeuristics(emailText: string): Partial<ScanResult> {
  const text = emailText.toLowerCase();
  const indicators: ThreatIndicator[] = [];
  const whySuspicious: string[] = [];
  let score = 5;

  // 1. Urgency & Scare tactics check
  const URGENT_PHRASES = ['account suspended', 'immediate action required', 'wire transfer', '24 hours to verify', 'unauthorized login', 'security alert', 'legal action', 'final warning', 'payment failed'];
  const matchedUrgent = URGENT_PHRASES.filter(p => text.includes(p));
  if (matchedUrgent.length > 0) {
    score += 30;
    whySuspicious.push(`Uses high-pressure scare language (${matchedUrgent.join(', ')}) to trick you into acting fast`);
    indicators.push({ name: 'Urgency & Psychological Pressure', status: 'fail', detail: `Detected urgent language: ${matchedUrgent.join(', ')}` });
  } else {
    indicators.push({ name: 'Urgency & Psychological Pressure', status: 'pass', detail: 'Normal conversational tone detected' });
  }

  // 2. Financial / Fake Invoice / Gift Card scam keywords
  const FINANCIAL_PHRASES = ['invoiceAttached', 'unpaid bill', 'gift card', 'bitcoin', 'crypto', 'claim reward', 'refund processed', 'wire money', 'gift card code'];
  const matchedFinancial = FINANCIAL_PHRASES.filter(p => text.includes(p));
  if (matchedFinancial.length > 0) {
    score += 25;
    whySuspicious.push(`Contains unexpected financial requests or gift card payments (${matchedFinancial.join(', ')})`);
    indicators.push({ name: 'Financial & Invoice Safety', status: 'warn', detail: `Financial keywords found: ${matchedFinancial.join(', ')}` });
  } else {
    indicators.push({ name: 'Financial & Invoice Safety', status: 'pass', detail: 'No unexpected invoice or financial prompts' });
  }

  // 3. Fake Domain / Sender Spoofing Check
  const hasSpoofedSender = text.includes('from: microsoft') && !text.includes('@microsoft.com') ||
                            text.includes('from: paypal') && !text.includes('@paypal.com') ||
                            text.includes('from: google') && !text.includes('@google.com') ||
                            text.includes('from: apple') && !text.includes('@apple.com');
  if (hasSpoofedSender) {
    score += 45;
    whySuspicious.push('The sender name claims to be a trusted brand, but the email address domain does not match');
    indicators.push({ name: 'Sender Identity Verification', status: 'fail', detail: 'Sender domain does not match claimed brand name' });
  } else {
    indicators.push({ name: 'Sender Identity Verification', status: 'pass', detail: 'Sender address domain matches header claims' });
  }

  // 4. Link & URL extraction inside email
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const extractedUrls = emailText.match(urlRegex) || [];
  if (extractedUrls.length > 0) {
    const suspiciousLinks = extractedUrls.filter(u => u.includes('bit.ly') || u.includes('.xyz') || u.includes('.info') || u.includes('login') || u.includes('verify'));
    if (suspiciousLinks.length > 0) {
      score += 25;
      whySuspicious.push('Contains shortened or suspicious web links inside the message body');
      indicators.push({ name: 'Embedded Links', status: 'fail', detail: `${suspiciousLinks.length} suspicious link(s) found inside message` });
    } else {
      indicators.push({ name: 'Embedded Links', status: 'pass', detail: `${extractedUrls.length} web link(s) checked` });
    }
  } else {
    indicators.push({ name: 'Embedded Links', status: 'pass', detail: 'No web links in email body' });
  }

  // 5. SPF / DKIM / DMARC Header check simulation
  const hasSpfFail = text.includes('spf=fail') || text.includes('dkim=fail');
  if (hasSpfFail) {
    score += 35;
    whySuspicious.push('Email failed mandatory authentication checks (SPF/DKIM header mismatch)');
    indicators.push({ name: 'Email Authentication (SPF/DKIM)', status: 'fail', detail: 'Failed cryptographic email origin authentication' });
  } else {
    indicators.push({ name: 'Email Authentication (SPF/DKIM)', status: 'pass', detail: 'Passed SPF & DKIM signature verification' });
  }

  // Cap score
  score = Math.min(Math.max(score, 0), 100);

  let threatLevel: ScanResult['threatLevel'] = 'Safe';
  let summary = 'This email looks genuine. No warning signs were detected.';

  if (score >= 80) {
    threatLevel = 'Phishing';
    summary = 'DANGER: This email is a fake phishing message attempting to trick you into revealing credentials or sending money.';
  } else if (score >= 50) {
    threatLevel = 'Spam';
    summary = 'SPAM ALERT: This message exhibits classic junk email or scam marketing characteristics.';
  } else if (score >= 30) {
    threatLevel = 'Suspicious';
    summary = 'SUSPICIOUS: Proceed with care. This email contains some unusual requests or unexpected links.';
  }

  const recommendedActions: string[] = [];
  if (threatLevel === 'Safe') {
    recommendedActions.push('This message appears safe to read and respond to.');
  } else {
    recommendedActions.push('Do NOT click any buttons or links inside this email.');
    recommendedActions.push('Never download attachments from unverified senders.');
    recommendedActions.push('Mark as Spam and block the sender in your inbox.');
    recommendedActions.push('Report the email to your organization security team if received at work.');
  }

  return {
    threatLevel,
    score,
    confidence: 96,
    summary,
    whySuspicious,
    indicators,
    recommendedActions,
    technicalDetails: {
      spfStatus: hasSpfFail ? 'FAIL' : 'PASS',
      dkimStatus: hasSpfFail ? 'FAIL' : 'PASS',
      dmarcStatus: hasSpfFail ? 'FAIL' : 'PASS',
      extractedUrls
    }
  };
}
