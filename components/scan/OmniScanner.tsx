'use client';

import { useState, useRef, useCallback, useMemo, type ChangeEvent } from 'react';
import { Sparkles } from 'lucide-react';
import ScanInputPanel from '@/components/scan/ScanInputPanel';
import ScanResultReport from '@/components/scan/ScanResultReport';
import { SCAN_TABS } from '@/lib/scanners/scanPresets';
import { detectScanChannel } from '@/lib/scanners/autoDetect';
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

export default function OmniScanner() {
  const [activeTab, setActiveTab] = useState<ScanType>('url');
  const [autoMode, setAutoMode] = useState(true);
  const [inputVal, setInputVal] = useState('');
  const [fileObject, setFileObject] = useState<File | null>(null);
  const [contextMode, setContextMode] = useState<UserContextMode>('individual');
  const [provider, setProvider] = useState<AIProvider>('gemini');
  const [isScanning, setIsScanning] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const effectiveTab: ScanType = useMemo(() => {
    if (!autoMode || !inputVal.trim()) return activeTab;
    return detectScanChannel(inputVal);
  }, [activeTab, autoMode, inputVal]);

  const currentTab = useMemo(
    () => SCAN_TABS.find((t) => t.id === effectiveTab) ?? SCAN_TABS[0]!,
    [effectiveTab]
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
      const targetTab = SCAN_TABS.find((t) => t.id === activeTab) ?? SCAN_TABS[0]!;
      setInputVal(safe ? targetTab.safeSample : targetTab.sample);
      setStatusMessage(null);
    },
    [activeTab]
  );

  const handleFileUpload = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileObject(file);
      setInputVal(file.name);
      setAutoMode(false);
      setActiveTab('file');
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
    const result = await executeApiScan(effectiveTab, targetInput, provider, contextMode);
    setScanResult(result);
    saveScanResult(result);
    setIsScanning(false);
  }, [contextMode, effectiveTab, fileObject, inputVal, provider]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Scam Scanner Channels"
          className="surface-card flex items-center gap-1.5 overflow-x-auto p-1.5 rounded-2xl max-w-full"
        >
          {SCAN_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = effectiveTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setAutoMode(false);
                  setActiveTab(tab.id);
                  setInputVal('');
                  setFileObject(null);
                  setStatusMessage(null);
                  setScanResult(null);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/70'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setAutoMode((prev) => !prev)}
          aria-pressed={autoMode}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold border transition-colors ${
            autoMode
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
              : 'surface-card text-zinc-500'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Auto-Detect: {autoMode ? 'ON' : 'OFF'}</span>
        </button>
      </div>

      <ScanInputPanel
        activeTab={effectiveTab}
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
  );
}
