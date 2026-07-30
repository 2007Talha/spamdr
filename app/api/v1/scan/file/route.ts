import { NextRequest, NextResponse } from 'next/server';
import { runThreatScan } from '@/lib/ai-engine';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const filename = body.filename || 'uploaded_document.docx';

    const result = await runThreatScan('file', filename, 'heuristic');
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'An unexpected security processing error occurred.', code: 'ERR_INTERNAL' },
      { status: 500 }
    );
  }
}
