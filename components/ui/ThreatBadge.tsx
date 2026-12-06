'use client';

import type { ComponentType } from 'react';
import type { ThreatClassification } from '@/types';
import { ShieldCheck, AlertTriangle, AlertOctagon, Skull, ShieldAlert, FileX } from 'lucide-react';

interface ThreatBadgeProps {
  level: ThreatClassification;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

interface BadgeStyle {
  bg: string;
  text: string;
  border: string;
  icon: ComponentType<{ className?: string }>;
}

const BADGE_CONFIGS: Record<ThreatClassification, BadgeStyle> = {
  Safe: {
    bg: 'bg-emerald-500/10 dark:bg-emerald-500/20',
    text: 'text-emerald-700 dark:text-emerald-400',
    border: 'border-emerald-500/30',
    icon: ShieldCheck,
  },
  Suspicious: {
    bg: 'bg-amber-500/10 dark:bg-amber-500/20',
    text: 'text-amber-700 dark:text-amber-400',
    border: 'border-amber-500/30',
    icon: AlertTriangle,
  },
  Spam: {
    bg: 'bg-purple-500/10 dark:bg-purple-500/20',
    text: 'text-purple-700 dark:text-purple-400',
    border: 'border-purple-500/30',
    icon: AlertOctagon,
  },
  Phishing: {
    bg: 'bg-rose-500/10 dark:bg-rose-500/20',
    text: 'text-rose-700 dark:text-rose-400',
    border: 'border-rose-500/30',
    icon: ShieldAlert,
  },
  Scam: {
    bg: 'bg-orange-500/10 dark:bg-orange-500/20',
    text: 'text-orange-700 dark:text-orange-400',
    border: 'border-orange-500/30',
    icon: Skull,
  },
  Malware: {
    bg: 'bg-red-600/15 dark:bg-red-600/25',
    text: 'text-red-700 dark:text-red-400',
    border: 'border-red-600/40',
    icon: FileX,
  },
};

export default function ThreatBadge({ level, showIcon = true, size = 'md' }: ThreatBadgeProps) {
  const config = BADGE_CONFIGS[level] ?? BADGE_CONFIGS.Safe;
  const IconComponent = config.icon;

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5 font-semibold',
    lg: 'text-sm px-3.5 py-1.5 gap-2 font-bold',
  }[size];

  return (
    <span
      className={`inline-flex items-center rounded-full border ${config.bg} ${config.text} ${config.border} ${sizeClasses}`}
    >
      {showIcon && <IconComponent className="w-3.5 h-3.5" aria-hidden="true" />}
      {level}
    </span>
  );
}
