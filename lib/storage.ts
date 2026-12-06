import { STORAGE_KEYS } from '@/lib/config/constants';
import { INITIAL_SAMPLE_SCANS } from '@/lib/sampleScans';
import type { ScanResult, SecurityStats } from '@/types';

export { INITIAL_SAMPLE_SCANS };

const DEFAULT_BLACKLIST = [
  'micros0ft-login.info',
  'paypa1-security-verify.xyz',
  'wellsfarg0-update.top',
  'appleid-icloud-lock.tk',
];

/**
 * Retrieves stored scan history from localStorage with safe fallback to initial samples.
 * @returns Array of ScanResult items.
 */
export function getStoredScans(): ScanResult[] {
  if (typeof window === 'undefined') return INITIAL_SAMPLE_SCANS;
  try {
    const raw =
      localStorage.getItem(STORAGE_KEYS.SCAN_HISTORY) ??
      localStorage.getItem(STORAGE_KEYS.LEGACY_SCAN_HISTORY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.SCAN_HISTORY, JSON.stringify(INITIAL_SAMPLE_SCANS));
      return INITIAL_SAMPLE_SCANS;
    }
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ScanResult[]) : INITIAL_SAMPLE_SCANS;
  } catch {
    return INITIAL_SAMPLE_SCANS;
  }
}

/**
 * Builds an O(1) lookup Map keyed by scan ID.
 * @param scans - Array of ScanResult records.
 * @returns Map from scan ID to ScanResult.
 */
export function buildScanIndexMap(scans: ReadonlyArray<ScanResult>): Map<string, ScanResult> {
  const index = new Map<string, ScanResult>();
  for (const scan of scans) {
    index.set(scan.id, scan);
  }
  return index;
}

/**
 * Prepends a scan result to localStorage history and returns the updated list.
 * @param result - Newly completed ScanResult.
 * @returns Updated ScanResult array.
 */
export function saveScanResult(result: ScanResult): ScanResult[] {
  const current = getStoredScans();
  const updated = [result, ...current].slice(0, 100);
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.SCAN_HISTORY, JSON.stringify(updated));
  }
  return updated;
}

/**
 * Deletes a scan record by ID from localStorage history.
 * @param id - Target ScanResult ID.
 * @returns Updated ScanResult array without the deleted entry.
 */
export function deleteScanResult(id: string): ScanResult[] {
  const updated = getStoredScans().filter((s) => s.id !== id);
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.SCAN_HISTORY, JSON.stringify(updated));
  }
  return updated;
}

/**
 * Aggregates security telemetry statistics from a list of scan results.
 * @param scans - Array of ScanResult records.
 * @returns Computed SecurityStats summary.
 */
export function computeSecurityStats(scans: ReadonlyArray<ScanResult>): SecurityStats {
  let threatsDetected = 0;
  let safeMessages = 0;
  let spamMessages = 0;
  let phishingAttempts = 0;
  let maliciousUrls = 0;
  let totalScore = 0;

  for (const s of scans) {
    totalScore += s.score;
    if (s.threatLevel === 'Safe') {
      safeMessages++;
    } else {
      threatsDetected++;
      if (s.threatLevel === 'Phishing') phishingAttempts++;
      else if (s.threatLevel === 'Spam' || s.threatLevel === 'Scam') spamMessages++;
      else if (s.threatLevel === 'Malware') maliciousUrls++;
    }
  }

  return {
    totalScans: scans.length,
    threatsDetected,
    safeMessages,
    spamMessages,
    phishingAttempts,
    maliciousUrls,
    averageRiskScore: scans.length > 0 ? Math.round(totalScore / scans.length) : 0,
  };
}

/**
 * Reads persisted custom blocklist domains from localStorage.
 * @returns Array of blocked domain strings.
 */
export function getCustomBlacklist(): string[] {
  if (typeof window === 'undefined') return DEFAULT_BLACKLIST;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_BLACKLIST);
    if (!raw) return DEFAULT_BLACKLIST;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as string[]) : DEFAULT_BLACKLIST;
  } catch {
    return DEFAULT_BLACKLIST;
  }
}

/**
 * Persists custom blocklist domains to localStorage.
 * @param domains - Array of domain strings.
 * @returns Nothing.
 */
export function saveCustomBlacklist(domains: ReadonlyArray<string>): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_BLACKLIST, JSON.stringify(domains));
  }
}
