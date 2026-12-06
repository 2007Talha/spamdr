import { NextResponse } from 'next/server';
import { INITIAL_SAMPLE_SCANS } from '@/lib/storage';

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      data: INITIAL_SAMPLE_SCANS,
    },
    { status: 200 }
  );
}
