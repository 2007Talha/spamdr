import { ScanResult } from '@/types';
import { analyzeEmailHeuristics } from './emailScanner';
import { analyzeUrlHeuristics } from './urlScanner';
import { analyzeSmsHeuristics } from './smsScanner';

export function analyzeImageTextHeuristics(extractedText: string): Partial<ScanResult> {
  const text = extractedText.trim();
  if (!text) {
    return {
      threatLevel: 'Safe',
      score: 0,
      confidence: 85,
      summary: 'No readable text, URLs, or phone numbers were detected in this image.',
      whySuspicious: [],
      indicators: [
        { name: 'OCR Text Extraction', status: 'pass', detail: 'Clean image with no embedded text triggers' }
      ],
      recommendedActions: ['Upload a clear screenshot if analyzing a text message or email screenshot.']
    };
  }

  // Extract URLs from image text
  const urlRegex = /(https?:\/\/[^\s]+|\b[a-z0-9-]+\.[a-z]{2,}\/[^\s]*)/gi;
  const urls = text.match(urlRegex) || [];

  if (urls.length > 0 && urls[0]) {
    const firstUrl = urls[0];
    const urlResult = analyzeUrlHeuristics(firstUrl);
    return {
      ...urlResult,
      summary: `Image OCR Scan: Found web link (${firstUrl}). ${urlResult.summary}`,
      technicalDetails: {
        ...urlResult.technicalDetails,
        extractedUrls: urls
      }
    };
  }

  // Fallback to text message scan heuristic
  const smsResult = analyzeSmsHeuristics(text);
  return {
    ...smsResult,
    summary: `Image OCR Scan: Analyzed extracted text from image. ${smsResult.summary}`
  };
}
