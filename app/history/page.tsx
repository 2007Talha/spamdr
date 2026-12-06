'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { Search, Trash2, FileSpreadsheet, Eye } from 'lucide-react';
import Sidebar from '@/components/layout/Sidebar';
import ThreatBadge from '@/components/ui/ThreatBadge';
import HistoryDetailModal from '@/components/history/HistoryDetailModal';
import { getStoredScans, deleteScanResult } from '@/lib/storage';
import { downloadHistoryCsv } from '@/lib/exportUtils';
import type { ScanResult } from '@/types';

export default function ScanHistoryPage() {
  const [scans, setScans] = useState<ScanResult[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedThreat, setSelectedThreat] = useState('all');
  const [selectedDetailScan, setSelectedDetailScan] = useState<ScanResult | null>(null);

  useEffect(() => {
    setScans(getStoredScans());
  }, []);

  const handleDelete = useCallback(
    (id: string) => {
      const updated = deleteScanResult(id);
      setScans(updated);
      if (selectedDetailScan?.id === id) setSelectedDetailScan(null);
    },
    [selectedDetailScan]
  );

  const filteredScans = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return scans.filter((item) => {
      const matchesSearch =
        item.input.toLowerCase().includes(q) || item.summary.toLowerCase().includes(q);
      const matchesType = selectedType === 'all' || item.type === selectedType;
      const matchesThreat = selectedThreat === 'all' || item.threatLevel === selectedThreat;
      return matchesSearch && matchesType && matchesThreat;
    });
  }, [scans, searchQuery, selectedType, selectedThreat]);

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      <Sidebar />
      <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              Scan Logs &amp; Audit History
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500">
              Filter, inspect, and export your scam assessment reports.
            </p>
          </div>
          <button
            type="button"
            onClick={() => downloadHistoryCsv(filteredScans)}
            className="px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 font-bold text-xs hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center gap-1.5 shadow-sm"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Export CSV</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-xs">
            <Search className="w-4 h-4 text-zinc-400" aria-hidden="true" />
            <label htmlFor="history-search" className="sr-only">Search scan logs</label>
            <input
              id="history-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by content, URL, or explanation..."
              className="w-full bg-transparent outline-none text-zinc-900 dark:text-zinc-100 font-mono"
            />
          </div>

          <label htmlFor="history-type-filter" className="sr-only">Filter by scan type</label>
          <select
            id="history-type-filter"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-xs font-semibold text-zinc-800 dark:text-zinc-200"
          >
            <option value="all">All Types</option>
            <option value="url">URL</option>
            <option value="email">Email</option>
            <option value="sms">SMS</option>
            <option value="social">Social / Offer</option>
            <option value="qr">QR Code</option>
            <option value="file">File</option>
            <option value="phone">Phone</option>
            <option value="image">Image OCR</option>
          </select>

          <label htmlFor="history-threat-filter" className="sr-only">Filter by threat level</label>
          <select
            id="history-threat-filter"
            value={selectedThreat}
            onChange={(e) => setSelectedThreat(e.target.value)}
            className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-xs font-semibold text-zinc-800 dark:text-zinc-200"
          >
            <option value="all">All Threat Levels</option>
            <option value="Safe">Safe</option>
            <option value="Suspicious">Suspicious</option>
            <option value="Spam">Spam</option>
            <option value="Phishing">Phishing</option>
            <option value="Scam">Scam</option>
            <option value="Malware">Malware</option>
          </select>
        </div>

        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-x-auto shadow-sm">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 font-bold uppercase tracking-wider text-[10px]">
                <th className="pb-3">Type</th>
                <th className="pb-3">Target</th>
                <th className="pb-3">Classification</th>
                <th className="pb-3">Score</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
              {filteredScans.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-zinc-500">No matching scan logs.</td>
                </tr>
              ) : (
                filteredScans.map((scan) => (
                  <tr key={scan.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                    <td className="py-3 font-bold uppercase text-zinc-500 font-mono text-[10px]">{scan.type}</td>
                    <td className="py-3 max-w-sm truncate font-mono text-zinc-800 dark:text-zinc-200">{scan.input}</td>
                    <td className="py-3"><ThreatBadge level={scan.threatLevel} size="sm" /></td>
                    <td className="py-3 font-bold tabular-nums">{scan.score}/100</td>
                    <td className="py-3 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => setSelectedDetailScan(scan)}
                        className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 inline-flex items-center gap-1 text-[11px]"
                      >
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Inspect</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(scan.id)}
                        aria-label={`Delete scan ${scan.id}`}
                        className="p-1.5 rounded-lg border border-rose-200 dark:border-rose-900/40 bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 hover:bg-rose-100"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {selectedDetailScan && (
          <HistoryDetailModal scan={selectedDetailScan} onClose={() => setSelectedDetailScan(null)} />
        )}
      </div>
    </div>
  );
}
