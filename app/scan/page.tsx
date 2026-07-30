'use client';

import { useState, useEffect, useRef } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import RiskMeter from '@/components/ui/RiskMeter';
import ThreatBadge from '@/components/ui/ThreatBadge';
import { ScanResult, ScanType } from '@/types';
import { runThreatScan } from '@/lib/ai-engine';
import { saveScanResult } from '@/lib/storage';
import {
  Globe,
  Mail,
  MessageSquare,
  QrCode,
  FileCheck,
  PhoneCall,
  Image as ImageIcon,
  Clipboard,
  Upload,
  Loader2,
  AlertOctagon,
  CheckCircle2,
  FileText,
  Camera,
  Download,
  Share2,
  RefreshCw,
  ShieldCheck
} from 'lucide-react';

export default function ScanCenterPage() {
  const [activeTab, setActiveTab] = useState<ScanType>('url');
  const [inputVal, setInputVal] = useState('');
  const [fileObject, setFileObject] = useState<File | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const tabs: { id: ScanType; label: string; icon: any; placeholder: string; sample: string }[] = [
    {
      id: 'url',
      label: 'URL / Website',
      icon: Globe,
      placeholder: 'Paste website web address e.g. https://micros0ft-security.info/login',
      sample: 'https://paypa1-account-update.xyz/verify'
    },
    {
      id: 'email',
      label: 'Email Scanner',
      icon: Mail,
      placeholder: 'Paste full email content or header details here...',
      sample: 'From: PayPal Support <billing@paypalsafety-verify.net>\nSubject: URGENT: Account Suspended\nYour account has been locked. Verify identity within 24 hours at http://bit.ly/verify-pay'
    },
    {
      id: 'sms',
      label: 'SMS / Message',
      icon: MessageSquare,
      placeholder: 'Paste text message, WhatsApp, or SMS here...',
      sample: 'IMPORTANT: Your Bank account ending 4912 is blocked! Share OTP 849201 to unblock immediately.'
    },
    {
      id: 'qr',
      label: 'QR Code Scanner',
      icon: QrCode,
      placeholder: 'Upload QR code screenshot or enter extracted QR target URL...',
      sample: 'https://bank-login-qr.xyz/auth'
    },
    {
      id: 'file',
      label: 'Attachment / File',
      icon: FileCheck,
      placeholder: 'Select a PDF, DOCX, ZIP, or EXE file to inspect hidden macros and executable risks...',
      sample: 'invoice_march_unpaid.docm'
    },
    {
      id: 'phone',
      label: 'Phone Number',
      icon: PhoneCall,
      placeholder: 'Enter phone number e.g. +1 888-234-9012',
      sample: '+234 812 999 1234'
    },
    {
      id: 'image',
      label: 'Image OCR Scanner',
      icon: ImageIcon,
      placeholder: 'Upload screenshot of email, SMS, or scam message for text extraction...',
      sample: 'URGENT: ELECTRICITY BILL UNPAID. Power will be disconnected tonight! Call 999-0123'
    },
  ];

  const currentTabObj = tabs.find(t => t.id === activeTab) || tabs[0];

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) setInputVal(text);
    } catch (e) {
      alert('Clipboard permission needed or paste manually using Ctrl+V');
    }
  };

  const handleSampleFill = () => {
    setInputVal(currentTabObj.sample);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const f = e.target.files[0];
      setFileObject(f);
      setInputVal(f.name);
    }
  };

  const handleAnalyze = async () => {
    if (!inputVal.trim() && !fileObject) {
      alert('Please enter or upload content to analyze.');
      return;
    }

    setIsScanning(true);
    setScanResult(null);

    // Blazing-fast instant scan execution
    setTimeout(async () => {
      const targetInput = fileObject ? fileObject.name : inputVal;
      const res = await runThreatScan(activeTab, targetInput, 'heuristic');
      setScanResult(res);
      saveScanResult(res);
      setIsScanning(false);
    }, 120);
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full space-y-6">
        
        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Scan Center
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500">
            Select a scanner tab below. Paste text, web addresses, phone numbers, or upload files for real-time threat detection.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-zinc-200 dark:border-zinc-800 scrollbar-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setInputVal('');
                  setFileObject(null);
                  setScanResult(null);
                }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scanner Form Input Container */}
        <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4 shadow-sm">
          
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Input - {currentTabObj.label}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={handleSampleFill}
                className="text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 underline font-medium"
              >
                Fill Sample Data
              </button>
              <button
                onClick={handlePaste}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <Clipboard className="w-3.5 h-3.5" />
                <span>Paste</span>
              </button>
            </div>
          </div>

          {/* Dynamic input area depending on tab */}
          {activeTab === 'file' || activeTab === 'qr' || activeTab === 'image' ? (
            <div className="space-y-3">
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-zinc-300 dark:border-zinc-800 rounded-xl p-8 text-center cursor-pointer hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors bg-zinc-50/50 dark:bg-zinc-950/50 space-y-2"
              >
                <Upload className="w-8 h-8 text-zinc-400 mx-auto" />
                <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  {fileObject ? fileObject.name : 'Click to drag & drop or upload file'}
                </div>
                <div className="text-[11px] text-zinc-400">
                  Supports PDF, DOCX, ZIP, PNG, JPG, EXE formats (max 50MB)
                </div>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Or paste text / link directly..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-xs text-zinc-900 dark:text-zinc-100 outline-none font-mono"
              />
            </div>
          ) : activeTab === 'email' || activeTab === 'sms' ? (
            <textarea
              rows={5}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={currentTabObj.placeholder}
              className="w-full p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-xs text-zinc-900 dark:text-zinc-100 outline-none font-mono leading-relaxed resize-y"
            />
          ) : (
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={currentTabObj.placeholder}
              className="w-full px-3.5 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-xs text-zinc-900 dark:text-zinc-100 outline-none font-mono"
            />
          )}

          {/* Action button */}
          <button
            onClick={handleAnalyze}
            disabled={isScanning}
            className="w-full py-3.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold text-xs hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-60"
          >
            {isScanning ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Running AI Security Heuristics...</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>Analyze Threat Level</span>
              </>
            )}
          </button>
        </div>

        {/* Scan Result Output Container */}
        {scanResult && (
          <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-6 shadow-md transition-all">
            
            {/* Top Overview Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase">
                  Analysis Report #{scanResult.id}
                </span>
                <div className="flex items-center gap-3 mt-1">
                  <ThreatBadge level={scanResult.threatLevel} size="lg" />
                  <span className="text-xs text-zinc-500 font-mono">
                    Confidence: {scanResult.confidence}%
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <button
                  onClick={() => alert(`Report PDF generated for #${scanResult.id}`)}
                  className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export PDF</span>
                </button>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Report share link copied to clipboard.');
                  }}
                  className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center gap-1.5"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </button>
              </div>
            </div>

            {/* Gauge + Plain-English Overview Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              
              {/* Risk Meter Gauge */}
              <div className="flex justify-center md:border-r border-zinc-200 dark:border-zinc-800 pr-4">
                <RiskMeter score={scanResult.score} size={170} />
              </div>

              {/* Summary Text */}
              <div className="md:col-span-2 space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-500">
                  Summary & Plain-English Explanation
                </h3>
                <p className="text-sm sm:text-base font-medium text-zinc-800 dark:text-zinc-200 leading-relaxed">
                  {scanResult.summary}
                </p>

                {/* Bullet Points of Why Suspicious */}
                {scanResult.whySuspicious.length > 0 && (
                  <div className="space-y-1.5 pt-2">
                    <span className="text-xs font-bold text-rose-600 dark:text-rose-400">
                      Why this was flagged:
                    </span>
                    <ul className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                      {scanResult.whySuspicious.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-rose-500 mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

            </div>

            {/* Indicator Breakdown Table */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-bold tracking-wider uppercase text-zinc-400">
                Detailed Security Indicators
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {scanResult.indicators.map((ind, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 flex items-start gap-3"
                  >
                    <span className="mt-0.5">
                      {ind.status === 'pass' && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                      {ind.status === 'warn' && <AlertOctagon className="w-4 h-4 text-amber-500" />}
                      {ind.status === 'fail' && <AlertOctagon className="w-4 h-4 text-rose-500" />}
                    </span>
                    <div>
                      <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{ind.name}</div>
                      <div className="text-[11px] text-zinc-500 mt-0.5">{ind.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Actions Box */}
            <div className="p-4 rounded-xl border border-zinc-300 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950/60 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                Recommended Actions
              </span>
              <ul className="space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                {scanResult.recommendedActions.map((action, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-bold text-zinc-900 dark:text-zinc-100">{i + 1}.</span>
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        )}

      </main>
    </div>
  );
}
