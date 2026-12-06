import { NextResponse } from 'next/server';
import { scanResponseCache } from '@/lib/cache/responseCache';

export async function GET() {
  const geminiKey = process.env.GEMINI_API_KEY;
  const geminiConfigured = Boolean(geminiKey && geminiKey !== 'your_gemini_api_key_here');

  return NextResponse.json(
    {
      success: true,
      data: {
        status: 'ok',
        geminiConfigured,
        safeBrowsingConfigured: Boolean(
          process.env.GOOGLE_SAFE_BROWSING_KEY &&
            process.env.GOOGLE_SAFE_BROWSING_KEY !== 'your_google_safebrowsing_key_here'
        ),
        cacheEntries: scanResponseCache.size(),
      },
    },
    { status: 200 }
  );
}
