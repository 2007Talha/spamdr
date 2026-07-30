import { NextRequest, NextResponse } from 'next/server';
import { runThreatScan } from '@/lib/ai-engine';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const emailText = body.emailText;

    if (!emailText || typeof emailText !== 'string') {
      return NextResponse.json(
        { error: 'Invalid payload. "emailText" string field is required.' },
        { status: 400 }
      );
    }

    const result = await runThreatScan('email', emailText, 'heuristic');
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'An unexpected security processing error occurred.', code: 'ERR_INTERNAL' },
      { status: 500 }
    );
  }
}
