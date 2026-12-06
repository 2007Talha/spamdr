import { describe, it, expect } from 'vitest';
import { analyzeUrlHeuristics } from '@/lib/scanners/urlScanner';
import { analyzeEmailHeuristics } from '@/lib/scanners/emailScanner';
import { analyzeSmsHeuristics } from '@/lib/scanners/smsScanner';
import { analyzeSocialEngineeringHeuristics } from '@/lib/scanners/socialEngineeringScanner';
import { analyzeFileHeuristics } from '@/lib/scanners/fileScanner';
import { analyzePhoneHeuristics } from '@/lib/scanners/phoneScanner';
import { detectScanChannel } from '@/lib/scanners/autoDetect';

describe('Tier 1: Deterministic Scam & Threat Scanner Algorithms', () => {
  it('flags brand typosquatting URLs as Phishing with high risk score', () => {
    const res = analyzeUrlHeuristics('https://micros0ft-security-update.info/login');
    expect(res.threatLevel).toBe('Phishing');
    expect(res.scamCategory).toBe('Fraudulent Website');
    expect(res.score).toBeGreaterThanOrEqual(80);
    expect(res.whySuspicious?.length).toBeGreaterThan(0);
  });

  it('classifies legitimate trusted URLs as Safe within bounds', () => {
    const res = analyzeUrlHeuristics('https://github.com/trending');
    expect(res.threatLevel).toBe('Safe');
    expect(res.score).toBeLessThanOrEqual(20);
  });

  it('detects spoofed email senders with spf=fail and urgency pressure', () => {
    const res = analyzeEmailHeuristics(
      'From: PayPal Support <alert@weird-domain.xyz>\nspf=fail\nAccount suspended! 24 hours to verify at http://bit.ly/fake',
      'organization'
    );
    expect(res.threatLevel).toBe('Phishing');
    expect(res.technicalDetails?.spfStatus).toBe('FAIL');
    expect(res.recommendedActions?.some((a) => a.includes('SOC') || a.includes('Quarantine'))).toBe(true);
  });

  it('flags SMS OTP theft requests as Scam', () => {
    const res = analyzeSmsHeuristics('URGENT: Bank account blocked! Share OTP 849201 to verify.');
    expect(res.threatLevel).toBe('Scam');
    expect(res.score).toBeGreaterThanOrEqual(70);
  });

  it('identifies Fake Offers and Social-Engineering secrecy coercion', () => {
    const res = analyzeSocialEngineeringHeuristics(
      'Congratulations! You won $5000. Keep this confidential and send gift card code right now.'
    );
    expect(res.threatLevel).toBe('Scam');
    expect(res.riskDrivers?.length).toBeGreaterThanOrEqual(2);
  });

  it('detects double-extension malware disguises and dangerous executables', () => {
    const res = analyzeFileHeuristics('invoice_2026.pdf.exe');
    expect(res.threatLevel).toBe('Malware');
    expect(res.score).toBe(100);
    expect(res.technicalDetails?.executableContent).toBe(true);
  });

  it('evaluates suspicious international caller prefixes and spam patterns', () => {
    const res = analyzePhoneHeuristics('+234 812 999 1234');
    expect(res.threatLevel).toBe('Scam');
    expect(res.technicalDetails?.country).toContain('Nigeria');
  });

  it('auto-detects URL, email, SMS, phone, file, and fake-offer channels accurately', () => {
    expect(detectScanChannel('https://paypa1-verify.xyz')).toBe('url');
    expect(detectScanChannel('From: alert@bank.com\nSubject: Urgent')).toBe('email');
    expect(detectScanChannel('Share OTP 441290 to unlock bank')).toBe('sms');
    expect(detectScanChannel('Congratulations! You won $5000 gift card')).toBe('social');
    expect(detectScanChannel('invoice.docm')).toBe('file');
    expect(detectScanChannel('+1 888-234-9012')).toBe('phone');
  });
});
