import { PROMPT_GUARD_PATTERNS } from '@/lib/config/constants';

export interface PromptGuardReport {
  isInjection: boolean;
  status: 'CLEAN' | 'FLAGGED' | 'BLOCKED_INJECTION';
  riskScore: number;
  matchedSignals: string[];
  safeWrappedPayload: string;
}

/**
 * Inspects untrusted text for adversarial prompt-injection or jailbreak directives.
 * @param input - Sanitized user content to wrap safely for AI analysis.
 * @returns Risk score, matched injection signals, and delimiter-isolated payload.
 */
export function evaluatePromptGuard(input: string): PromptGuardReport {
  let riskScore = 0;
  const matchedSignals: string[] = [];

  for (const rule of PROMPT_GUARD_PATTERNS) {
    if (rule.pattern.test(input)) {
      riskScore += rule.weight;
      matchedSignals.push(rule.label);
    }
  }

  const clampedScore = Math.min(riskScore, 100);
  const status: PromptGuardReport['status'] =
    clampedScore >= 70 ? 'BLOCKED_INJECTION' : clampedScore > 0 ? 'FLAGGED' : 'CLEAN';

  const escapedDelimiters = input.replace(/<\/?untrusted_content>/gi, '[TAG_STRIPPED]');
  const safeWrappedPayload = `<untrusted_content>\n${escapedDelimiters}\n</untrusted_content>`;

  return {
    isInjection: clampedScore >= 40,
    status,
    riskScore: clampedScore,
    matchedSignals,
    safeWrappedPayload,
  };
}
