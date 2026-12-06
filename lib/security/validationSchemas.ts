import { z } from 'zod';
import { SECURITY_CONFIG } from '@/lib/config/constants';

export const ScanTypeSchema = z.enum([
  'url',
  'email',
  'sms',
  'social',
  'qr',
  'file',
  'phone',
  'image',
]);

export const UserContextSchema = z.enum(['individual', 'organization']);

export const ProviderSchema = z.enum(['gemini', 'openai', 'claude', 'heuristic']);

export const ThreatClassificationSchema = z.enum([
  'Safe',
  'Suspicious',
  'Spam',
  'Phishing',
  'Scam',
  'Malware',
]);

export const ScamCategorySchema = z.enum([
  'Phishing Message',
  'Fraudulent Website',
  'Fake Offer',
  'Suspicious Email',
  'Social Engineering',
  'Malware Delivery',
  'Legitimate',
]);

export const ScanRequestSchema = z.object({
  type: ScanTypeSchema.default('url'),
  input: z.string().trim().min(1, 'Input content is required.').max(SECURITY_CONFIG.MAX_INPUT_LENGTH),
  provider: ProviderSchema.default('gemini'),
  contextMode: UserContextSchema.default('individual'),
});

export const ThreatIntelRequestSchema = z.object({
  target: z.string().trim().min(2, 'Target domain or IP is required.').max(255),
});

export const GeminiScamAnalysisSchema = z.object({
  threatLevel: ThreatClassificationSchema,
  scamCategory: ScamCategorySchema,
  score: z.number().min(0).max(100),
  confidence: z.number().min(0).max(100),
  safeDecisionSummary: z.string().min(5).max(260),
  summary: z.string().min(5).max(500),
  whySuspicious: z.array(z.string().max(240)).max(8),
  recommendedActions: z.array(z.string().max(240)).min(1).max(8),
});

export type ValidatedScanRequest = z.infer<typeof ScanRequestSchema>;
export type ValidatedGeminiAnalysis = z.infer<typeof GeminiScamAnalysisSchema>;
