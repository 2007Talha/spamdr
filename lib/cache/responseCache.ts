import { SECURITY_CONFIG } from '@/lib/config/constants';
import type { ScanResult } from '@/types';

interface CacheEntry {
  value: ScanResult;
  expiresAt: number;
}

export interface CacheLookupResult {
  hit: boolean;
  value: ScanResult | null;
}

/**
 * Computes a deterministic bitwise DJB2 + FNV-1a composite hash key for scan inputs.
 * @param parts - Ordered string components identifying the scan request.
 * @returns Compact hexadecimal hash string.
 */
export function computeCacheHash(parts: ReadonlyArray<string>): string {
  const joined = parts.map((p) => p.trim().toLowerCase()).join('|');
  let djb2 = 5381;
  let fnv1a = 0x811c9dc5;

  for (let i = 0; i < joined.length; i++) {
    const code = joined.charCodeAt(i);
    djb2 = ((djb2 << 5) + djb2) ^ code;
    fnv1a ^= code;
    fnv1a = Math.imul(fnv1a, 0x01000193);
  }

  return `${(djb2 >>> 0).toString(16)}_${(fnv1a >>> 0).toString(16)}`;
}

class LruResponseCache {
  private readonly store = new Map<string, CacheEntry>();

  public get(key: string, now: number = Date.now()): CacheLookupResult {
    const entry = this.store.get(key);
    if (!entry) return { hit: false, value: null };
    if (entry.expiresAt <= now) {
      this.store.delete(key);
      return { hit: false, value: null };
    }
    this.store.delete(key);
    this.store.set(key, entry);
    return { hit: true, value: entry.value };
  }

  public set(
    key: string,
    value: ScanResult,
    ttlMs: number = SECURITY_CONFIG.CACHE_TTL_MS,
    now: number = Date.now()
  ): void {
    if (this.store.has(key)) {
      this.store.delete(key);
    } else if (this.store.size >= SECURITY_CONFIG.CACHE_MAX_ENTRIES) {
      const oldestKey = this.store.keys().next().value;
      if (oldestKey !== undefined) this.store.delete(oldestKey);
    }
    this.store.set(key, { value, expiresAt: now + ttlMs });
  }

  public size(): number {
    return this.store.size;
  }

  public clear(): void {
    this.store.clear();
  }
}

export const scanResponseCache = new LruResponseCache();
