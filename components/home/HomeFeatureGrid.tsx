'use client';

import { useState } from 'react';
import {
  Globe,
  Mail,
  MessageSquare,
  ShieldAlert,
  FileCheck,
  PhoneCall,
  ChevronDown,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Globe,
    tag: 'Websites',
    title: 'Fraudulent Website Detection',
    desc: 'Detects typosquatting, raw IP hosts, high-risk TLDs, and missing TLS encryption.',
  },
  {
    icon: Mail,
    tag: 'Email',
    title: 'Suspicious Email Analysis',
    desc: 'Evaluates SPF/DKIM failure markers, brand sender spoofing, and embedded links.',
  },
  {
    icon: MessageSquare,
    tag: 'SMS & DMs',
    title: 'Phishing Message Scanner',
    desc: 'Flags OTP theft, fake bank lockout scares, and courier smishing traps.',
  },
  {
    icon: ShieldAlert,
    tag: 'Manipulation',
    title: 'Fake Offers & Social Engineering',
    desc: 'Exposes secrecy coercion, gift-card demands, and unrealistic prize or crypto lures.',
  },
  {
    icon: FileCheck,
    tag: 'Attachments',
    title: 'Attachment Malware Guard',
    desc: 'Identifies double extensions (.pdf.exe), executables, and active macro documents.',
  },
  {
    icon: PhoneCall,
    tag: 'Callers & QR',
    title: 'Caller & QR Verification',
    desc: 'Evaluates suspicious caller prefixes and decodes QR link destinations safely.',
  },
];

const FAQS = [
  {
    q: 'How does Spam Dr explain why content is risky?',
    a: 'Every scan passes through XSS sanitization, PII redaction, prompt-injection defense, and an AI + deterministic heuristic engine that surfaces weighted risk drivers and plain-English explanations.',
  },
  {
    q: 'Does it work if external AI APIs are offline or timed out?',
    a: 'Yes. If Gemini is unavailable or times out after 3.5 seconds, Spam Dr seamlessly executes its 100% offline deterministic rule engine with zero downtime.',
  },
  {
    q: 'Is personal information protected before AI analysis?',
    a: 'Yes. Emails, phone numbers, SSNs, card numbers, and street addresses are scrubbed into [REDACTED] tokens before external inference.',
  },
];

export default function HomeFeatureGrid() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <section aria-labelledby="features-heading" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-10">
        <div className="text-center space-y-2">
          <h2 id="features-heading" className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Multi-Channel Scam &amp; Social-Engineering Protection
          </h2>
          <p className="text-sm text-slate-500 max-w-xl mx-auto">
            Plain-English explanations paired with actionable next steps for individuals and security teams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <article
                key={feat.title}
                className="surface-card p-6 rounded-2xl hover:border-emerald-500/40 transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                    {feat.tag}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{feat.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{feat.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="py-14 px-4 sm:px-6 max-w-4xl mx-auto w-full space-y-6">
        <h2 id="faq-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-center text-slate-900 dark:text-white">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <div key={faq.q} className="surface-card rounded-2xl overflow-hidden">
              <button
                type="button"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-4 text-left font-semibold text-sm flex items-center justify-between text-slate-900 dark:text-white"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {openFaq === idx && (
                <div className="px-4 pb-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800/80 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
