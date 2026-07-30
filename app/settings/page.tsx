'use client';

import { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { Cpu, Key, Bell, Shield, Check, Globe } from 'lucide-react';

export default function SettingsPage() {
  const [selectedProvider, setSelectedProvider] = useState<'openai' | 'gemini' | 'claude' | 'heuristic'>('openai');
  const [openaiKey, setOpenaiKey] = useState('sk-proj-94182******************');
  const [geminiKey, setGeminiKey] = useState('AIzaSyD941*******************');
  const [claudeKey, setClaudeKey] = useState('sk-ant-api03****************');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [browserNotifications, setBrowserNotifications] = useState(true);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto w-full space-y-6">
        
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Settings & Model Configuration
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500">
            Configure your active AI intelligence model, API credentials, and security preferences.
          </p>
        </div>

        {/* AI Model Switcher Card */}
        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-5">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-zinc-700 dark:text-zinc-300" />
            <h2 className="text-base font-bold text-zinc-900 dark:text-white">
              AI Security Intelligence Engine
            </h2>
          </div>
          <p className="text-xs text-zinc-500">
            Select the primary AI provider for analyzing threats, generating plain-English explanations, and assigning risk scores.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { id: 'openai', name: 'OpenAI GPT-4o', desc: 'Industry benchmark for nuanced NLP threat reasoning' },
              { id: 'gemini', name: 'Google Gemini Pro', desc: 'High-speed multimodal image & URL parsing' },
              { id: 'claude', name: 'Anthropic Claude 3.5', desc: 'Superior accuracy for code & document analysis' },
              { id: 'heuristic', name: 'Local Cyber-LLM', desc: 'Offline zero-latency security heuristic rules' },
            ].map((prov) => (
              <div
                key={prov.id}
                onClick={() => setSelectedProvider(prov.id as any)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedProvider === prov.id
                    ? 'border-zinc-900 dark:border-zinc-100 bg-zinc-50 dark:bg-zinc-950 shadow-sm'
                    : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-zinc-900 dark:text-zinc-100">{prov.name}</span>
                  {selectedProvider === prov.id && (
                    <span className="w-2 h-2 rounded-full bg-zinc-900 dark:bg-zinc-100" />
                  )}
                </div>
                <p className="text-[11px] text-zinc-500 mt-1">{prov.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* API Credentials Input */}
        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4">
          <div className="flex items-center gap-2">
            <Key className="w-5 h-5 text-zinc-700 dark:text-zinc-300" />
            <h2 className="text-base font-bold text-zinc-900 dark:text-white">
              Bring Your Own API Keys (BYOK)
            </h2>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="font-bold text-zinc-700 dark:text-zinc-300">OpenAI API Key</label>
              <input
                type="password"
                value={openaiKey}
                onChange={(e) => setOpenaiKey(e.target.value)}
                className="w-full mt-1 px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 font-mono text-zinc-900 dark:text-zinc-100 outline-none"
              />
            </div>
            <div>
              <label className="font-bold text-zinc-700 dark:text-zinc-300">Google Gemini API Key</label>
              <input
                type="password"
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                className="w-full mt-1 px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 font-mono text-zinc-900 dark:text-zinc-100 outline-none"
              />
            </div>
            <div>
              <label className="font-bold text-zinc-700 dark:text-zinc-300">Anthropic Claude API Key</label>
              <input
                type="password"
                value={claudeKey}
                onChange={(e) => setClaudeKey(e.target.value)}
                className="w-full mt-1 px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 font-mono text-zinc-900 dark:text-zinc-100 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Notifications & Theme */}
        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-zinc-700 dark:text-zinc-300" />
            <h2 className="text-base font-bold text-zinc-900 dark:text-white">
              Notifications & Appearance
            </h2>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between py-2 border-b border-zinc-100 dark:border-zinc-800">
              <div>
                <div className="font-bold text-zinc-800 dark:text-zinc-200">Email Threat Alerts</div>
                <div className="text-[11px] text-zinc-500">Receive instant alerts when high-risk phishing is detected</div>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="w-4 h-4 accent-zinc-900 dark:accent-zinc-100 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between py-2 border-b border-zinc-100 dark:border-zinc-800">
              <div>
                <div className="font-bold text-zinc-800 dark:text-zinc-200">Browser Push Warnings</div>
                <div className="text-[11px] text-zinc-500">Warn in browser before opening high-hazard links</div>
              </div>
              <input
                type="checkbox"
                checked={browserNotifications}
                onChange={(e) => setBrowserNotifications(e.target.checked)}
                className="w-4 h-4 accent-zinc-900 dark:accent-zinc-100 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between py-2">
              <div>
                <div className="font-bold text-zinc-800 dark:text-zinc-200">Color Theme Preference</div>
                <div className="text-[11px] text-zinc-500">Switch between High-Contrast Dark & Crisp Light mode</div>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full py-3.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold text-xs hover:opacity-90 transition-colors flex items-center justify-center gap-2 shadow-sm"
        >
          {isSaved ? (
            <>
              <Check className="w-4 h-4 text-emerald-500" />
              <span>Settings Saved Successfully!</span>
            </>
          ) : (
            <span>Save Preferences</span>
          )}
        </button>

      </main>
    </div>
  );
}
