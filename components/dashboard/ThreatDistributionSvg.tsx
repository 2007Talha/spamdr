'use client';

import type { SecurityStats } from '@/types';

interface ThreatDistributionSvgProps {
  stats: SecurityStats;
}

export default function ThreatDistributionSvg({ stats }: ThreatDistributionSvgProps) {
  const buckets = [
    { label: 'Safe', count: stats.safeMessages, color: '#10B981' },
    { label: 'Phishing', count: stats.phishingAttempts, color: '#EF4444' },
    { label: 'Scam / Spam', count: stats.spamMessages, color: '#F59E0B' },
    { label: 'Malware', count: stats.maliciousUrls, color: '#8B5CF6' },
  ];
  const maxVal = Math.max(...buckets.map((b) => b.count), 1);

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
        Threat Distribution
      </h3>
      <svg width="100%" height="112" viewBox="0 0 360 112" className="w-full" aria-hidden="true">
        {buckets.map((bucket, idx) => {
          const y = idx * 28;
          const barW = Math.round((bucket.count / maxVal) * 210);
          return (
            <g key={bucket.label} transform={`translate(0, ${y})`}>
              <text x="0" y="16" className="fill-zinc-600 dark:fill-zinc-400 text-[11px] font-semibold">
                {bucket.label}
              </text>
              <rect x="95" y="4" width="210" height="16" rx="4" className="fill-zinc-200 dark:fill-zinc-800" />
              <rect x="95" y="4" width={barW} height="16" rx="4" fill={bucket.color} />
              <text x="315" y="16" className="fill-zinc-700 dark:fill-zinc-300 text-[11px] font-mono font-bold">
                {bucket.count}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Screen-reader Twin Representation (WCAG SC 1.1.1) */}
      <table className="sr-only">
        <caption>Threat Classification Breakdown</caption>
        <thead>
          <tr>
            <th>Category</th>
            <th>Count</th>
          </tr>
        </thead>
        <tbody>
          {buckets.map((b) => (
            <tr key={b.label}>
              <td>{b.label}</td>
              <td>{b.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
