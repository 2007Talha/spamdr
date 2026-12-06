'use client';

import { useState, useCallback } from 'react';
import { Search, CheckCircle2 } from 'lucide-react';
import Sidebar from '@/components/layout/Sidebar';
import type { ApiEnvelope } from '@/types';

interface ThreatLookupResult {
  target: string;
  clean: boolean;
  score: number;
  matches: string[];
  timestamp: string;
}

const INITIAL_PROVIDERS = [
  { name: 'Spam Dr Heuristic Registry', id: 'spamdr', status: 'ONLINE', latency: '2ms', enabled: true },
  { name: 'Google Safe Browsing Bridge', id: 'google', status: 'READY', latency: '42ms', enabled: true },
  { name: 'Typosquatting Brand Detector', id: 'typo', status: 'ONLINE', latency: '1ms', enabled: true },
  { name: 'Suspicious TLD Index', id: 'tld', status: 'ONLINE', latency: '1ms', enabled: true },
];

export default function ThreatIntelPage() {
  const [queryInput, setQueryInput] = useState('');
  const [queryResult, setQueryResult] = useState<ThreatLookupResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [providers, setProviders] = useState(INITIAL_PROVIDERS);

  const toggleProvider = useCallback((id: string) => {
    setProviders((prev) => prev.map((p) => (p.id === id ? { ...p, enabled: !p.enabled } : p)));
  }, []);

  const handleLookup = async () => {
    const trimmed = queryInput.trim();
    if (!trimmed) {
      setErrorMsg('Enter a domain or IP address to inspect.');
      return;
    }
    setErrorMsg(null);
    setLoading(true);
    try {
      const res = await fetch('/api/v1/threat-intel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target: trimmed }),
      });
      const json = (await res.json()) as ApiEnvelope<ThreatLookupResult>;
      if (json.success && json.data) setQueryResult(json.data);
      else setErrorMsg(json.error?.message ?? 'Lookup failed.');
    } catch {
      setErrorMsg('Unable to reach threat intelligence endpoint.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      <Sidebar />
      <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Threat Intelligence Hub
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500">
            Verify domains and IP addresses against Spam Dr blocklist and reputation rules.
          </p>
        </div>

        <section className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4">
          <label htmlFor="threat-intel-input" className="block text-xs font-bold uppercase tracking-wider text-zinc-500">
            Domain / IP Reputation Lookup
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
              <Search className="w-4 h-4 text-zinc-400" aria-hidden="true" />
              <input
                id="threat-intel-input"
                type="text"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                placeholder="e.g. micros0ft-login.info or 192.168.1.100"
                className="w-full bg-transparent outline-none text-xs font-mono text-zinc-900 dark:text-zinc-100"
              />
            </div>
            <button
              type="button"
              onClick={handleLookup}
              disabled={loading}
              className="px-6 py-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold text-xs hover:opacity-90 disabled:opacity-60"
            >
              {loading ? 'Checking...' : 'Lookup Target'}
            </button>
          </div>

          {errorMsg && <p role="alert" className="text-xs text-rose-500 font-medium">{errorMsg}</p>}

          {queryResult && (
            <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Target: {queryResult.target}</span>
                <span className={queryResult.clean ? 'text-emerald-500' : 'text-rose-500'}>
                  {queryResult.clean ? 'CLEAN RECORD' : `FLAGGED (${queryResult.score}/100 RISK)`}
                </span>
              </div>
              <ul className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                {queryResult.matches.map((m, idx) => (
                  <li key={idx} className="flex items-center gap-2 font-mono">
                    <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section aria-label="Detection Feeds" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {providers.map((p) => (
            <div key={p.id} className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-between">
              <div className="space-y-1">
                <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{p.name}</div>
                <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-mono">
                  <span className="text-emerald-500 font-bold">{p.status}</span>
                  <span>• {p.latency}</span>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={p.enabled}
                aria-label={`Toggle ${p.name}`}
                onClick={() => toggleProvider(p.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                  p.enabled
                    ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950'
                    : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {p.enabled ? 'Enabled' : 'Paused'}
              </button>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
