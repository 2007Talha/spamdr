'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, RefreshCw } from 'lucide-react';
import Sidebar from '@/components/layout/Sidebar';
import ThreatBadge from '@/components/ui/ThreatBadge';
import RiskMeter from '@/components/ui/RiskMeter';
import ThreatDistributionSvg from '@/components/dashboard/ThreatDistributionSvg';
import { getStoredScans, computeSecurityStats } from '@/lib/storage';
import type { ScanResult } from '@/types';

export default function DashboardPage() {
  const [scans, setScans] = useState<ScanResult[]>([]);

  const refreshData = useCallback(() => {
    setScans(getStoredScans());
  }, []);

  useEffect(() => {
    refreshData();
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') refreshData();
    };
    window.addEventListener('focus', refreshData);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('focus', refreshData);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [refreshData]);

  const stats = useMemo(() => computeSecurityStats(scans), [scans]);
  const statCards = [
    { label: 'Total Scans', value: stats.totalScans, color: 'text-slate-900 dark:text-white' },
    { label: 'Threats Flagged', value: stats.threatsDetected, color: 'text-rose-600 dark:text-rose-400' },
    { label: 'Safe Content', value: stats.safeMessages, color: 'text-emerald-600 dark:text-emerald-400' },
    { label: 'Scam & Spam', value: stats.spamMessages, color: 'text-purple-600 dark:text-purple-400' },
    { label: 'Phishing', value: stats.phishingAttempts, color: 'text-amber-600 dark:text-amber-400' },
    { label: 'Malware Files', value: stats.maliciousUrls, color: 'text-red-600 dark:text-red-400' },
  ];

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      <Sidebar />
      <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Security Operations Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Live scam analytics, risk distribution, and recent threat evaluations.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={refreshData}
              aria-label="Refresh security metrics"
              className="surface-card p-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
            </button>
            <Link
              href="/scan"
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-sm shadow-emerald-600/20"
            >
              + New Scan
            </Link>
          </div>
        </div>

        <section aria-label="Security Metrics Summary" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {statCards.map((card) => (
            <div key={card.label} className="surface-card p-4 rounded-2xl space-y-1">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{card.label}</div>
              <div className={`text-2xl font-extrabold tabular-nums ${card.color}`}>{card.value}</div>
            </div>
          ))}
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="surface-card p-6 rounded-3xl flex flex-col items-center justify-center space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">Average Risk Score</h2>
            <RiskMeter score={stats.averageRiskScore} size={160} />
          </div>
          <div className="surface-card md:col-span-2 p-6 rounded-3xl flex flex-col justify-between space-y-4">
            <ThreatDistributionSvg stats={stats} />
            <p className="text-xs text-slate-500 dark:text-slate-400">
              All 8 scam &amp; phishing heuristic engines and zero-trust guardrails are active.
            </p>
          </div>
        </div>

        <section aria-labelledby="recent-activity-heading" className="surface-card p-6 rounded-3xl space-y-4">
          <div className="flex items-center justify-between">
            <h2 id="recent-activity-heading" className="text-sm font-bold text-slate-900 dark:text-white">
              Recent Security Activity
            </h2>
            <Link href="/history" className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline font-semibold flex items-center gap-1">
              <span>View Full History</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase tracking-wider text-[10px]">
                  <th className="pb-2">Type</th>
                  <th className="pb-2">Input Preview</th>
                  <th className="pb-2">Classification</th>
                  <th className="pb-2">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {scans.slice(0, 5).map((scan) => (
                  <tr key={scan.id}>
                    <td className="py-3 font-semibold uppercase text-slate-500 font-mono text-[10px]">{scan.type}</td>
                    <td className="py-3 max-w-xs truncate font-mono text-slate-800 dark:text-slate-200">{scan.input}</td>
                    <td className="py-3"><ThreatBadge level={scan.threatLevel} size="sm" /></td>
                    <td className="py-3 font-bold tabular-nums">{scan.score}/100</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
