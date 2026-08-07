import { ScanResult, SecurityStats } from '@/types';

const STORAGE_KEY = 'spamdr_scan_history';
const SETTINGS_KEY = 'spamdr_user_settings';
const LEGACY_STORAGE_KEY = 'shieldai_scan_history';

export const INITIAL_SAMPLE_SCANS: ScanResult[] = [
  {
    id: 'scan_001',
    type: 'url',
    input: 'https://micros0ft-security-update.info/login',
    threatLevel: 'Phishing',
    score: 94,
    confidence: 98,
    summary: 'HIGH RISK: Fake Microsoft login page designed to steal passwords.',
    whySuspicious: [
      'Uses fake lookalike domain (micros0ft replaced o with 0)',
      'High-risk .info domain extension',
      'Unverified IP reputation flagged for credential phishing'
    ],
    indicators: [
      { name: 'Brand Safety & Typosquatting', status: 'fail', detail: 'Impersonating Microsoft' },
      { name: 'Domain Extension', status: 'warn', detail: '.info TLD elevated risk' },
      { name: 'Encryption (HTTPS)', status: 'pass', detail: 'SSL Present' }
    ],
    recommendedActions: [
      'Do NOT enter your email or password on this page.',
      'Close this browser tab immediately.',
      'Report this URL to Google Safe Browsing.'
    ],
    timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString() // 12 mins ago
  },
  {
    id: 'scan_002',
    type: 'sms',
    input: 'URGENT: Your Bank account is locked! Share OTP 849201 to verify identity now or face $500 penalty.',
    threatLevel: 'Scam',
    score: 88,
    confidence: 96,
    summary: 'SCAM WARNING: Urgent fake bank lockout asking for OTP verification.',
    whySuspicious: [
      'Requests sharing a 6-digit One-Time Password (OTP)',
      'Uses aggressive scare language threatening financial penalties'
    ],
    indicators: [
      { name: 'OTP Request', status: 'fail', detail: 'Requested OTP sharing over SMS' },
      { name: 'Account Lock Threat', status: 'fail', detail: 'Fake urgency pressure tactic' }
    ],
    recommendedActions: [
      'Never reveal OTP codes to anyone under any circumstances.',
      'Block the sender phone number on your device.'
    ],
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString() // 45 mins ago
  },
  {
    id: 'scan_003',
    type: 'email',
    input: 'Subject: Invoice Attached #9482 from Billing Dept. Download invoice_march.docm to review payment.',
    threatLevel: 'Malware',
    score: 92,
    confidence: 95,
    summary: 'MALWARE HAZARD: Contains a macro-enabled document (.docm) capable of infecting your computer.',
    whySuspicious: [
      'Attachment is a macro-enabled document file (.docm)',
      'Sender domain does not match claimed company header'
    ],
    indicators: [
      { name: 'Macro Scripting', status: 'fail', detail: '.docm file contains execution scripts' },
      { name: 'Sender Identity', status: 'warn', detail: 'Unverified email origin' }
    ],
    recommendedActions: [
      'Do NOT download or open invoice_march.docm.',
      'Delete the email and clear your trash folder.'
    ],
    timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString() // 3 hours ago
  },
  {
    id: 'scan_004',
    type: 'url',
    input: 'https://github.com/trending',
    threatLevel: 'Safe',
    score: 0,
    confidence: 99,
    summary: 'Legitimate website. Verified domain owned by GitHub / Microsoft.',
    whySuspicious: [],
    indicators: [
      { name: 'Domain Reputation', status: 'pass', detail: 'Trusted domain' },
      { name: 'Encryption (HTTPS)', status: 'pass', detail: 'Valid SSL Certificate' }
    ],
    recommendedActions: [
      'Safe to navigate.'
    ],
    timestamp: new Date(Date.now() - 1000 * 60 * 360).toISOString()
  }
];

export function getStoredScans(): ScanResult[] {
  if (typeof window === 'undefined') return INITIAL_SAMPLE_SCANS;
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      raw = localStorage.getItem(LEGACY_STORAGE_KEY);
    }
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SAMPLE_SCANS));
      return INITIAL_SAMPLE_SCANS;
    }
    return JSON.parse(raw);
  } catch (e) {
    return INITIAL_SAMPLE_SCANS;
  }
}

export function saveScanResult(result: ScanResult): ScanResult[] {
  const current = getStoredScans();
  const updated = [result, ...current];
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
  return updated;
}

export function deleteScanResult(id: string): ScanResult[] {
  const current = getStoredScans();
  const updated = current.filter(s => s.id !== id);
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
  return updated;
}

export function computeSecurityStats(scans: ScanResult[]): SecurityStats {
  const totalScans = scans.length;
  let threatsDetected = 0;
  let safeMessages = 0;
  let spamMessages = 0;
  let phishingAttempts = 0;
  let maliciousUrls = 0;
  let totalScore = 0;

  for (const s of scans) {
    totalScore += s.score;
    if (s.threatLevel === 'Safe') {
      safeMessages++;
    } else {
      threatsDetected++;
      if (s.threatLevel === 'Phishing') phishingAttempts++;
      else if (s.threatLevel === 'Spam' || s.threatLevel === 'Scam') spamMessages++;
      else if (s.threatLevel === 'Malware') maliciousUrls++;
    }
  }

  const averageRiskScore = totalScans > 0 ? Math.round(totalScore / totalScans) : 0;

  return {
    totalScans,
    threatsDetected,
    safeMessages,
    spamMessages,
    phishingAttempts,
    maliciousUrls,
    averageRiskScore
  };
}
