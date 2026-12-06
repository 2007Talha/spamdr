'use client';

import Sidebar from '@/components/layout/Sidebar';
import { Download, Chrome } from 'lucide-react';

export default function ExtensionPage() {
  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      <Sidebar />
      <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto w-full space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Browser Extension (Chrome &amp; Edge)
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500">
            Right-click any suspicious link or text message to assess scam risk before clicking.
          </p>
        </div>

        <section className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
              <Chrome className="w-6 h-6 text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-bold text-zinc-900 dark:text-white">Spam Dr Manifest V3 Package</h2>
              <p className="text-xs text-zinc-500">Compatible with Chrome, Edge, Brave, and Opera</p>
            </div>
          </div>
          <a
            href="/extension/manifest.json"
            download="spamdr_extension.json"
            className="w-full py-3 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold text-xs hover:opacity-90 flex items-center justify-center gap-2 shadow-sm"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download Extension Manifest (/public/extension)</span>
          </a>
        </section>

        <section className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-3">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white">Installation Steps</h3>
          <ol className="space-y-2.5 text-xs text-zinc-700 dark:text-zinc-300 list-decimal list-inside">
            <li>Open <code>chrome://extensions</code> in your browser address bar.</li>
            <li>Enable <strong>Developer Mode</strong> in the top-right corner.</li>
            <li>Click <strong>Load Unpacked</strong> and select the <code>/public/extension</code> folder.</li>
          </ol>
        </section>
      </div>
    </div>
  );
}
