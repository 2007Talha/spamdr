'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Globe,
  Mail,
  MessageSquare,
  QrCode,
  FileCheck,
  PhoneCall,
  Image as ImageIcon,
  ArrowRight,
  CheckCircle2,
  Lock,
  ChevronDown,
  Cpu
} from 'lucide-react';
import Footer from '@/components/layout/Footer';

export default function HomePage() {
  const [typedText, setTypedText] = useState('');
  const fullText = 'Instantly detect phishing, scam URLs, fake emails, and malicious files with AI.';
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 35);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: Globe,
      title: 'URL & Domain Security',
      desc: 'Checks domain age, typosquatting (micros0ft-login.com), HTTPS lock, and redirect chains.',
    },
    {
      icon: Mail,
      title: 'Email Header & Body Scan',
      desc: 'Analyzes SPF/DKIM/DMARC headers, sender spoofing, and high-pressure urgency language.',
    },
    {
      icon: MessageSquare,
      title: 'SMS Scam Protection',
      desc: 'Detects fake OTP requests, bank lockout traps, KYC fraud, and delivery scam links.',
    },
    {
      icon: QrCode,
      title: 'QR Code Decoder',
      desc: 'Extracts web address from camera streams or uploaded images before you visit.',
    },
    {
      icon: FileCheck,
      title: 'Attachment Scanner',
      desc: 'Inspects PDF, DOCX, and ZIP archives for hidden executable scripts and macro threats.',
    },
    {
      icon: PhoneCall,
      title: 'Phone Number Reputation',
      desc: 'Looks up caller spam databases, region codes, and known telemarketer scam reports.',
    },
  ];

  const faqs = [
    {
      q: 'How does ShieldAI detect phishing and scam messages?',
      a: 'ShieldAI combines multi-provider AI language models with automated cybersecurity checks. It looks at domain age, SSL encryption, fake typosquatting spellings, SPF/DKIM email headers, and urgency pressure patterns.'
    },
    {
      q: 'Is my personal data kept private when scanning?',
      a: 'Yes. ShieldAI complies with strict privacy standards. No personal data, email addresses, or phone numbers are stored in plain text or logged to external analytics.'
    },
    {
      q: 'Which AI models are supported?',
      a: 'You can switch between OpenAI GPT-4o, Google Gemini, Anthropic Claude 3.5, or local Cyber-LLM heuristics directly from settings.'
    },
    {
      q: 'Can I integrate ShieldAI with my company using an API?',
      a: 'Yes! ShieldAI provides developer REST endpoints (/api/v1/scan/url, /api/v1/scan/email, /api/v1/scan/sms, etc.) with rate limiting and cURL/JS/Python support.'
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-32 px-4 max-w-6xl mx-auto text-center space-y-8">
        
        {/* Top Tag Pill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-300 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-xs font-semibold text-zinc-700 dark:text-zinc-300"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span>Enterprise AI Security Engine 1.0</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-zinc-950 dark:text-white max-w-4xl mx-auto leading-[1.15]"
        >
          Stop Cyber Threats <br />
          <span className="text-zinc-500 dark:text-zinc-400">Before You Click.</span>
        </motion.h1>

        {/* Real-time Typing Subtitle */}
        <p className="text-sm sm:text-xl text-zinc-600 dark:text-zinc-400 font-mono max-w-2xl mx-auto min-h-[3rem] flex items-center justify-center text-center">
          <span>{typedText}</span>
          <span className="inline-block w-2 h-4 bg-zinc-900 dark:bg-white ml-1 animate-pulse" />
        </p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2"
        >
          <Link
            href="/scan"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-bold text-sm hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 shadow-lg"
          >
            <span>Launch Scan Center</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/dashboard"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 font-semibold text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all flex items-center justify-center gap-2"
          >
            <span>View Dashboard</span>
          </Link>
        </motion.div>

        {/* Live Interactive Scanner Bar */}
        <div className="pt-8 max-w-3xl mx-auto w-full">
          <div className="p-3 rounded-2xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xl flex flex-col sm:flex-row items-center gap-2.5 w-full">
            <div className="flex items-center gap-2 px-2 text-zinc-400 text-xs font-mono w-full sm:w-auto shrink-0">
              <Lock className="w-4 h-4" />
              <span>https://</span>
            </div>
            <input
              type="text"
              readOnly
              value="micros0ft-verify-account.info/login"
              className="w-full bg-zinc-50 dark:bg-zinc-950 px-3 py-2 rounded-lg text-xs font-mono text-zinc-800 dark:text-zinc-200 outline-none border border-zinc-200 dark:border-zinc-800 truncate"
            />
            <Link
              href="/scan?sample=url"
              className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-red-600 text-white font-bold text-xs hover:bg-red-700 transition-colors whitespace-nowrap text-center shrink-0"
            >
              Scan Live Demo
            </Link>
          </div>
        </div>

      </section>

      {/* Stats Section */}
      <section className="border-y border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 py-12 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white">100M+</div>
            <div className="text-xs font-medium text-zinc-500 mt-1 uppercase tracking-wider">Threat Signatures</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white">&lt; 200ms</div>
            <div className="text-xs font-medium text-zinc-500 mt-1 uppercase tracking-wider">Analysis Speed</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white">99.8%</div>
            <div className="text-xs font-medium text-zinc-500 mt-1 uppercase tracking-wider">Phishing Detection Accuracy</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white">Zero</div>
            <div className="text-xs font-medium text-zinc-500 mt-1 uppercase tracking-wider">Data Logs Stored</div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            7 Specialized AI Detection Scanners
          </h2>
          <p className="text-sm text-zinc-500 max-w-xl mx-auto">
            Clean, plain-English explanations with immediate recommendations so you know what is safe and what to avoid.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => {
            const IconComponent = feat.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-400 dark:hover:border-zinc-700 transition-all space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-900 dark:text-zinc-100">
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-white">{feat.title}</h3>
                <p className="text-xs text-zinc-500 leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 px-4 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Transparent Pricing</h2>
            <p className="text-xs text-zinc-500">Choose the security tier that fits your needs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Free */}
            <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Personal</h3>
                  <p className="text-xs text-zinc-500">Free forever for individuals</p>
                </div>
                <div className="text-3xl font-extrabold text-zinc-900 dark:text-white">$0 <span className="text-xs font-normal text-zinc-500">/ mo</span></div>
                <ul className="space-y-2.5 text-xs text-zinc-600 dark:text-zinc-400">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> 50 Scans per day</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> URL, Email & SMS Scanner</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Plain-English Explanations</li>
                </ul>
              </div>
              <Link href="/scan" className="w-full py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-800 font-bold text-xs text-center hover:bg-zinc-100 dark:hover:bg-zinc-800">Start Free</Link>
            </div>

            {/* Pro Featured */}
            <div className="p-6 rounded-2xl border-2 border-zinc-900 dark:border-zinc-100 bg-white dark:bg-zinc-900 space-y-6 flex flex-col justify-between relative shadow-xl">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold text-[10px] tracking-wider uppercase">MOST POPULAR</span>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Pro Cybersecurity</h3>
                  <p className="text-xs text-zinc-500">For power users and small teams</p>
                </div>
                <div className="text-3xl font-extrabold text-zinc-900 dark:text-white">$19 <span className="text-xs font-normal text-zinc-500">/ mo</span></div>
                <ul className="space-y-2.5 text-xs text-zinc-600 dark:text-zinc-400">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Unlimited Scans</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> All 7 Scanner Types</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> AI Provider Switcher (GPT-4o, Gemini, Claude)</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Chrome & Edge Browser Extension</li>
                </ul>
              </div>
              <Link href="/scan" className="w-full py-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold text-xs text-center hover:opacity-90">Get Pro</Link>
            </div>

            {/* Enterprise */}
            <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Enterprise API</h3>
                  <p className="text-xs text-zinc-500">For security operations & platforms</p>
                </div>
                <div className="text-3xl font-extrabold text-zinc-900 dark:text-white">$99 <span className="text-xs font-normal text-zinc-500">/ mo</span></div>
                <ul className="space-y-2.5 text-xs text-zinc-600 dark:text-zinc-400">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> 100,000 API Requests</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Custom Machine Learning Models</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> 24/7 Dedicated Support</li>
                </ul>
              </div>
              <Link href="/api-docs" className="w-full py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-800 font-bold text-xs text-center hover:bg-zinc-100 dark:hover:bg-zinc-800">Explore API</Link>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 max-w-4xl mx-auto space-y-8">
        <h2 className="text-3xl font-bold tracking-tight text-center text-zinc-900 dark:text-white">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-4 text-left font-semibold text-sm flex items-center justify-between text-zinc-900 dark:text-white"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === idx && (
                <div className="px-4 pb-4 text-xs text-zinc-500 leading-relaxed border-t border-zinc-100 dark:border-zinc-800/50 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
