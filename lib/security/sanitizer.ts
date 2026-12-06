import { SECURITY_CONFIG } from '@/lib/config/constants';

export interface SanitizeResult {
  sanitized: string;
  wasModified: boolean;
  truncated: boolean;
}

const SCRIPT_TAG_RE = /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi;
const IFRAME_TAG_RE = /<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi;
const EVENT_HANDLER_RE = /\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi;
const HTML_TAG_RE = /<\/?[a-z][^>]*>/gi;
const CONTROL_CHAR_RE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g;

/**
 * Scrubs XSS tags, event handlers, null bytes, and non-printable control characters from untrusted input.
 * @param rawInput - Unsanitized user-provided string.
 * @param maxLength - Maximum allowed character length.
 * @returns Sanitized text along with modification and truncation flags.
 */
export function sanitizeInput(
  rawInput: string,
  maxLength: number = SECURITY_CONFIG.MAX_INPUT_LENGTH
): SanitizeResult {
  const withoutScripts = rawInput
    .replace(SCRIPT_TAG_RE, '')
    .replace(IFRAME_TAG_RE, '')
    .replace(EVENT_HANDLER_RE, '')
    .replace(HTML_TAG_RE, '')
    .replace(CONTROL_CHAR_RE, '')
    .trim();

  const truncated = withoutScripts.length > maxLength;
  const sanitized = truncated ? withoutScripts.slice(0, maxLength) : withoutScripts;

  return {
    sanitized,
    wasModified: sanitized !== rawInput.trim() || truncated,
    truncated,
  };
}
