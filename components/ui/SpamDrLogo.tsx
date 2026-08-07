import React from 'react';

interface SpamDrLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showTag?: boolean;
  className?: string;
}

export default function SpamDrLogo({
  size = 'md',
  showText = true,
  showTag = false,
  className = '',
}: SpamDrLogoProps) {
  const sizeMap = {
    sm: { box: 'w-7 h-7', icon: 'w-4 h-4', title: 'text-sm', textSpace: 'gap-1.5' },
    md: { box: 'w-9 h-9', icon: 'w-5 h-5', title: 'text-lg', textSpace: 'gap-2' },
    lg: { box: 'w-11 h-11', icon: 'w-6 h-6', title: 'text-xl', textSpace: 'gap-2.5' },
    xl: { box: 'w-14 h-14', icon: 'w-8 h-8', title: 'text-2xl', textSpace: 'gap-3' },
  };

  const dim = sizeMap[size] || sizeMap.md;

  return (
    <div className={`inline-flex items-center ${dim.textSpace} ${className}`}>
      {/* Icon Graphic Container */}
      <div className={`relative ${dim.box} rounded-xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-black dark:from-white dark:via-zinc-100 dark:to-zinc-200 text-white dark:text-zinc-950 flex items-center justify-center shadow-md ring-1 ring-zinc-900/10 dark:ring-white/20 transition-transform hover:scale-105 shrink-0`}>
        {/* SVG Shield + Medical Cross Hybrid Logo */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`${dim.icon}`}
        >
          {/* Shield Outline */}
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          {/* Medical Plus Cross Inside Shield */}
          <path d="M12 8v8" strokeWidth="2.5" />
          <path d="M8 12h8" strokeWidth="2.5" />
        </svg>

        {/* Glow Accent Dot */}
        <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-zinc-950 animate-pulse" />
      </div>

      {/* Optional Text Branding */}
      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className={`font-extrabold tracking-tight text-zinc-950 dark:text-white ${dim.title} leading-none`}>
              Spam <span className="text-emerald-600 dark:text-emerald-400">Dr</span>
            </span>
            {showTag && (
              <span className="text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-500 font-mono">
                UGZ Devs
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
