'use client';

import { useState, useRef, useCallback, useMemo, type ChangeEvent } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import ScanInputPanel from '@/components/scan/ScanInputPanel';
import ScanResultReport from '@/components/scan/ScanResultReport';
import { SCAN_TABS } from '@/lib/scanners/scanPresets';
import { SECURITY_CONFIG } from '@/lib/config/constants';
import { runThreatScan } from '@/lib/ai-engine';
import { saveScanResult } from '@/lib/storage';
import type { AIProvider, ApiEnvelope, ScanResult, ScanType, UserContextMode } from '@/types';

async function executeApiScan(
  type: ScanType,
  input: string,
  provider: AIProvider,
  contextMode: UserContextMode
): Promise<ScanResult> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), SECURITY_CONFIG.API_TIMEOUT_MS + 1000);
  try {
    const res = await fetch('/api/v1/scan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({ type, input, provider, contextMode }),
    });
    if (res.ok) {
      const payload = (await res.json()) as ApiEnvelope<ScanResult>;
      if (payload.success && payload.data) return payload.data;
    }
  } catch {
    // Graceful offline deterministic fallback
  } finally {
    clearTimeout(timeoutId);
  }
  return runThreatScan(type, input, 'heuristic', contextMode);
}

export default function ScanCenterPage() {
  const [activeTab, setActiveTab] = useState<ScanType>('url');
  const [inputVal, setInputVal] = useState('');
  const [fileObject, setFileObject] = useState<File | null>(null);
  const [contextMode, setContextMode] = useState<UserContextMode>('individual');
  const [provider, setProvider] = useState<AIProvider>('gemini');
  const [isScanning, setIsScanning] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentTab = useMemo(
    () => SCAN_TABS.find((t) => t.id === activeTab) ?? SCAN_TABS[0]!,
    [activeTab]
  );

  const handlePaste = useCallback(async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setInputVal(text);
        setStatusMessage(null);
      }
    } catch {
      setStatusMessage('Clipboard permission unavailable — please paste manually with Ctrl+V.');
    }
  }, []);

  const handleFillSample = useCallback(
    (safe = false) => {
      setFileObject(null);
      setInputVal(safe ? currentTab.safeSample : currentTab.sample);
      setStatusMessage(null);
    },
    [currentTab]
  );

  const handleFileUpload = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileObject(file);
      setInputVal(file.name);
      setStatusMessage(null);
    }
  }, []);

  const handleAnalyze = useCallback(async () => {
    const targetInput = (fileObject ? fileObject.name : inputVal).trim();
    if (!targetInput) {
      setStatusMessage('Please enter content, load a sample, or upload a file to analyze.');
      return;
    }
    setStatusMessage(null);
    setIsScanning(true);
    const result = await executeApiScan(activeTab, targetInput, provider, contextMode);
    setScanResult(result);
    saveScanResult(result);
    setIsScanning(false);
  }, [activeTab, contextMode, fileObject, inputVal, provider]);

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      <Sidebar />
      <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            AI Scam &amp; Threat Scan Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Assess phishing messages, fraudulent websites, fake offers, suspicious emails, and social-engineering attempts.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Scam Scanner Channels"
          className="flex items-center gap-1.5 overflow-x-auto p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0E1117]"
        >
          {SCAN_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveTab(tab.id);
                  setInputVal('');
                  setFileObject(null);
                  setStatusMessage(null);
                  setScanResult(null);
                }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <ScanInputPanel
          activeTab={activeTab}
          tabConfig={currentTab}
          inputVal={inputVal}
          fileObject={fileObject}
          contextMode={contextMode}
          provider={provider}
          isScanning={isScanning}
          statusMessage={statusMessage}
          fileInputRef={fileInputRef}
          onInputChange={setInputVal}
          onContextChange={setContextMode}
          onProviderChange={setProvider}
          onPaste={handlePaste}
          onFillSample={handleFillSample}
          onFileUpload={handleFileUpload}
          onAnalyze={handleAnalyze}
        />

        {scanResult && <ScanResultReport result={scanResult} />}
      </div>
    </div>
  );
}
