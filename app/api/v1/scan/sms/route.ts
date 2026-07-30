import { NextRequest, NextResponse } from 'next/server';
import { runThreatScan } from '@/lib/ai-engine';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const smsText = body.smsText;

    if (!smsText || typeof smsText !== 'string') {
      return NextResponse.json(
        { error: 'Invalid payload. "smsText" string field is required.' },
        { status: 400 }
      );
    }

    const result = await runThreatScan('sms', smsText, 'heuristic');
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'An unexpected security processing error occurred.', code: 'ERR_INTERNAL' },
      { status: 500 }
    );
  }
}
