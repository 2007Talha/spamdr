'use client';

import type { RiskDriver } from '@/types';

interface RiskDriversChartProps {
  drivers: ReadonlyArray<RiskDriver>;
}

export default function RiskDriversChart({ drivers }: RiskDriversChartProps) {
  if (drivers.length === 0) return null;

  const barHeight = 26;
  const gap = 10;
  const svgHeight = drivers.length * (barHeight + gap);

  return (
    <div className="space-y-2">
      <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        Risk Factor Contribution
      </h4>

      <svg
        width="100%"
        height={svgHeight}
        viewBox={`0 0 420 ${svgHeight}`}
        className="w-full overflow-visible"
        aria-hidden="true"
      >
        {drivers.map((driver, index) => {
          const y = index * (barHeight + gap);
          const pct = Math.min(Math.max(driver.weight, 5), 100);
          const barWidth = Math.round((pct / 100) * 230);
          const fill = pct >= 45 ? '#EF4444' : pct >= 25 ? '#F59E0B' : '#8B5CF6';

          return (
            <g key={driver.factor} transform={`translate(0, ${y})`}>
              <text
                x="0"
                y="17"
                className="fill-zinc-700 dark:fill-zinc-300 text-[11px] font-semibold"
              >
                {driver.factor.slice(0, 22)}
              </text>
              <rect x="150" y="4" width="230" height="16" rx="4" className="fill-zinc-200 dark:fill-zinc-800" />
              <rect x="150" y="4" width={barWidth} height="16" rx="4" fill={fill} />
              <text
                x="388"
                y="16"
                className="fill-zinc-600 dark:fill-zinc-400 text-[11px] font-mono font-bold"
              >
                +{driver.weight}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Screen-reader Twin Representation (WCAG SC 1.1.1) */}
      <table className="sr-only">
        <caption>Risk Factor Contribution Breakdown</caption>
        <thead>
          <tr>
            <th>Factor</th>
            <th>Risk Weight</th>
            <th>Evidence</th>
          </tr>
        </thead>
        <tbody>
          {drivers.map((d) => (
            <tr key={d.factor}>
              <td>{d.factor}</td>
              <td>+{d.weight} points</td>
              <td>{d.evidence}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
