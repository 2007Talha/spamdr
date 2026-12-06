import type { ScanResult } from '@/types';

/**
 * Triggers a browser download of a single ScanResult as a formatted JSON report.
 * @param result - Completed ScanResult object.
 * @returns Nothing.
 */
export function downloadScanJson(result: ScanResult): void {
  const blob = new Blob([JSON.stringify(result, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `spamdr-report-${result.id}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

/**
 * Triggers a browser download of filtered scan history records as CSV.
 * @param scans - Array of ScanResult items to export.
 * @returns Nothing.
 */
export function downloadHistoryCsv(scans: ReadonlyArray<ScanResult>): void {
  const headers = ['ID', 'Type', 'Category', 'Threat Level', 'Risk Score', 'Input', 'Summary', 'Timestamp'];
  const rows = scans.map((s) => [
    s.id,
    s.type,
    s.scamCategory,
    s.threatLevel,
    String(s.score),
    `"${s.input.replace(/"/g, '""')}"`,
    `"${s.summary.replace(/"/g, '""')}"`,
    s.timestamp,
  ]);
  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `spamdr_scan_history_${Date.now()}.csv`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
