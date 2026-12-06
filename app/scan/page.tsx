'use client';

import Sidebar from '@/components/layout/Sidebar';
import OmniScanner from '@/components/scan/OmniScanner';

export default function ScanCenterPage() {
  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      <Sidebar />
      <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto w-full space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
            AI Scam &amp; Threat Scan Center
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
            Paste any phishing message, fraudulent website, fake offer, suspicious email, or social-engineering attempt.
          </p>
        </div>

        <OmniScanner />
      </div>
    </div>
  );
}
