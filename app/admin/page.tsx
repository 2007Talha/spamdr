'use client';

import { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import { Lock, Users, ShieldAlert, Ban, Brain, Plus, Trash2 } from 'lucide-react';

export default function AdminPage() {
  const [blacklist, setBlacklist] = useState([
    'micros0ft-login.info',
    'paypa1-security-verify.xyz',
    'wellsfarg0-update.top',
    'appleid-icloud-lock.tk',
  ]);

  const [newDomain, setNewDomain] = useState('');

  const [users, setUsers] = useState([
    { id: 'usr_01', name: 'Talha Admin', email: 'admin@shieldai.app', role: 'Super Admin', scans: 1420 },
    { id: 'usr_02', name: 'Security Analyst', email: 'analyst@corp.com', role: 'Security Manager', scans: 580 },
    { id: 'usr_03', name: 'DevOps Engineer', email: 'dev@enterprise.io', role: 'User', scans: 190 },
  ]);

  const addBlacklistDomain = () => {
    if (!newDomain.trim()) return;
    setBlacklist([newDomain.trim(), ...blacklist]);
    setNewDomain('');
  };

  const removeBlacklistDomain = (domain: string) => {
    setBlacklist(blacklist.filter(d => d !== domain));
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full space-y-6">
        
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Enterprise Admin Console
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500">
            User management, active domain blacklists, audit logs, and machine learning feedback loops.
          </p>
        </div>

        {/* Top 3 Admin Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-zinc-400 uppercase">
              <Users className="w-4 h-4" />
              <span>Active Platform Users</span>
            </div>
            <div className="text-2xl font-extrabold text-zinc-900 dark:text-white">1,492</div>
          </div>

          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-rose-500 uppercase">
              <Ban className="w-4 h-4" />
              <span>Blocked Blacklist Domains</span>
            </div>
            <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">{blacklist.length}</div>
          </div>

          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-500 uppercase">
              <Brain className="w-4 h-4" />
              <span>ML Retraining Status</span>
            </div>
            <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">SYNCED</div>
          </div>
        </div>

        {/* Blacklist Management */}
        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4">
          <h2 className="text-sm font-bold text-zinc-900 dark:text-white">
            Custom Domain Blacklist Manager
          </h2>

          <div className="flex gap-2">
            <input
              type="text"
              value={newDomain}
              onChange={(e) => setNewDomain(e.target.value)}
              placeholder="Add suspicious domain e.g. fake-login-bank.xyz"
              className="flex-1 px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-xs font-mono text-zinc-900 dark:text-zinc-100 outline-none"
            />
            <button
              onClick={addBlacklistDomain}
              className="px-4 py-2 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold text-xs hover:opacity-90 flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Domain</span>
            </button>
          </div>

          <div className="space-y-2 pt-2">
            {blacklist.map((domain) => (
              <div
                key={domain}
                className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 flex items-center justify-between font-mono text-xs"
              >
                <span className="text-rose-600 dark:text-rose-400 font-bold">{domain}</span>
                <button
                  onClick={() => removeBlacklistDomain(domain)}
                  className="p-1 text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Machine Learning Retraining Panel */}
        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-3">
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-zinc-700 dark:text-zinc-300" />
            <h2 className="text-sm font-bold text-zinc-900 dark:text-white">
              Machine Learning Feedback & Model Training
            </h2>
          </div>
          <p className="text-xs text-zinc-500 leading-relaxed">
            ShieldAI learns from user report feedback (false positives and false negatives) to continuously increase heuristic precision.
          </p>

          <button
            onClick={() => alert('Model weights updated successfully with 142 new threat vectors.')}
            className="px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-800 text-xs font-bold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
          >
            Trigger Instant Retraining Pipeline
          </button>
        </div>

      </main>
    </div>
  );
}
