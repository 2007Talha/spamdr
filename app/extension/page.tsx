'use client';

import Sidebar from '@/components/layout/Sidebar';
import { Download, Chrome, ShieldCheck, CheckCircle2, Copy } from 'lucide-react';

export default function ExtensionPage() {
  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto w-full space-y-6">
        
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Browser Extension (Chrome & Edge)
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500">
            Protect your browsing in real time. Right-click any link or text message to analyze threats before opening.
          </p>
        </div>

        {/* Download Box */}
        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
              <Chrome className="w-6 h-6 text-zinc-900 dark:text-zinc-100" />
            </div>
            <div>
              <h2 className="text-base font-bold text-zinc-900 dark:text-white">
                ShieldAI Manifest V3 Package
              </h2>
              <p className="text-xs text-zinc-500">Compatible with Google Chrome, Microsoft Edge, Brave, and Opera</p>
            </div>
          </div>

          <a
            href="/extension/manifest.json"
            download="shieldai_extension.json"
            className="w-full py-3 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold text-xs hover:opacity-90 transition-colors flex items-center justify-center gap-2 shadow-sm inline-block text-center"
          >
            <Download className="w-4 h-4 inline" />
            <span>Download Extension Folder (/public/extension)</span>
          </a>
        </div>

        {/* Installation Steps */}
        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
            How to Install in 3 Easy Steps:
          </h3>

          <ol className="space-y-3 text-xs text-zinc-700 dark:text-zinc-300">
            <li className="flex items-start gap-2">
              <span className="font-bold text-zinc-900 dark:text-zinc-100">1.</span>
              <span>Open <code>chrome://extensions</code> in your browser address bar.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-zinc-900 dark:text-zinc-100">2.</span>
              <span>Enable <strong>Developer Mode</strong> using the toggle in the top-right corner.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-zinc-900 dark:text-zinc-100">3.</span>
              <span>Click <strong>Load Unpacked</strong> and select the <code>/public/extension</code> folder from this project.</span>
            </li>
          </ol>
        </div>

      </main>
    </div>
  );
}
