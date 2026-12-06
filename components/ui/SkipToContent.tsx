'use client';

export default function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-zinc-900 focus:text-white dark:focus:bg-zinc-100 dark:focus:text-zinc-950 focus:font-bold focus:text-xs focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
    >
      Skip to main content
    </a>
  );
}
