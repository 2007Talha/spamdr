import { NextRequest, NextResponse } from 'next/server';
import { ThreatIntelRequestSchema } from '@/lib/security/validationSchemas';
import { sanitizeInput } from '@/lib/security/sanitizer';
import { checkRateLimit } from '@/lib/security/rateLimiter';
import { analyzeUrlHeuristics } from '@/lib/scanners/urlScanner';
import { KNOWN_SCAM_DOMAIN_SET } from '@/lib/scanners/threatDictionaries';

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const rate = checkRateLimit(`intel:${ip}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { success: false, error: { code: 'ERR_RATE_LIMIT', message: 'Rate limit exceeded.' } },
      { status: 429 }
    );
  }

  try {
    const rawBody: unknown = await req.json();
    const record = typeof rawBody === 'object' && rawBody !== null ? (rawBody as Record<string, unknown>) : {};
    const parsed = ThreatIntelRequestSchema.safeParse({ target: record.target });
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: { code: 'ERR_VALIDATION', message: parsed.error.issues[0]?.message ?? 'Invalid target.' },
        },
        { status: 400 }
      );
    }

    const cleanTarget = sanitizeInput(parsed.data.target, 255).sanitized.toLowerCase();
    const urlAssessment = analyzeUrlHeuristics(cleanTarget, 'organization');
    const isKnownBlocklisted = KNOWN_SCAM_DOMAIN_SET.has(cleanTarget);
    const score = isKnownBlocklisted ? Math.max(urlAssessment.score ?? 0, 92) : (urlAssessment.score ?? 0);
    const clean = score < 35;

    const matches = clean
      ? ['Clean across Spam Dr Heuristic Registry & Blocklist Engine']
      : [
          ...(urlAssessment.whySuspicious ?? []),
          isKnownBlocklisted ? 'Matched Spam Dr Known Scam Domain Set' : 'Flagged by Behavioral TLD/Typosquatting Engine',
        ];

    return NextResponse.json(
      {
        success: true,
        data: {
          target: cleanTarget,
          clean,
          score,
          matches,
          timestamp: new Date().toISOString(),
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: { code: 'ERR_INTERNAL', message: 'Threat lookup failed.' } },
      { status: 500 }
    );
  }
}
