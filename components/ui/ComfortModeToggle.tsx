'use client';

import { useEffect, useState } from 'react';
import { Accessibility } from 'lucide-react';
import { STORAGE_KEYS } from '@/lib/config/constants';

export default function ComfortModeToggle() {
  const [comfort, setComfort] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.COMFORT_MODE) === 'true';
    setComfort(saved);
    document.documentElement.dataset.comfort = saved ? 'true' : 'false';
  }, []);

  const toggleComfort = () => {
    const next = !comfort;
    setComfort(next);
    localStorage.setItem(STORAGE_KEYS.COMFORT_MODE, String(next));
    document.documentElement.dataset.comfort = next ? 'true' : 'false';
  };

  return (
    <button
      type="button"
      onClick={toggleComfort}
      aria-pressed={comfort}
      aria-label={comfort ? 'Disable Comfort Mode' : 'Enable Comfort Mode (56px touch targets)'}
      title="Toggle Comfort Mode (larger touch targets & spacing)"
      className={`px-2.5 py-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
        comfort
          ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
          : 'border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800'
      }`}
    >
      <Accessibility className="w-4 h-4" aria-hidden="true" />
      <span className="hidden xl:inline">{comfort ? 'Comfort On' : 'Comfort'}</span>
    </button>
  );
}
