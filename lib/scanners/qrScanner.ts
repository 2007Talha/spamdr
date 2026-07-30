import { ScanResult } from '@/types';
import { analyzeUrlHeuristics } from './urlScanner';

export function analyzeQrHeuristics(qrPayload: string): Partial<ScanResult> {
  const clean = qrPayload.trim();
  
  if (clean.startsWith('http://') || clean.startsWith('https://') || clean.includes('.')) {
    const urlAnalysis = analyzeUrlHeuristics(clean);
    return {
      ...urlAnalysis,
      summary: `QR Code Target: ${urlAnalysis.summary}`,
      technicalDetails: {
        ...urlAnalysis.technicalDetails,
        extractedUrls: [clean]
      }
    };
  }

  // Non-URL QR payload (text or WiFi or VCard)
  return {
    threatLevel: 'Safe',
    score: 10,
    confidence: 90,
    summary: 'This QR code contains plain text or contact data rather than an external web link.',
    whySuspicious: [],
    indicators: [
      { name: 'QR Code Data Type', status: 'pass', detail: 'Contains standard text content, not an automated link' }
    ],
    recommendedActions: [
      'Verify the text content before sharing or saving.'
    ]
  };
}
