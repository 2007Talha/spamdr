'use client';

import { motion } from 'framer-motion';

interface RiskMeterProps {
  score: number;
  size?: number;
  strokeWidth?: number;
}

function getRiskVisuals(clampedScore: number): { strokeColor: string; statusText: string } {
  if (clampedScore >= 75) return { strokeColor: '#EF4444', statusText: 'HIGH RISK' };
  if (clampedScore >= 45) return { strokeColor: '#F59E0B', statusText: 'SUSPICIOUS' };
  if (clampedScore >= 20) return { strokeColor: '#8B5CF6', statusText: 'MODERATE' };
  return { strokeColor: '#10B981', statusText: 'SAFE' };
}

export default function RiskMeter({ score = 0, size = 180, strokeWidth = 12 }: RiskMeterProps) {
  const clampedScore = Math.min(Math.max(score, 0), 100);
  const center = size / 2;
  const radius = center - strokeWidth * 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clampedScore / 100) * circumference;
  const { strokeColor, statusText } = getRiskVisuals(clampedScore);

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90" aria-hidden="true">
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-zinc-200 dark:text-zinc-800 fill-none"
        />
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          strokeLinecap="round"
          className="fill-none"
        />
      </svg>

      {/* Screen-reader Twin Representation (WCAG SC 1.1.1) */}
      <div className="sr-only" role="status" aria-live="polite">
        Threat Risk Gauge: {clampedScore} out of 100, classified as {statusText}.
      </div>

      <div className="absolute flex flex-col items-center justify-center text-center">
        <span className="text-3xl font-extrabold tracking-tight tabular-nums text-zinc-900 dark:text-zinc-100">
          {clampedScore}
        </span>
        <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">
          Threat Score
        </span>
        <span
          className="text-xs font-semibold mt-1 px-2 py-0.5 rounded-full"
          style={{ backgroundColor: `${strokeColor}20`, color: strokeColor }}
        >
          {statusText}
        </span>
      </div>
    </div>
  );
}
