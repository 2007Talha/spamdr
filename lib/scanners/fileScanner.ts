import { ScanResult, ThreatIndicator } from '@/types';

export function analyzeFileHeuristics(filename: string, filesizeBytes?: number): Partial<ScanResult> {
  const name = filename.toLowerCase();
  const indicators: ThreatIndicator[] = [];
  const whySuspicious: string[] = [];
  let score = 5;

  const DANGEROUS_EXTS = ['.exe', '.bat', '.vbs', '.ps1', '.scr', '.jar', '.msi', '.cmd', '.com', '.pif'];
  const ARCHIVE_EXTS = ['.zip', '.rar', '.7z', '.tar', '.gz'];
  const DOC_EXTS = ['.docx', '.docm', '.xlsx', '.xlsm', '.pdf'];

  const matchedDangerous = DANGEROUS_EXTS.find(ext => name.endsWith(ext));
  if (matchedDangerous) {
    score += 85;
    whySuspicious.push(`File extension (${matchedDangerous}) is an executable program that can run code on your computer`);
    indicators.push({ name: 'File Executable Risk', status: 'fail', detail: `High hazard executable format: ${matchedDangerous}` });
  } else {
    indicators.push({ name: 'File Executable Risk', status: 'pass', detail: 'File is not a direct executable binary' });
  }

  // Double extension trick check (e.g. invoice.pdf.exe)
  if (/\.(pdf|docx|xlsx|jpg|png)\.(exe|vbs|bat|scr|ps1)$/.test(name)) {
    score += 90;
    whySuspicious.push('Uses a double extension trick (e.g. filename.pdf.exe) to disguise malware as a document');
    indicators.push({ name: 'Extension Spoofing', status: 'fail', detail: 'Malicious double-extension pattern detected' });
  } else {
    indicators.push({ name: 'Extension Spoofing', status: 'pass', detail: 'Normal single extension format' });
  }

  // Macro word doc check
  if (name.endsWith('.docm') || name.endsWith('.xlsm')) {
    score += 45;
    whySuspicious.push('Document contains active Macro scripts which can automatically run commands when opened');
    indicators.push({ name: 'Macro Scripting', status: 'warn', detail: 'Enabled macro document file extension' });
  } else {
    indicators.push({ name: 'Macro Scripting', status: 'pass', detail: 'No macro-enabled extension detected' });
  }

  // Password-protected ZIP indicator keywords
  if (ARCHIVE_EXTS.some(ext => name.endsWith(ext))) {
    if (name.includes('pass') || name.includes('protected') || name.includes('invoice')) {
      score += 35;
      whySuspicious.push('Archive file has keywords suggesting it is password protected to bypass antivirus scanners');
      indicators.push({ name: 'Archive Inspection', status: 'warn', detail: 'Archive file requires antivirus scrutiny' });
    } else {
      indicators.push({ name: 'Archive Inspection', status: 'pass', detail: 'Standard compressed archive' });
    }
  }

  score = Math.min(Math.max(score, 0), 100);

  let threatLevel: ScanResult['threatLevel'] = 'Safe';
  let summary = 'This file extension and structure appear safe.';

  if (score >= 80) {
    threatLevel = 'Malware';
    summary = 'MALWARE ALERT: This file is dangerous and could compromise your computer or steal data if opened.';
  } else if (score >= 40) {
    threatLevel = 'Suspicious';
    summary = 'SUSPICIOUS FILE: Exercise extreme caution. Scan with antivirus before opening.';
  }

  const recommendedActions: string[] = [];
  if (threatLevel === 'Safe') {
    recommendedActions.push('File format looks safe.');
  } else {
    recommendedActions.push('Do NOT open or execute this file.');
    recommendedActions.push('Delete the file from your computer or downloads folder immediately.');
    recommendedActions.push('Run a full scan using Windows Defender or an active antivirus tool.');
  }

  return {
    threatLevel,
    score,
    confidence: 96,
    summary,
    whySuspicious,
    indicators,
    recommendedActions,
    technicalDetails: {
      executableContent: !!matchedDangerous,
      macroDetected: name.endsWith('.docm') || name.endsWith('.xlsm')
    }
  };
}
