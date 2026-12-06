interface SpamDrLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showIcon?: boolean;
  showText?: boolean;
  showTag?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { box: 'w-7 h-7', title: 'text-lg', textSpace: 'gap-2' },
  md: { box: 'w-9 h-9', title: 'text-xl sm:text-2xl', textSpace: 'gap-2.5' },
  lg: { box: 'w-11 h-11', title: 'text-2xl sm:text-3xl', textSpace: 'gap-3' },
  xl: { box: 'w-14 h-14', title: 'text-3xl sm:text-4xl', textSpace: 'gap-3.5' },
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
        <div className={`relative ${dim.box} shrink-0 drop-shadow-sm`}>
          <svg
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="spamdr-badge-grad" x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#0D9488" />
              </linearGradient>
            </defs>
            <rect width="40" height="40" rx="11" fill="url(#spamdr-badge-grad)" />
            <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="10.25" stroke="white" strokeOpacity="0.22" strokeWidth="1.5" />
            <path
              d="M20 7.5L10.5 11.7V19.6C10.5 26.2 14.55 32.15 20 34.2C25.45 32.15 29.5 26.2 29.5 19.6V11.7L20 7.5Z"
              fill="white"
              fillOpacity="0.16"
              stroke="white"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M14.5 20.5H17.2L19 16.5L21.2 23.5L23.2 19.5H25.8"
              stroke="white"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}

      {showText && (
        <div className="flex items-center gap-2">
          <span className={`font-sans font-extrabold tracking-tight text-zinc-950 dark:text-white ${dim.title} leading-none`}>
            Spam{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-cyan-300">
              Dr
            </span>
          </span>
          {showTag && (
            <span className="text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-mono">
              AI
            </span>
          )}
        </div>
      )}
    </div>
  );
}
