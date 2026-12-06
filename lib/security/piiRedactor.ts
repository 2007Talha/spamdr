export interface RedactionResult {
  redactedText: string;
  redactedCount: number;
  typesFound: string[];
}

const PII_PATTERNS: ReadonlyArray<{ label: string; token: string; regex: RegExp }> = [
  {
    label: 'ssn',
    token: '[SSN_REDACTED]',
    regex: /\b\d{3}-\d{2}-\d{4}\b/g,
  },
  {
    label: 'email',
    token: '[EMAIL_REDACTED]',
    regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
  },
  {
    label: 'card',
    token: '[CARD_REDACTED]',
    regex: /\b(?:\d[ -]*?){13,16}\b/g,
  },
  {
    label: 'phone',
    token: '[PHONE_REDACTED]',
    regex: /\b(?:\+?\d{1,3}[\s.-]?)?(?:\(\d{3}\)|\d{3})[\s.-]?\d{3}[\s.-]?\d{4}\b/g,
  },
  {
    label: 'address',
    token: '[ADDRESS_REDACTED]',
    regex: /\b\d{1,5}\s+[A-Za-z0-9.\s]{2,30}\s(?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Drive|Dr|Lane|Ln)\b/gi,
  },
];

/**
 * Redacts sensitive PII entities before forwarding text to external LLM APIs or logs.
 * @param input - Sanitized text potentially containing personal identifiers.
 * @returns Redacted text, total redaction count, and matched PII categories.
 */
export function redactPii(input: string): RedactionResult {
  let redactedText = input;
  let redactedCount = 0;
  const typesSet = new Set<string>();

  for (const rule of PII_PATTERNS) {
    const matches = redactedText.match(rule.regex);
    if (matches && matches.length > 0) {
      redactedCount += matches.length;
      typesSet.add(rule.label);
      redactedText = redactedText.replace(rule.regex, rule.token);
    }
  }

  return {
    redactedText,
    redactedCount,
    typesFound: Array.from(typesSet),
  };
}
