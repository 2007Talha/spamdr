import type { RiskDriver, ScanResult, ThreatIndicator, UserContextMode } from '@/types';
import { ARCHIVE_EXT_SET, DANGEROUS_EXT_SET } from './threatDictionaries';
import { buildActionableGuidance, buildSafeDecisionSummary } from './guidanceBuilder';

function getExtension(filename: string): string {
  const idx = filename.lastIndexOf('.');
  return idx >= 0 ? filename.slice(idx).toLowerCase() : '';
}

/**
 * Inspects attachment filenames for executable payloads, double-extension spoofing, and macros.
 * @param filename - Attachment filename to evaluate.
 * @param contextMode - Individual or organization audience mode.
 * @returns Partial ScanResult detailing malware and macro risk drivers.
 */
export function analyzeFileHeuristics(
  filename: string,
  contextMode: UserContextMode = 'individual'
): Partial<ScanResult> {
  const name = filename.trim().toLowerCase();
  const ext = getExtension(name);
  const indicators: ThreatIndicator[] = [];
  const whySuspicious: string[] = [];
  const riskDrivers: RiskDriver[] = [];
  let score = 5;

  const isExecutable = DANGEROUS_EXT_SET.has(ext);
  if (isExecutable) {
    score += 85;
    whySuspicious.push(`File extension (${ext}) is an executable format capable of running malicious code.`);
    riskDrivers.push({ factor: 'Executable Binary Format', weight: 85, evidence: ext });
    indicators.push({ name: 'File Executable Risk', status: 'fail', detail: `High-risk binary: ${ext}` });
  } else {
    indicators.push({ name: 'File Executable Risk', status: 'pass', detail: 'Not a direct executable binary' });
  }

  if (/\.(pdf|docx|xlsx|jpg|png)\.(exe|vbs|bat|scr|ps1)$/.test(name)) {
    score += 90;
    whySuspicious.push('Uses a double-extension disguise (e.g., invoice.pdf.exe) to trick users.');
    riskDrivers.push({ factor: 'Double-Extension Spoofing', weight: 90, evidence: name });
    indicators.push({ name: 'Extension Spoofing', status: 'fail', detail: 'Double-extension pattern detected' });
  } else {
    indicators.push({ name: 'Extension Spoofing', status: 'pass', detail: 'Single extension format' });
  }

  const isMacroDoc = ext === '.docm' || ext === '.xlsm';
  if (isMacroDoc) {
    score += 45;
    whySuspicious.push('Macro-enabled Office document can automatically execute embedded scripts.');
    riskDrivers.push({ factor: 'Active Macro Scripts', weight: 45, evidence: ext });
    indicators.push({ name: 'Macro Scripting', status: 'warn', detail: `Macro-enabled type (${ext})` });
  } else {
    indicators.push({ name: 'Macro Scripting', status: 'pass', detail: 'No macro-enabled extension' });
  }

  if (ARCHIVE_EXT_SET.has(ext) && (name.includes('pass') || name.includes('protected') || name.includes('invoice'))) {
    score += 35;
    whySuspicious.push('Archive matches lures often password-protected to evade antivirus inspection.');
    riskDrivers.push({ factor: 'Evasive Archive Naming', weight: 35, evidence: name });
    indicators.push({ name: 'Archive Inspection', status: 'warn', detail: 'Suspicious archive lure' });
  }

  const finalScore = Math.min(Math.max(score, 0), 100);
  const threatLevel: ScanResult['threatLevel'] =
    finalScore >= 80 ? 'Malware' : finalScore >= 40 ? 'Suspicious' : 'Safe';
  const scamCategory = threatLevel === 'Safe' ? 'Legitimate' : 'Malware Delivery';

  return {
    threatLevel,
    scamCategory,
    score: finalScore,
    confidence: 96,
    safeDecisionSummary: buildSafeDecisionSummary(threatLevel, scamCategory),
    summary:
      threatLevel === 'Malware'
        ? 'MALWARE ALERT: Dangerous attachment capable of compromising your system if opened.'
        : threatLevel === 'Suspicious'
          ? 'SUSPICIOUS FILE: Scan with updated endpoint antivirus before opening.'
          : 'This file format exhibits no executable or macro risk signatures.',
    whySuspicious,
    riskDrivers,
    indicators,
    recommendedActions: buildActionableGuidance(threatLevel, scamCategory, contextMode),
    technicalDetails: { executableContent: isExecutable, macroDetected: isMacroDoc },
  };
}
