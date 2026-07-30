'use client';

import { motion } from 'framer-motion';

interface RiskMeterProps {
  score: number; // 0 to 100
  size?: number;
  strokeWidth?: number;
}

export default function RiskMeter({ score = 0, size = 180, strokeWidth = 12 }: RiskMeterProps) {
  const clampedScore = Math.min(Math.max(score, 0), 100);
  const center = size / 2;
  const radius = center - strokeWidth * 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clampedScore / 100) * circumference;

  // Determine status colors based on score
  let strokeColor = '#10B981'; // Emerald (Safe)
  let statusText = 'SAFE';

  if (clampedScore >= 75) {
    strokeColor = '#EF4444'; // Red (Hazard)
    statusText = 'HIGH RISK';
  } else if (clampedScore >= 45) {
    strokeColor = '#F59E0B'; // Amber (Suspicious)
    statusText = 'SUSPICIOUS';
  } else if (clampedScore >= 20) {
    strokeColor = '#8B5CF6'; // Purple (Caution)
    statusText = 'MODERATE';
  }

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background track circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-zinc-200 dark:text-zinc-800 fill-none"
        />

        {/* Dynamic score arc */}
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1, ease: 'easeOut' }}
          strokeLinecap="round"
          className="fill-none"
        />
      </svg>

      {/* Center text container */}
      <div className="absolute flex flex-col items-center justify-center text-center">
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          {clampedScore}
        </motion.span>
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
