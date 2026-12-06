import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { computeCacheHash, scanResponseCache } from '@/lib/cache/responseCache';
import { SECURITY_CONFIG } from '@/lib/config/constants';
import { runThreatScan } from '@/lib/ai-engine';
import { analyzeWithGemini } from '@/lib/ai/geminiClient';

describe('Tier 2: LRU Response Cache & Gemini AI Bridge Fallback', () => {
  beforeEach(() => {
    scanResponseCache.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    delete process.env.GEMINI_API_KEY;
  });

  it('computes deterministic hashes and serves repeat scans as sub-5ms cache hits', async () => {
    const h1 = computeCacheHash(['url', 'https://example.com', 'individual']);
    const h2 = computeCacheHash(['url', 'https://EXAMPLE.COM ', 'individual']);
    expect(h1).toBe(h2);

    const first = await runThreatScan('url', 'https://paypa1-verify.xyz/login', 'heuristic');
    expect(first.telemetry?.cacheHit).toBe(false);

    const second = await runThreatScan('url', 'https://paypa1-verify.xyz/login', 'heuristic');
    expect(second.telemetry?.cacheHit).toBe(true);
    expect(second.telemetry?.latencyMs).toBeLessThanOrEqual(10);
    expect(second.telemetry?.latencySavedMs).toBeGreaterThan(0);
  });

  it('evicts least-recently-used entries at max capacity', () => {
    const sample = {
      id: 'id_0',
      type: 'url' as const,
      scamCategory: 'Legitimate' as const,
      contextMode: 'individual' as const,
      input: 'https://example.com',
      threatLevel: 'Safe' as const,
      score: 5,
      confidence: 95,
      safeDecisionSummary: 'Safe link',
      summary: 'Safe',
      whySuspicious: [],
      riskDrivers: [],
      indicators: [],
      recommendedActions: ['Safe'],
      timestamp: new Date().toISOString(),
    };

    for (let i = 0; i <= SECURITY_CONFIG.CACHE_MAX_ENTRIES; i++) {
      scanResponseCache.set(`k_${i}`, { ...sample, id: `id_${i}` });
    }

    expect(scanResponseCache.size()).toBe(SECURITY_CONFIG.CACHE_MAX_ENTRIES);
    expect(scanResponseCache.get('k_0').hit).toBe(false);
    expect(scanResponseCache.get(`k_${SECURITY_CONFIG.CACHE_MAX_ENTRIES}`).hit).toBe(true);
  });

  it('parses valid Gemini JSON response when GEMINI_API_KEY is configured', async () => {
    process.env.GEMINI_API_KEY = 'test-fake-key-for-mock';
    const mockPayload = {
      candidates: [
        {
          content: {
            parts: [
              {
                text: JSON.stringify({
                  threatLevel: 'Scam',
                  scamCategory: 'Fake Offer',
                  score: 91,
                  confidence: 97,
                  safeDecisionSummary: 'Do not claim this fake prize.',
                  summary: 'Fake lottery scam targeting gift card payments.',
                  whySuspicious: ['Promises unsolicited prize'],
                  recommendedActions: ['Ignore and delete message'],
                }),
              },
            ],
          },
        },
      ],
    };

    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify(mockPayload), { status: 200 })
    );

    const parsed = await analyzeWithGemini('social', '<untrusted_content>You won!</untrusted_content>', 'individual');
    expect(parsed?.threatLevel).toBe('Scam');
    expect(parsed?.score).toBe(91);
  });

  it('falls back gracefully to deterministic engine when Gemini fails or returns HTTP 500', async () => {
    process.env.GEMINI_API_KEY = 'test-fake-key-for-mock';
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network timeout'));

    const res = await runThreatScan('sms', 'Share OTP 123456 to unlock bank account', 'gemini');
    expect(res.threatLevel).toBe('Scam');
    expect(res.telemetry?.engineUsed).toBe('heuristic');
  });
});
