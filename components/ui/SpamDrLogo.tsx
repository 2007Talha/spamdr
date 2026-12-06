import { ShieldCheck } from 'lucide-react';

interface SpamDrLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showIcon?: boolean;
  showText?: boolean;
  showTag?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { box: 'w-7 h-7', title: 'text-lg', textSpace: 'gap-1.5' },
  md: { box: 'w-8 h-8', title: 'text-xl sm:text-2xl', textSpace: 'gap-2' },
  lg: { box: 'w-10 h-10', title: 'text-2xl sm:text-3xl', textSpace: 'gap-2.5' },
  xl: { box: 'w-12 h-12', title: 'text-3xl sm:text-4xl', textSpace: 'gap-3' },
} as const;

export default function SpamDrLogo({
  size = 'md',
  showIcon = true,
  showText = true,
  showTag = false,
  className = '',
}: SpamDrLogoProps) {
  const dim = SIZE_MAP[size] ?? SIZE_MAP.md;

  return (
    <div className={`inline-flex items-center ${dim.textSpace} ${className}`}>
      {showIcon && (
        <div
          className={`relative ${dim.box} rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 flex items-center justify-center shrink-0`}
        >
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
        </div>
      )}

      {showText && (
        <div className="flex items-center gap-2">
          <span className={`font-sans font-extrabold tracking-tight text-zinc-950 dark:text-white ${dim.title} leading-none`}>
            Spam <span className="text-emerald-600 dark:text-emerald-400">Dr</span>
          </span>
          {showTag && (
            <span className="text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-500 font-mono">
              UGZ Devs
            </span>
          )}
        </div>
      )}
    </div>
  );
}
