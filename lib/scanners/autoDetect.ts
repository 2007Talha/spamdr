import type { ScanType } from '@/types';

const FILE_EXT_RE = /^[^\s/\\]+\.(exe|bat|vbs|ps1|scr|jar|msi|pdf|docx|docm|xlsx|xlsm|zip|rar|7z)$/i;

/**
 * Automatically infers the most appropriate scanner channel from raw user input.
 * @param rawInput - Pasted URL, email, SMS, offer text, phone number, or filename.
 * @returns Inferred ScanType channel.
 */
export function detectScanChannel(rawInput: string): ScanType {
  const text = rawInput.trim();
  const lower = text.toLowerCase();

  if (!text) return 'url';

  if (FILE_EXT_RE.test(text)) {
    return 'file';
  }

  if (/^\+?[0-9\s().-]{7,18}$/.test(text)) {
    return 'phone';
  }

  if (/^https?:\/\/\S+$/i.test(text) || (/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(text) && !text.includes(' '))) {
    return 'url';
  }

  if (lower.includes('from:') || lower.includes('subject:') || lower.includes('spf=') || lower.includes('dkim=')) {
    return 'email';
  }

  if (
    lower.includes('won') ||
    lower.includes('congratulations') ||
    lower.includes('gift card') ||
    lower.includes('keep this confidential') ||
    lower.includes('claim reward') ||
    lower.includes('crypto')
  ) {
    return 'social';
  }

  if (text.length < 320 && (lower.includes('otp') || lower.includes('bank') || lower.includes('package') || lower.includes('delivery'))) {
    return 'sms';
  }

  return text.includes('\n') ? 'email' : 'social';
}
