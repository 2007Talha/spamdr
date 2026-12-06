import type { ScamCategory, ThreatClassification, UserContextMode } from '@/types';

/**
 * Generates a plain-English decision verdict for the user based on threat severity.
 * @param threatLevel - Computed classification label.
 * @param category - Specific scam or attack category.
 * @returns Concise decision headline guiding immediate user behavior.
 */
export function buildSafeDecisionSummary(
  threatLevel: ThreatClassification,
  category: ScamCategory
): string {
  if (threatLevel === 'Safe') {
    return 'Low risk detected. Standard verification passed, though you should always double-check unexpected requests.';
  }
  if (threatLevel === 'Suspicious') {
    return `Proceed with caution (${category}). Verify the sender through an official independent channel before clicking or replying.`;
  }
  return `Do NOT trust or engage (${category}). Do not click links, share codes, send money, or download files.`;
}

/**
 * Produces context-tailored, actionable safety steps for individuals or organizations.
 * @param threatLevel - Computed classification label.
 * @param category - Specific scam or attack category.
 * @param contextMode - Target user context ('individual' or 'organization').
 * @returns Ordered list of clear, actionable safety steps.
 */
export function buildActionableGuidance(
  threatLevel: ThreatClassification,
  category: ScamCategory,
  contextMode: UserContextMode
): string[] {
  if (threatLevel === 'Safe') {
    return contextMode === 'organization'
      ? [
          'Content passed automated heuristic checks; log for routine audit if external.',
          'Confirm domain alignment before approving any financial or access change.',
        ]
      : [
          'No high-risk scam patterns detected in this content.',
          'Still verify the sender address or website URL bar before entering sensitive data.',
        ];
  }

  if (contextMode === 'organization') {
    return [
      `Quarantine this ${category.toLowerCase()} artifact and block the sender/domain at the mail or web gateway.`,
      'Alert your Security Operations (SOC) or IT Helpdesk so colleagues are warned against similar pretexts.',
      'Check identity logs for any compromised credentials or unexpected MFA prompts.',
      'Preserve headers, URLs, and timestamps as Indicators of Compromise (IOCs).',
    ];
  }

  return [
    'Stop and do NOT click links, download attachments, or reply to the sender.',
    'Never share One-Time Passwords (OTP), PINs, passwords, or gift card codes.',
    'Verify independently by opening the official app or calling the number on the back of your card.',
    'Block the sender, delete the message, and report it to your email/SMS provider or local cybercrime portal.',
  ];
}
