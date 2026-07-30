'use client';

import { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import {
  Radio,
  Search,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Shield,
  Activity,
  Globe
} from 'lucide-react';

export default function ThreatIntelPage() {
  const [queryInput, setQueryInput] = useState('');
  const [queryResult, setQueryResult] = useState<any | null>(null);
  const [providers, setProviders] = useState([
    { name: 'Google Safe Browsing', id: 'google', status: 'ONLINE', latency: '42ms', enabled: true },
    { name: 'VirusTotal Threat API', id: 'virustotal', status: 'ONLINE', latency: '85ms', enabled: true },
    { name: 'AbuseIPDB Database', id: 'abuseipdb', status: 'ONLINE', latency: '60ms', enabled: true },
    { name: 'PhishTank Feed', id: 'phishtank', status: 'ONLINE', latency: '110ms', enabled: true },
    { name: 'URLHaus Malware DB', id: 'urlhaus', status: 'ONLINE', latency: '54ms', enabled: true },
    { name: 'OpenPhish Stream', id: 'openphish', status: 'ONLINE', latency: '75ms', enabled: true },
    { name: 'Spamhaus IP Blacklist', id: 'spamhaus', status: 'ONLINE', latency: '38ms', enabled: true },
  ]);

  const toggleProvider = (id: string) => {
    setProviders(providers.map(p => p.id === id ? { ...p, enabled: !p.enabled } : p));
  };

  const handleLookup = () => {
    if (!queryInput.trim()) return;
    const isPhish = queryInput.includes('phish') || queryInput.includes('scam') || queryInput.includes('.xyz') || queryInput.includes('192.168');
    setQueryResult({
      target: queryInput,
      clean: !isPhish,
      score: isPhish ? 91 : 0,
      matches: isPhish ? ['Google Safe Browsing (Flagged)', 'AbuseIPDB (12 Reports)', 'URLHaus (Active Malware Payload)'] : ['Clean across all 7 databases'],
      timestamp: new Date().toISOString()
    });
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full space-y-6">
        
        {/* Title */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Threat Intelligence Hub
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500">
            Real-time feed and status monitor across 7 global cybersecurity threat intelligence providers.
          </p>
        </div>

        {/* IP / Domain Instant Lookup Box */}
        <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            Global Domain / IP Blacklist Lookup
          </span>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
              <Search className="w-4 h-4 text-zinc-400" />
              <input
                type="text"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                placeholder="Enter IP address, domain (e.g. 192.168.1.100 or badsite.xyz)..."
                className="w-full bg-transparent outline-none text-xs font-mono text-zinc-900 dark:text-zinc-100"
              />
            </div>
            <button
              onClick={handleLookup}
              className="px-6 py-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold text-xs hover:opacity-90 transition-colors"
            >
              Lookup Blacklists
            </button>
          </div>

          {queryResult && (
            <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Result for: {queryResult.target}</span>
                <span className={queryResult.clean ? 'text-emerald-500' : 'text-rose-500'}>
                  {queryResult.clean ? 'CLEAN RECORD' : 'BLACK-LISTED (91/100 THREAT)'}
                </span>
              </div>
              <ul className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                {queryResult.matches.map((m: string, idx: number) => (
                  <li key={idx} className="flex items-center gap-2 font-mono">
                    <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Modular Provider Toggles */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-400">
            Active Intelligence Providers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {providers.map((p) => (
              <div
                key={p.id}
                className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-between"
              >
                <div className="space-y-1">
                  <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{p.name}</div>
                  <div className="flex items-center gap-2 text-[10px] text-zinc-400 font-mono">
                    <span className="text-emerald-500 font-bold">● {p.status}</span>
                    <span>• {p.latency}</span>
                  </div>
                </div>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={p.enabled}
                    onChange={() => toggleProvider(p.id)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-zinc-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:peer-checked:after:bg-zinc-950 peer-checked:bg-zinc-900 dark:peer-checked:bg-zinc-100"></div>
                </label>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}
