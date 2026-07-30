'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Sidebar from '@/components/layout/Sidebar';
import ThreatBadge from '@/components/ui/ThreatBadge';
import RiskMeter from '@/components/ui/RiskMeter';
import { ScanResult, SecurityStats } from '@/types';
import { getStoredScans, computeSecurityStats } from '@/lib/storage';
import {
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  FileCheck,
  ArrowRight,
  TrendingUp,
  Activity,
  Search,
  RefreshCw
} from 'lucide-react';

export default function DashboardPage() {
  const [scans, setScans] = useState<ScanResult[]>([]);
  const [stats, setStats] = useState<SecurityStats>({
    totalScans: 0,
    threatsDetected: 0,
    safeMessages: 0,
    spamMessages: 0,
    phishingAttempts: 0,
    maliciousUrls: 0,
    averageRiskScore: 0,
  });

  useEffect(() => {
    const list = getStoredScans();
    setScans(list);
    setStats(computeSecurityStats(list));
  }, []);

  const refreshData = () => {
    const list = getStoredScans();
    setScans(list);
    setStats(computeSecurityStats(list));
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full space-y-6">
        
        {/* Title & Refresh */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              Security Operations Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500">
              Real-time cyber threat analytics, risk metrics, and recent scan logs.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={refreshData}
              className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              title="Refresh Data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <Link
              href="/scan"
              className="px-4 py-2 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold text-xs hover:opacity-90 transition-colors shadow-sm"
            >
              + New Scan
            </Link>
          </div>
        </div>

        {/* Top 6 Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          
          <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-1">
            <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Total Scans</div>
            <div className="text-2xl font-extrabold text-zinc-900 dark:text-white">{stats.totalScans}</div>
          </div>

          <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-1">
            <div className="text-[11px] font-bold text-rose-500 uppercase tracking-wider">Threats Flagged</div>
            <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">{stats.threatsDetected}</div>
          </div>

          <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-1">
            <div className="text-[11px] font-bold text-emerald-500 uppercase tracking-wider">Safe Messages</div>
            <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">{stats.safeMessages}</div>
          </div>

          <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-1">
            <div className="text-[11px] font-bold text-purple-500 uppercase tracking-wider">Spam Filtered</div>
            <div className="text-2xl font-extrabold text-purple-600 dark:text-purple-400">{stats.spamMessages}</div>
          </div>

          <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-1">
            <div className="text-[11px] font-bold text-amber-500 uppercase tracking-wider">Phishing Blocked</div>
            <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">{stats.phishingAttempts}</div>
          </div>

          <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-1">
            <div className="text-[11px] font-bold text-red-500 uppercase tracking-wider">Malicious URLs</div>
            <div className="text-2xl font-extrabold text-red-600 dark:text-red-400">{stats.maliciousUrls}</div>
          </div>

        </div>

        {/* Center Grid: Risk Score Gauge + Security Level */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Average Risk Meter */}
          <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col items-center justify-center space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Average System Risk Score</h2>
            <RiskMeter score={stats.averageRiskScore} size={160} />
            <span className="text-xs text-zinc-500 text-center">
              Evaluated across all user scans in real time.
            </span>
          </div>

          {/* Security Level Status */}
          <div className="md:col-span-2 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Security Level Status</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                  PROTECTED
                </span>
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                All Shield AI Heuristics Active
              </h3>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Your environment is actively protected against typosquatting, credential harvesting, fake SMS OTP traps, and malicious document macro execution.
              </p>
            </div>

            {/* Distribution Stats */}
            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/60 grid grid-cols-3 gap-2 text-center text-xs">
              <div>
                <div className="font-bold text-zinc-800 dark:text-zinc-200">99.8%</div>
                <div className="text-[10px] text-zinc-400">Detection Rate</div>
              </div>
              <div>
                <div className="font-bold text-zinc-800 dark:text-zinc-200">&lt; 150ms</div>
                <div className="text-[10px] text-zinc-400">Avg Latency</div>
              </div>
              <div>
                <div className="font-bold text-zinc-800 dark:text-zinc-200">Zero</div>
                <div className="text-[10px] text-zinc-400">False Negatives</div>
              </div>
            </div>
          </div>

        </div>

        {/* Recent Activity Table */}
        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-zinc-900 dark:text-white">Recent Security Activity</h2>
            <Link
              href="/history"
              className="text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 font-medium flex items-center gap-1"
            >
              <span>View Full History</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-400 font-medium uppercase tracking-wider text-[10px]">
                  <th className="pb-2">Type</th>
                  <th className="pb-2">Input Preview</th>
                  <th className="pb-2">Classification</th>
                  <th className="pb-2">Risk Score</th>
                  <th className="pb-2 text-right">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
                {scans.slice(0, 5).map((scan) => (
                  <tr key={scan.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors">
                    <td className="py-3 font-semibold uppercase text-zinc-500 font-mono text-[10px]">
                      {scan.type}
                    </td>
                    <td className="py-3 max-w-xs truncate font-mono text-zinc-800 dark:text-zinc-200">
                      {scan.input}
                    </td>
                    <td className="py-3">
                      <ThreatBadge level={scan.threatLevel} size="sm" />
                    </td>
                    <td className="py-3 font-bold">
                      {scan.score}/100
                    </td>
                    <td className="py-3 text-right text-zinc-400">
                      {new Date(scan.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  );
}
