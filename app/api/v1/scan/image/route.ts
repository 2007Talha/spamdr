import { NextRequest, NextResponse } from 'next/server';
import { runThreatScan } from '@/lib/ai-engine';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const imageText = body.imageText || body.text || 'https://micros0ft-verify.info/login';

    const result = await runThreatScan('image', imageText, 'heuristic');
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'An unexpected security processing error occurred.', code: 'ERR_INTERNAL' },
      { status: 500 }
    );
  }
}
