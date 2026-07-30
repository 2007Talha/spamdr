import { NextRequest, NextResponse } from 'next/server';
import { runThreatScan } from '@/lib/ai-engine';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const url = body.url;

    if (!url || typeof url !== 'string') {
      return NextResponse.json(
        { error: 'Invalid payload. "url" string field is required.' },
        { status: 400 }
      );
    }

    const result = await runThreatScan('url', url, 'heuristic');
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    // Generic sanitized error payload (Prompt 3 - Pre-Deploy Audit)
    return NextResponse.json(
      { error: 'An unexpected security processing error occurred.', code: 'ERR_INTERNAL' },
      { status: 500 }
    );
  }
}
