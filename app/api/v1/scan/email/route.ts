import type { NextRequest } from 'next/server';
import { handleScanPost } from '@/lib/api/scanRouteHelper';

export async function POST(req: NextRequest) {
  return handleScanPost(req, 'email', 'emailText');
}
