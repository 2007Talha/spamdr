'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import Footer from '@/components/layout/Footer';
import OmniScanner from '@/components/scan/OmniScanner';
import HomeFeatureGrid from '@/components/home/HomeFeatureGrid';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section
        aria-labelledby="hero-heading"
        className="pt-10 pb-12 md:pt-14 md:pb-16 px-4 sm:px-6 max-w-5xl mx-auto w-full space-y-8"
      >
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-xs font-bold text-emerald-700 dark:text-emerald-300">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>AI Scam Assessment • Auto-Detect + Offline Deterministic Fallback</span>
          </div>

          <h1
            id="hero-heading"
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.1]"
          >
            Check Any Link, Email, or Message{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-cyan-500 dark:from-emerald-400 dark:to-cyan-300">
              Before You Trust It.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Paste any suspicious content below. Spam Dr automatically detects the scam channel, explains why it appears risky, and gives clear next steps.
          </p>
        </div>

        <OmniScanner />

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-xs text-zinc-500">
          <Link href="/dashboard" className="hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold inline-flex items-center gap-1">
            <span>View Security Dashboard</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <span aria-hidden="true">•</span>
          <Link href="/history" className="hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold">
            Audit Scan Logs
          </Link>
          <span aria-hidden="true">•</span>
          <Link href="/api-docs" className="hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold">
            Developer REST API
          </Link>
        </div>
      </section>

      <HomeFeatureGrid />
      <Footer />
    </div>
  );
}
