'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import Footer from '@/components/layout/Footer';
import HeroDemoPreview from '@/components/home/HeroDemoPreview';
import HomeFeatureGrid from '@/components/home/HomeFeatureGrid';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section
        aria-labelledby="hero-heading"
        className="pt-12 pb-16 md:pt-20 md:pb-24 px-4 sm:px-6 max-w-7xl mx-auto w-full"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>AI Scam Defense • Gemini + Offline Deterministic Engine</span>
            </div>

            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.08]"
            >
              Spot Digital Scams{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-cyan-500 dark:from-emerald-400 dark:to-cyan-300">
                Before You Click.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
              Identify phishing messages, fraudulent websites, fake offers, suspicious emails, and
              social-engineering attempts. Understand exactly why content is risky and get clear,
              actionable guidance in seconds.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Link
                href="/scan"
                className="px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20"
              >
                <span>Open Scan Center</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/dashboard"
                className="px-6 py-3.5 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0E1117] text-slate-900 dark:text-slate-100 font-semibold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex items-center justify-center"
              >
                <span>Security Dashboard</span>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800/80">
              <div>
                <div className="text-xl font-extrabold tabular-nums text-slate-900 dark:text-white">8</div>
                <div className="text-[11px] text-slate-500 font-medium">Scam Channels</div>
              </div>
              <div>
                <div className="text-xl font-extrabold tabular-nums text-emerald-600 dark:text-emerald-400">&lt; 5ms</div>
                <div className="text-[11px] text-slate-500 font-medium">LRU Cache Hit</div>
              </div>
              <div>
                <div className="text-xl font-extrabold text-slate-900 dark:text-white">Zero-Trust</div>
                <div className="text-[11px] text-slate-500 font-medium">PII Redaction</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroDemoPreview />
          </div>
        </div>
      </section>

      <HomeFeatureGrid />
      <Footer />
    </div>
  );
}
