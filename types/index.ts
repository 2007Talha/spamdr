export type ScanType =
  | 'url'
  | 'email'
  | 'sms'
  | 'social'
  | 'qr'
  | 'file'
  | 'phone'
  | 'image';

export type ThreatClassification =
  | 'Safe'
  | 'Suspicious'
  | 'Spam'
  | 'Phishing'
  | 'Scam'
  | 'Malware';

export type ScamCategory =
  | 'Phishing Message'
  | 'Fraudulent Website'
  | 'Fake Offer'
  | 'Suspicious Email'
  | 'Social Engineering'
  | 'Malware Delivery'
  | 'Legitimate';

export type UserContextMode = 'individual' | 'organization';

export type AIProvider = 'gemini' | 'openai' | 'claude' | 'heuristic';

export interface ThreatIndicator {
  name: string;
  status: 'pass' | 'warn' | 'fail';
  detail: string;
  impactScore?: number;
}

export interface RiskDriver {
  factor: string;
  weight: number;
  evidence: string;
}

export interface TelemetryMetrics {
  sanitized: boolean;
  promptGuardStatus: 'CLEAN' | 'FLAGGED' | 'BLOCKED_INJECTION';
  piiRedactedCount: number;
  cacheHit: boolean;
  latencyMs: number;
  latencySavedMs: number;
  schemaValidated: boolean;
  engineUsed: 'gemini' | 'heuristic';
}

export interface TechnicalDetails {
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
}

export interface ScanResult {
  id: string;
  type: ScanType;
  scamCategory: ScamCategory;
  contextMode: UserContextMode;
  input: string;
  threatLevel: ThreatClassification;
  score: number;
  confidence: number;
  safeDecisionSummary: string;
  summary: string;
  whySuspicious: string[];
  riskDrivers: RiskDriver[];
  indicators: ThreatIndicator[];
  recommendedActions: string[];
  technicalDetails?: TechnicalDetails;
  telemetry?: TelemetryMetrics;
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

export interface ApiEnvelope<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}
