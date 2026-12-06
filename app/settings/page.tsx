'use client';

import { useState, useEffect } from 'react';
import { Cpu, Check, Shield } from 'lucide-react';
import Sidebar from '@/components/layout/Sidebar';
import ThemeToggle from '@/components/ui/ThemeToggle';
import ComfortModeToggle from '@/components/ui/ComfortModeToggle';
import { STORAGE_KEYS } from '@/lib/config/constants';
import type { AIProvider, ApiEnvelope } from '@/types';

interface HealthStatus {
  geminiConfigured: boolean;
  safeBrowsingConfigured: boolean;
  cacheEntries: number;
}

export default function SettingsPage() {
  const [selectedProvider, setSelectedProvider] = useState<AIProvider>('gemini');
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USER_SETTINGS);
    if (saved === 'gemini' || saved === 'heuristic') setSelectedProvider(saved);

    fetch('/api/v1/health')
      .then((res) => res.json())
      .then((json: ApiEnvelope<HealthStatus>) => {
        if (json.success && json.data) setHealth(json.data);
      })
      .catch(() => setHealth(null));
  }, []);

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEYS.USER_SETTINGS, selectedProvider);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      <Sidebar />
      <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto w-full space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Settings &amp; Engine Preferences
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500">
            Select your reasoning mode, inspect server-side environment status, and toggle accessibility options.
          </p>
        </div>

        <section className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-zinc-700 dark:text-zinc-300" aria-hidden="true" />
            <h2 className="text-base font-bold text-zinc-900 dark:text-white">AI Intelligence Engine</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { id: 'gemini' as const, name: 'Google Gemini AI + Deterministic', desc: 'Uses server-side GEMINI_API_KEY with automatic offline fallback.' },
              { id: 'heuristic' as const, name: 'Offline Deterministic Engine', desc: 'Zero-latency 100% local rules with zero external network calls.' },
            ].map((prov) => (
              <button
                key={prov.id}
                type="button"
                onClick={() => setSelectedProvider(prov.id)}
                className={`p-4 rounded-xl border text-left transition-all ${
                  selectedProvider === prov.id
                    ? 'border-zinc-900 dark:border-zinc-100 bg-zinc-50 dark:bg-zinc-950 shadow-sm'
                    : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-400'
                }`}
              >
                <div className="font-bold text-xs text-zinc-900 dark:text-zinc-100">{prov.name}</div>
                <p className="text-[11px] text-zinc-500 mt-1">{prov.desc}</p>
              </button>
            ))}
          </div>

          <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 space-y-1.5 text-xs">
            <div className="flex items-center gap-2 font-bold text-zinc-800 dark:text-zinc-200">
              <Shield className="w-4 h-4 text-emerald-500" aria-hidden="true" />
              <span>Zero-Trust Environment Status (Keys remain server-side in .env.local)</span>
            </div>
            <p className="text-zinc-500 font-mono">
              GEMINI_API_KEY: {health?.geminiConfigured ? 'CONFIGURED' : 'NOT SET (Offline Fallback Active)'} • Cache Entries: {health?.cacheEntries ?? 0}
            </p>
          </div>
        </section>

        <section className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4">
          <h2 className="text-base font-bold text-zinc-900 dark:text-white">Display &amp; Accessibility</h2>
          <div className="flex flex-wrap items-center gap-4">
            <ThemeToggle />
            <ComfortModeToggle />
          </div>
        </section>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleSave}
            className="px-6 py-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold text-xs flex items-center gap-2"
          >
            {savedNotice ? <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" /> : null}
            <span>{savedNotice ? 'Preferences Saved' : 'Save Preferences'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
