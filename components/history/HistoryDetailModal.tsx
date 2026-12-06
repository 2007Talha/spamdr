'use client';

import { X } from 'lucide-react';
import ThreatBadge from '@/components/ui/ThreatBadge';
import type { ScanResult } from '@/types';

interface HistoryDetailModalProps {
  scan: ScanResult;
  onClose: () => void;
}

export default function HistoryDetailModal({ scan, onClose }: HistoryDetailModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-scan-title"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl max-w-2xl w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
          <div className="space-y-1">
            <span id="modal-scan-title" className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
              Scan Report #{scan.id} • {scan.scamCategory}
            </span>
            <div className="flex items-center gap-2">
              <ThreatBadge level={scan.threatLevel} size="md" />
              <span className="text-xs font-bold tabular-nums text-zinc-800 dark:text-zinc-200">
                Score: {scan.score}/100
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close scan report modal"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">Analyzed Content</span>
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-800 dark:text-zinc-200 break-all">
            {scan.input}
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">Risk Explanation</span>
          <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">{scan.summary}</p>
        </div>

        {scan.whySuspicious.length > 0 && (
          <div className="space-y-1.5">
            <span className="text-xs font-bold text-rose-500 uppercase tracking-wider">Warning Triggers</span>
            <ul className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              {scan.whySuspicious.map((w, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-rose-500" aria-hidden="true">•</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-1.5 pt-2 border-t border-zinc-100 dark:border-zinc-800">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">Actionable Steps</span>
          <ul className="space-y-1 text-xs text-zinc-700 dark:text-zinc-300">
            {scan.recommendedActions.map((act, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="font-bold text-zinc-900 dark:text-zinc-100">{i + 1}.</span>
                <span>{act}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
