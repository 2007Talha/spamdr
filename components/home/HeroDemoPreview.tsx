'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, ArrowUpRight, CheckCircle2, ShieldAlert } from 'lucide-react';

const DEMO_CASES = [
  {
    id: 'url',
    label: 'Fraudulent Site',
    input: 'https://micros0ft-security-update.info/login',
    verdict: 'PHISHING',
    score: 94,
    why: 'Lookalike brand spelling ("0" for "o") + high-risk .info extension',
    action: 'Close tab immediately and never enter your Microsoft credentials.',
  },
  {
    id: 'offer',
    label: 'Fake Offer',
    input: 'Congrats! You won $5,000. Keep confidential & send gift card code.',
    verdict: 'SCAM',
    score: 88,
    why: 'Unsolicited prize bait paired with secrecy & gift-card coercion',
    action: 'Never pay fees or share gift card codes to claim a prize.',
  },
  {
    id: 'sms',
    label: 'Phishing SMS',
    input: 'URGENT: Bank account blocked! Share OTP 849201 to verify now.',
    verdict: 'SCAM',
    score: 90,
    why: 'Requests One-Time Password (OTP) under artificial lockout panic',
    action: 'Never share OTP codes; call the official number on your card.',
  },
];

export default function HeroDemoPreview() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = DEMO_CASES[selectedIdx] ?? DEMO_CASES[0]!;

  return (
    <div className="surface-card rounded-3xl p-5 sm:p-6 space-y-4 text-left">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
          Interactive Risk Preview
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400 text-[11px] font-bold tabular-nums">
          {current.verdict} • {current.score}/100
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Sample scam previews">
        {DEMO_CASES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selectedIdx === idx}
            onClick={() => setSelectedIdx(idx)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedIdx === idx
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950'
                : 'bg-slate-100 dark:bg-slate-800/70 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#06070A] border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-800 dark:text-slate-200">
        {current.input}
      </div>

      <div className="space-y-2.5 text-xs">
        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-rose-500/[0.07] border border-rose-500/20">
          <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <div className="font-bold text-rose-700 dark:text-rose-300">Why it appears risky</div>
            <div className="text-slate-600 dark:text-slate-300 mt-0.5">{current.why}</div>
          </div>
        </div>

        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-500/[0.07] border border-emerald-500/20">
          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <div className="font-bold text-emerald-700 dark:text-emerald-300">Safer decision</div>
            <div className="text-slate-600 dark:text-slate-300 mt-0.5">{current.action}</div>
          </div>
        </div>
      </div>

      <Link
        href="/scan"
        className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
      >
        <ShieldAlert className="w-4 h-4" aria-hidden="true" />
        <span>Test Your Own Message or Link</span>
        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
