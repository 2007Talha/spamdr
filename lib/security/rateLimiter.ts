import { SECURITY_CONFIG } from '@/lib/config/constants';

interface BucketRecord {
  timestamps: number[];
}

export interface RateLimitDecision {
  allowed: boolean;
  remaining: number;
  resetInMs: number;
}

const buckets = new Map<string, BucketRecord>();

/**
 * Enforces a sliding-window rate limit per client identifier.
 * @param key - Client identifier such as IP address or route key.
 * @param maxRequests - Maximum allowed requests within the window.
 * @param windowMs - Sliding window duration in milliseconds.
 * @param now - Current epoch timestamp in milliseconds.
 * @returns Rate-limit verdict with remaining quota and reset delay.
 */
export function checkRateLimit(
  key: string,
  maxRequests: number = SECURITY_CONFIG.RATE_LIMIT_MAX_REQUESTS,
  windowMs: number = SECURITY_CONFIG.RATE_LIMIT_WINDOW_MS,
  now: number = Date.now()
): RateLimitDecision {
  const existing = buckets.get(key) ?? { timestamps: [] };
  const windowStart = now - windowMs;
  const recent = existing.timestamps.filter((ts) => ts > windowStart);

  if (recent.length >= maxRequests) {
    const oldest = recent[0] ?? now;
    buckets.set(key, { timestamps: recent });
    return {
      allowed: false,
      remaining: 0,
      resetInMs: Math.max(oldest + windowMs - now, 1),
    };
  }

  recent.push(now);
  buckets.set(key, { timestamps: recent });

  return {
    allowed: true,
    remaining: Math.max(maxRequests - recent.length, 0),
    resetInMs: windowMs,
  };
}

/**
 * Clears all in-memory rate limiter buckets (used in deterministic tests).
 * @returns Nothing.
 */
export function resetRateLimiter(): void {
  buckets.clear();
}
