'use client';

import { useState } from 'react';
import { AlertOctagon, CheckCircle2, Download, Share2, ShieldAlert } from 'lucide-react';
import RiskMeter from '@/components/ui/RiskMeter';
import RiskDriversChart from '@/components/ui/RiskDriversChart';
import ThreatBadge from '@/components/ui/ThreatBadge';
import TelemetryBar from '@/components/ui/TelemetryBar';
import { downloadScanJson } from '@/lib/exportUtils';
import type { ScanResult } from '@/types';

interface ScanResultReportProps {
  result: ScanResult;
}

export default function ScanResultReport({ result }: ScanResultReportProps) {
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);
  const isSafe = result.threatLevel === 'Safe';

  const handleCopySummary = async () => {
    const text = `[Spam Dr Verdict: ${result.threatLevel} (${result.score}/100) - ${result.scamCategory}]\n${result.safeDecisionSummary}\nActions:\n${result.recommendedActions.map((a, i) => `${i + 1}. ${a}`).join('\n')}`;
    try {
      await navigator.clipboard.writeText(text);
      setActionFeedback('Safety summary copied to clipboard.');
    } catch {
      setActionFeedback('Clipboard unavailable — use Export JSON instead.');
    }
  };

  return (
    <section
      aria-labelledby="analysis-report-title"
      className="surface-card p-6 rounded-3xl space-y-6"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <span id="analysis-report-title" className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">
            Report #{result.id} • {result.scamCategory}
          </span>
          <div className="flex flex-wrap items-center gap-3 mt-1.5">
            <ThreatBadge level={result.threatLevel} size="lg" />
            <span className="text-xs text-slate-500 font-mono tabular-nums">
              Confidence: {result.confidence}%
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => {
              downloadScanJson(result);
              setActionFeedback(`Downloaded spamdr-report-${result.id}.json`);
            }}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#06070A] font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            onClick={handleCopySummary}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#06070A] font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5"
          >
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copy Summary</span>
          </button>
        </div>
      </div>

      {actionFeedback && (
        <div role="status" aria-live="polite" className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
          {actionFeedback}
        </div>
      )}

      <div
        className={`p-4 rounded-2xl border flex items-start gap-3 text-xs font-semibold ${
          isSafe
            ? 'border-emerald-500/30 bg-emerald-500/[0.08] text-emerald-800 dark:text-emerald-200'
            : 'border-rose-500/30 bg-rose-500/[0.08] text-rose-800 dark:text-rose-200'
        }`}
      >
        {isSafe ? (
          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
        ) : (
          <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" aria-hidden="true" />
        )}
        <span>{result.safeDecisionSummary}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        <div className="flex justify-center md:border-r border-slate-200 dark:border-slate-800 pr-4">
          <RiskMeter score={result.score} size={170} />
        </div>
        <div className="md:col-span-2 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Plain-English Risk Explanation
          </h3>
          <p className="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
            {result.summary}
          </p>
          {result.whySuspicious.length > 0 && (
            <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
              {result.whySuspicious.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-rose-500 mt-0.5" aria-hidden="true">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <RiskDriversChart drivers={result.riskDrivers} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {result.indicators.map((ind, i) => (
          <div
            key={i}
            className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#06070A] flex items-start gap-3"
          >
            <span className="mt-0.5" aria-hidden="true">
              {ind.status === 'pass' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              ) : ind.status === 'warn' ? (
                <AlertOctagon className="w-4 h-4 text-amber-500" />
              ) : (
                <AlertOctagon className="w-4 h-4 text-rose-500" />
              )}
            </span>
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-slate-100">{ind.name}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">{ind.detail}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.05] space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
          Actionable Safety Guidance ({result.contextMode === 'organization' ? 'Security Team' : 'Personal'})
        </span>
        <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
          {result.recommendedActions.map((action, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="font-bold text-emerald-600 dark:text-emerald-400">{i + 1}.</span>
              <span>{action}</span>
            </li>
          ))}
        </ul>
      </div>

      <TelemetryBar telemetry={result.telemetry} />
    </section>
  );
}
