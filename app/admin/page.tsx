'use client';

import { useState, useEffect } from 'react';
import { Ban, Plus, Trash2, ShieldCheck } from 'lucide-react';
import Sidebar from '@/components/layout/Sidebar';
import { getCustomBlacklist, saveCustomBlacklist } from '@/lib/storage';
import { sanitizeInput } from '@/lib/security/sanitizer';

export default function AdminPage() {
  const [blacklist, setBlacklist] = useState<string[]>([]);
  const [newDomain, setNewDomain] = useState('');
  const [statusNote, setStatusNote] = useState<string | null>(null);

  useEffect(() => {
    setBlacklist(getCustomBlacklist());
  }, []);

  const addBlacklistDomain = () => {
    const clean = sanitizeInput(newDomain, 120).sanitized.toLowerCase();
    if (!clean || !clean.includes('.')) {
      setStatusNote('Enter a valid domain such as fake-login-bank.xyz.');
      return;
    }
    if (blacklist.includes(clean)) {
      setStatusNote('Domain is already present in the blocklist.');
      return;
    }
    const updated = [clean, ...blacklist];
    setBlacklist(updated);
    saveCustomBlacklist(updated);
    setNewDomain('');
    setStatusNote(`Added ${clean} to persisted blocklist.`);
  };

  const removeBlacklistDomain = (domain: string) => {
    const updated = blacklist.filter((d) => d !== domain);
    setBlacklist(updated);
    saveCustomBlacklist(updated);
    setStatusNote(`Removed ${domain} from blocklist.`);
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      <Sidebar />
      <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto w-full space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Admin Blocklist &amp; Guardrails Console
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500">
            Manage custom blocked scam domains persisted across your workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-rose-500 uppercase">
              <Ban className="w-4 h-4" aria-hidden="true" />
              <span>Blocked Domains</span>
            </div>
            <div className="text-2xl font-extrabold tabular-nums text-rose-600 dark:text-rose-400">{blacklist.length}</div>
          </div>
          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-500 uppercase">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Guardrail Pipeline</span>
            </div>
            <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">ENFORCED</div>
          </div>
        </div>

        <section className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4">
          <label htmlFor="blacklist-domain-input" className="block text-sm font-bold text-zinc-900 dark:text-white">
            Custom Domain Blocklist Manager
          </label>
          <div className="flex gap-2">
            <input
              id="blacklist-domain-input"
              type="text"
              value={newDomain}
              onChange={(e) => setNewDomain(e.target.value)}
              placeholder="e.g. fake-login-bank.xyz"
              className="flex-1 px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-xs font-mono text-zinc-900 dark:text-zinc-100"
            />
            <button
              type="button"
              onClick={addBlacklistDomain}
              className="px-4 py-2 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold text-xs flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add Domain</span>
            </button>
          </div>

          {statusNote && (
            <p role="status" aria-live="polite" className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              {statusNote}
            </p>
          )}

          <div className="space-y-2 pt-2">
            {blacklist.map((domain) => (
              <div
                key={domain}
                className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 flex items-center justify-between font-mono text-xs"
              >
                <span className="text-rose-600 dark:text-rose-400 font-bold">{domain}</span>
                <button
                  type="button"
                  aria-label={`Remove ${domain} from blocklist`}
                  onClick={() => removeBlacklistDomain(domain)}
                  className="p-1 text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
