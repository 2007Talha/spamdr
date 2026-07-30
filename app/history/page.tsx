'use client';

import { useState, useEffect } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import ThreatBadge from '@/components/ui/ThreatBadge';
import { ScanResult, ScanType, ThreatClassification } from '@/types';
import { getStoredScans, deleteScanResult } from '@/lib/storage';
import {
  Search,
  Filter,
  Trash2,
  Download,
  FileSpreadsheet,
  ChevronDown,
  Eye,
  X
} from 'lucide-react';

export default function ScanHistoryPage() {
  const [scans, setScans] = useState<ScanResult[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedThreat, setSelectedThreat] = useState<string>('all');
  const [selectedDetailScan, setSelectedDetailScan] = useState<ScanResult | null>(null);

  useEffect(() => {
    setScans(getStoredScans());
  }, []);

  const handleDelete = (id: string) => {
    if (confirm('Delete this scan log record?')) {
      const updated = deleteScanResult(id);
      setScans(updated);
      if (selectedDetailScan?.id === id) setSelectedDetailScan(null);
    }
  };

  const filteredScans = scans.filter((item) => {
    const matchesSearch = item.input.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || item.type === selectedType;
    const matchesThreat = selectedThreat === 'all' || item.threatLevel === selectedThreat;

    return matchesSearch && matchesType && matchesThreat;
  });

  const exportCSV = () => {
    const headers = ['ID', 'Type', 'Threat Level', 'Risk Score', 'Input', 'Summary', 'Timestamp'];
    const rows = filteredScans.map(s => [
      s.id,
      s.type,
      s.threatLevel,
      s.score,
      `"${s.input.replace(/"/g, '""')}"`,
      `"${s.summary.replace(/"/g, '""')}"`,
      s.timestamp
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `shieldai_scan_history_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full space-y-6">
        
        {/* Title & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              Scan Logs & Audit History
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500">
              Filter, inspect, export, or manage your previous security analysis reports.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={exportCSV}
              className="px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 font-bold text-xs hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Filters & Search Bar */}
        <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col sm:flex-row gap-3">
          
          {/* Search Box */}
          <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-xs">
            <Search className="w-4 h-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by input text, URL, or plain-English summary..."
              className="w-full bg-transparent outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 font-mono"
            />
          </div>

          {/* Type Filter */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-xs font-semibold text-zinc-800 dark:text-zinc-200 outline-none"
          >
            <option value="all">All Types</option>
            <option value="url">URL</option>
            <option value="email">Email</option>
            <option value="sms">SMS</option>
            <option value="qr">QR Code</option>
            <option value="file">File Attachment</option>
            <option value="phone">Phone</option>
            <option value="image">Image OCR</option>
          </select>

          {/* Threat Filter */}
          <select
            value={selectedThreat}
            onChange={(e) => setSelectedThreat(e.target.value)}
            className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-xs font-semibold text-zinc-800 dark:text-zinc-200 outline-none"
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

        {/* Datatable */}
        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-x-auto shadow-sm">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="pb-3">Scan Type</th>
                <th className="pb-3">Target Input</th>
                <th className="pb-3">Classification</th>
                <th className="pb-3">Threat Score</th>
                <th className="pb-3">Date / Time</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
              {filteredScans.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-zinc-400 font-medium">
                    No scan records match your filter query.
                  </td>
                </tr>
              ) : (
                filteredScans.map((scan) => (
                  <tr key={scan.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors">
                    <td className="py-3.5 font-bold uppercase text-zinc-500 font-mono text-[10px]">
                      {scan.type}
                    </td>
                    <td className="py-3.5 max-w-sm truncate font-mono text-zinc-800 dark:text-zinc-200">
                      {scan.input}
                    </td>
                    <td className="py-3.5">
                      <ThreatBadge level={scan.threatLevel} size="sm" />
                    </td>
                    <td className="py-3.5 font-bold">
                      {scan.score}/100
                    </td>
                    <td className="py-3.5 text-zinc-400 font-mono text-[11px]">
                      {new Date(scan.timestamp).toLocaleDateString()} {new Date(scan.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="py-3.5 text-right space-x-2">
                      <button
                        onClick={() => setSelectedDetailScan(scan)}
                        className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors inline-flex items-center gap-1 text-[11px]"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect</span>
                      </button>
                      <button
                        onClick={() => handleDelete(scan.id)}
                        className="p-1.5 rounded-lg border border-rose-200 dark:border-rose-900/40 bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors"
                        title="Delete record"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Detailed Modal Drawer */}
        {selectedDetailScan && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl max-w-2xl w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl">
              
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                    Scan Report #{selectedDetailScan.id}
                  </span>
                  <div className="flex items-center gap-2">
                    <ThreatBadge level={selectedDetailScan.threatLevel} size="md" />
                    <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
                      Score: {selectedDetailScan.score}/100
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedDetailScan(null)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Target Input</span>
                <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-800 dark:text-zinc-200 break-all">
                  {selectedDetailScan.input}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Plain-English Analysis</span>
                <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">
                  {selectedDetailScan.summary}
                </p>
              </div>

              {selectedDetailScan.whySuspicious.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-bold text-rose-500 uppercase tracking-wider">Warning Triggers</span>
                  <ul className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                    {selectedDetailScan.whySuspicious.map((w, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-rose-500">•</span>
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Recommended Steps</span>
                <ul className="space-y-1 text-xs text-zinc-700 dark:text-zinc-300">
                  {selectedDetailScan.recommendedActions.map((act, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-bold text-zinc-900 dark:text-zinc-100">{i + 1}.</span>
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        )}

      </main>
    </div>
  );
}
