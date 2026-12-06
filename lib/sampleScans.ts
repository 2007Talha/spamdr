import type { ScanResult } from '@/types';

const nowMs = Date.now();

export const INITIAL_SAMPLE_SCANS: ScanResult[] = [
  {
    id: 'scan_001',
    type: 'url',
    scamCategory: 'Fraudulent Website',
    contextMode: 'individual',
    input: 'https://micros0ft-security-update.info/login',
    threatLevel: 'Phishing',
    score: 94,
    confidence: 98,
    safeDecisionSummary: 'Do NOT trust or engage (Fraudulent Website). Close the tab and never enter passwords.',
    summary: 'HIGH RISK: Fake Microsoft login page designed to steal credentials.',
    whySuspicious: [
      'Uses lookalike domain (micros0ft replaces o with 0).',
      'Hosted on high-risk .info extension.',
      'Matched known credential-harvesting phishing patterns.',
    ],
    riskDrivers: [
      { factor: 'Brand Typosquatting', weight: 55, evidence: 'microsoft.com' },
      { factor: 'High-Risk TLD', weight: 30, evidence: '.info' },
    ],
    indicators: [
      { name: 'Brand Safety', status: 'fail', detail: 'Impersonating Microsoft' },
      { name: 'Domain Extension (TLD)', status: 'warn', detail: '.info TLD elevated risk' },
      { name: 'Encryption (HTTPS)', status: 'pass', detail: 'TLS Present' },
    ],
    recommendedActions: [
      'Do NOT enter your email or password on this page.',
      'Close this browser tab immediately.',
      'Report this URL to your security team or Google Safe Browsing.',
    ],
    timestamp: new Date(nowMs - 1000 * 60 * 12).toISOString(),
  },
  {
    id: 'scan_002',
    type: 'sms',
    scamCategory: 'Phishing Message',
    contextMode: 'individual',
    input: 'URGENT: Your Bank account is locked! Share OTP 849201 to verify identity now or face $500 penalty.',
    threatLevel: 'Scam',
    score: 88,
    confidence: 96,
    safeDecisionSummary: 'Do NOT trust or engage (Phishing Message). Never share OTP codes.',
    summary: 'SCAM WARNING: Urgent fake bank lockout asking for OTP verification.',
    whySuspicious: [
      'Requests sharing a One-Time Password (OTP).',
      'Uses aggressive scare language threatening financial penalties.',
    ],
    riskDrivers: [
      { factor: 'OTP / Credential Harvesting', weight: 45, evidence: 'OTP request' },
      { factor: 'Account Lockout Pretext', weight: 40, evidence: 'Service cutoff threat' },
    ],
    indicators: [
      { name: 'OTP & Password Request', status: 'fail', detail: 'Requested OTP sharing over SMS' },
      { name: 'Account Lockout Threat', status: 'fail', detail: 'Fake urgency pressure tactic' },
    ],
    recommendedActions: [
      'Never reveal OTP codes to anyone under any circumstances.',
      'Block the sender phone number on your device.',
    ],
    timestamp: new Date(nowMs - 1000 * 60 * 45).toISOString(),
  },
  {
    id: 'scan_003',
    type: 'social',
    scamCategory: 'Fake Offer',
    contextMode: 'individual',
    input: 'Congratulations! You won $2,500 bonus. Keep this confidential and click http://claim-gift-bonus.xyz',
    threatLevel: 'Scam',
    score: 86,
    confidence: 95,
    safeDecisionSummary: 'Do NOT trust or engage (Fake Offer). Unsolicited prize claims are bait.',
    summary: 'FAKE OFFER ALERT: Unsolicited cash reward combined with secrecy coercion.',
    whySuspicious: [
      'Promises unrealistic prize money (congratulations, you won).',
      'Uses secrecy cues (keep this confidential).',
    ],
    riskDrivers: [
      { factor: 'Fake Offer Bait', weight: 45, evidence: 'congratulations, you won' },
      { factor: 'Social-Engineering Pretext', weight: 35, evidence: 'keep this confidential' },
    ],
    indicators: [
      { name: 'Fake Offer / Prize Bait', status: 'fail', detail: 'Unsolicited cash reward lure' },
      { name: 'Coercion & Secrecy Tactics', status: 'fail', detail: 'Secrecy request detected' },
    ],
    recommendedActions: [
      'Do NOT click the reward claim link or pay any processing fee.',
      'Delete and report the message as spam.',
    ],
    timestamp: new Date(nowMs - 1000 * 60 * 120).toISOString(),
  },
  {
    id: 'scan_004',
    type: 'url',
    scamCategory: 'Legitimate',
    contextMode: 'individual',
    input: 'https://github.com/trending',
    threatLevel: 'Safe',
    score: 5,
    confidence: 99,
    safeDecisionSummary: 'Low risk detected. Standard verification passed.',
    summary: 'Legitimate website. Verified domain owned by GitHub.',
    whySuspicious: [],
    riskDrivers: [],
    indicators: [
      { name: 'Brand Safety', status: 'pass', detail: 'Trusted domain' },
      { name: 'Encryption (HTTPS)', status: 'pass', detail: 'Valid TLS connection' },
    ],
    recommendedActions: ['Safe to navigate while verifying the address bar domain.'],
    timestamp: new Date(nowMs - 1000 * 60 * 360).toISOString(),
  },
];
