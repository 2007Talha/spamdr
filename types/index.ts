export type ScanType = 'url' | 'email' | 'sms' | 'qr' | 'file' | 'phone' | 'image';

export type ThreatClassification = 'Safe' | 'Suspicious' | 'Spam' | 'Phishing' | 'Scam' | 'Malware';

export interface ThreatIndicator {
  name: string;
  status: 'pass' | 'warn' | 'fail';
  detail: string;
  impactScore?: number;
}

export interface ScanResult {
  id: string;
  type: ScanType;
  input: string;
  threatLevel: ThreatClassification;
  score: number; // 0 to 100
  confidence: number; // percentage
  summary: string;
  whySuspicious: string[];
  indicators: ThreatIndicator[];
  recommendedActions: string[];
  technicalDetails?: {
    domainAge?: string;
    httpsValid?: boolean;
    typosquattingMatch?: string | null;
    spfStatus?: 'PASS' | 'FAIL' | 'NEUTRAL';
    dkimStatus?: 'PASS' | 'FAIL' | 'NEUTRAL';
    dmarcStatus?: 'PASS' | 'FAIL' | 'NEUTRAL';
    ipReputation?: string;
    redirects?: string[];
    extractedUrls?: string[];
    extractedPhone?: string;
    macroDetected?: boolean;
    executableContent?: boolean;
    carrier?: string;
    country?: string;
  };
  timestamp: string;
}

export interface SecurityStats {
  totalScans: number;
  threatsDetected: number;
  safeMessages: number;
  spamMessages: number;
  phishingAttempts: number;
  maliciousUrls: number;
  averageRiskScore: number;
}

export type AIProvider = 'openai' | 'gemini' | 'claude' | 'heuristic';
