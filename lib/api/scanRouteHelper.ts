import { NextRequest, NextResponse } from 'next/server';
import { runThreatScan } from '@/lib/ai-engine';
import { checkRateLimit } from '@/lib/security/rateLimiter';
import { ScanRequestSchema } from '@/lib/security/validationSchemas';
import type { ApiEnvelope, ScanResult, ScanType } from '@/types';

function extractClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  return forwarded ? (forwarded.split(',')[0]?.trim() || 'local') : 'local';
}

/**
 * Processes an incoming POST scan request with rate limiting, Zod validation, and safe error envelopes.
 * @param req - Incoming Next.js request object.
 * @param defaultType - Default scanner type when omitted from the request body.
 * @param legacyField - Optional legacy field name (e.g. 'url', 'emailText', 'smsText').
 * @returns NextResponse wrapping ApiEnvelope<ScanResult>.
 */
export async function handleScanPost(
  req: NextRequest,
  defaultType: ScanType,
  legacyField?: string
): Promise<NextResponse<ApiEnvelope<ScanResult>>> {
  const ip = extractClientIp(req);
  const rateDecision = checkRateLimit(`scan:${ip}`);
  if (!rateDecision.allowed) {
    return NextResponse.json(
      {
        success: false,
        error: { code: 'ERR_RATE_LIMIT', message: 'Too many requests. Please retry shortly.' },
      },
      { status: 429 }
    );
  }

  try {
    const rawBody: unknown = await req.json();
    const record = typeof rawBody === 'object' && rawBody !== null ? (rawBody as Record<string, unknown>) : {};
    const resolvedInput =
      typeof record.input === 'string'
        ? record.input
        : legacyField && typeof record[legacyField] === 'string'
          ? record[legacyField]
          : record.text;

    const parsed = ScanRequestSchema.safeParse({
      type: record.type ?? defaultType,
      input: resolvedInput,
      provider: record.provider ?? 'gemini',
      contextMode: record.contextMode ?? 'individual',
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'ERR_VALIDATION',
            message: parsed.error.issues[0]?.message ?? 'Invalid scan payload.',
          },
        },
        { status: 400 }
      );
    }

    const result = await runThreatScan(
      parsed.data.type,
      parsed.data.input,
      parsed.data.provider,
      parsed.data.contextMode
    );
    return NextResponse.json({ success: true, data: result }, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: { code: 'ERR_INTERNAL', message: 'An unexpected security processing error occurred.' },
      },
      { status: 500 }
    );
  }
}
