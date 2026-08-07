import React from 'react';

interface SpamDrLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showIcon?: boolean;
  showText?: boolean;
  showTag?: boolean;
  className?: string;
}

export default function SpamDrLogo({
  size = 'md',
  showIcon = true,
  showText = true,
  showTag = false,
  className = '',
}: SpamDrLogoProps) {
  const sizeMap = {
    sm: { box: 'w-7 h-7', title: 'text-lg', textSpace: 'gap-1.5' },
    md: { box: 'w-9 h-9', title: 'text-xl sm:text-2xl', textSpace: 'gap-2' },
    lg: { box: 'w-11 h-11', title: 'text-2xl sm:text-3xl', textSpace: 'gap-2.5' },
    xl: { box: 'w-14 h-14', title: 'text-3xl sm:text-4xl', textSpace: 'gap-3' },
  };

  const dim = sizeMap[size] || sizeMap.md;

  return (
    <div className={`inline-flex items-center ${dim.textSpace} ${className}`}>
      {/* Icon Graphic Container */}
      {showIcon && (
        <div className={`relative ${dim.box} rounded-xl overflow-hidden flex items-center justify-center transition-transform hover:scale-105 shrink-0`}>
          <img
            src="/logo.png"
            alt="Spam Dr Logo"
            className="w-full h-full object-contain p-0.5"
          />
        </div>
      )}

      {/* Optional Text Branding */}
      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className={`font-sans font-extrabold tracking-tight text-zinc-950 dark:text-white ${dim.title} leading-none`}>
              Spam <span className="text-white">Dr</span>
            </span>
            {showTag && (
              <span className="text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-400 font-mono">
                UGZ Devs
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
