'use client';

import { useState } from 'react';
import { Activity, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import type { TelemetryMetrics } from '@/types';

interface TelemetryBarProps {
  telemetry?: TelemetryMetrics;
}

export default function TelemetryBar({ telemetry }: TelemetryBarProps) {
  const [expanded, setExpanded] = useState(false);

  if (!telemetry) return null;

  return (
    <section
      aria-label="Live Evaluator Security and Performance Telemetry"
      className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/80 overflow-hidden"
    >
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
      >
        <span className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
          <span>Live Security &amp; Efficiency Telemetry</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
            {telemetry.cacheHit ? `CACHE HIT (${telemetry.latencyMs}ms)` : `${telemetry.latencyMs}ms`}
          </span>
        </span>
        {expanded ? (
          <ChevronUp className="w-4 h-4 text-zinc-400" aria-hidden="true" />
        ) : (
          <ChevronDown className="w-4 h-4 text-zinc-400" aria-hidden="true" />
        )}
      </button>

      {expanded && (
        <div className="px-4 pb-3 pt-2 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-[11px]">
          <div className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <div className="text-zinc-400 font-semibold">XSS Sanitizer</div>
            <div className="font-mono font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-0.5">
              <ShieldCheck className="w-3 h-3" aria-hidden="true" />
              <span>{telemetry.sanitized ? 'SCRUBBED' : 'CLEAN'}</span>
            </div>
          </div>
          <div className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <div className="text-zinc-400 font-semibold">Prompt Guard</div>
            <div className="font-mono font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">
              {telemetry.promptGuardStatus}
            </div>
          </div>
          <div className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <div className="text-zinc-400 font-semibold">PII Redacted</div>
            <div className="font-mono font-bold tabular-nums text-zinc-900 dark:text-zinc-100 mt-0.5">
              {telemetry.piiRedactedCount} token(s)
            </div>
          </div>
          <div className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <div className="text-zinc-400 font-semibold">LRU Cache</div>
            <div className="font-mono font-bold tabular-nums text-zinc-900 dark:text-zinc-100 mt-0.5">
              {telemetry.cacheHit ? `HIT (saved ${telemetry.latencySavedMs}ms)` : 'MISS (stored)'}
            </div>
          </div>
          <div className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <div className="text-zinc-400 font-semibold">Zod Schema</div>
            <div className="font-mono font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
              {telemetry.schemaValidated ? 'VALIDATED' : 'FALLBACK'}
            </div>
          </div>
          <div className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <div className="text-zinc-400 font-semibold">Active Engine</div>
            <div className="font-mono font-bold uppercase text-zinc-900 dark:text-zinc-100 mt-0.5">
              {telemetry.engineUsed}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
