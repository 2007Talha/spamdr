import { ScanResult, ScanType, AIProvider } from '@/types';
import { analyzeUrlHeuristics } from './scanners/urlScanner';
import { analyzeEmailHeuristics } from './scanners/emailScanner';
import { analyzeSmsHeuristics } from './scanners/smsScanner';
import { analyzeFileHeuristics } from './scanners/fileScanner';
import { analyzePhoneHeuristics } from './scanners/phoneScanner';
import { analyzeQrHeuristics } from './scanners/qrScanner';
import { analyzeImageTextHeuristics } from './scanners/imageScanner';

export async function runThreatScan(
  type: ScanType,
  input: string,
  provider: AIProvider = 'heuristic'
): Promise<ScanResult> {
  const cleanInput = input.trim();
  const id = 'scan_' + Math.random().toString(36).substring(2, 11);
  const timestamp = new Date().toISOString();

  let partialResult: Partial<ScanResult>;

  switch (type) {
    case 'url':
      partialResult = analyzeUrlHeuristics(cleanInput);
      break;
    case 'email':
      partialResult = analyzeEmailHeuristics(cleanInput);
      break;
    case 'sms':
      partialResult = analyzeSmsHeuristics(cleanInput);
      break;
    case 'file':
      partialResult = analyzeFileHeuristics(cleanInput);
      break;
    case 'phone':
      partialResult = analyzePhoneHeuristics(cleanInput);
      break;
    case 'qr':
      partialResult = analyzeQrHeuristics(cleanInput);
      break;
    case 'image':
      partialResult = analyzeImageTextHeuristics(cleanInput);
      break;
    default:
      partialResult = analyzeUrlHeuristics(cleanInput);
  }

  const result: ScanResult = {
    id,
    type,
    input: cleanInput.length > 120 ? cleanInput.substring(0, 117) + '...' : cleanInput,
    threatLevel: partialResult.threatLevel || 'Safe',
    score: partialResult.score ?? 0,
    confidence: partialResult.confidence ?? 90,
    summary: partialResult.summary || 'Analysis complete.',
    whySuspicious: partialResult.whySuspicious || [],
    indicators: partialResult.indicators || [],
    recommendedActions: partialResult.recommendedActions || [],
    technicalDetails: partialResult.technicalDetails,
    timestamp
  };

  return result;
}
