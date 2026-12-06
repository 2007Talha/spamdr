'use client';

import type { ChangeEvent, RefObject } from 'react';
import { Clipboard, Loader2, ShieldCheck } from 'lucide-react';
import FileDropZone from '@/components/scan/FileDropZone';
import type { AIProvider, ScanType, UserContextMode } from '@/types';
import type { ScanTabConfig } from '@/lib/scanners/scanPresets';

interface ScanInputPanelProps {
  activeTab: ScanType;
  tabConfig: ScanTabConfig;
  inputVal: string;
  fileObject: File | null;
  contextMode: UserContextMode;
  provider: AIProvider;
  isScanning: boolean;
  statusMessage: string | null;
  fileInputRef: RefObject<HTMLInputElement | null>;
  onInputChange: (val: string) => void;
  onContextChange: (mode: UserContextMode) => void;
  onProviderChange: (prov: AIProvider) => void;
  onPaste: () => void;
  onFillSample: (safe?: boolean) => void;
  onFileUpload: (e: ChangeEvent<HTMLInputElement>) => void;
  onAnalyze: () => void;
}

export default function ScanInputPanel({
  activeTab,
  tabConfig,
  inputVal,
  fileObject,
  contextMode,
  provider,
  isScanning,
  statusMessage,
  fileInputRef,
  onInputChange,
  onContextChange,
  onProviderChange,
  onPaste,
  onFillSample,
  onFileUpload,
  onAnalyze,
}: ScanInputPanelProps) {
  const isMultiline = activeTab === 'email' || activeTab === 'sms' || activeTab === 'social';
  const showFileDrop = activeTab === 'file' || activeTab === 'qr' || activeTab === 'image';

  return (
    <section
      aria-labelledby="scan-input-heading"
      className="surface-card p-5 sm:p-6 rounded-3xl space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label
          id="scan-input-heading"
          htmlFor="scam-content-input"
          className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
        >
          Input Content — {tabConfig.label}
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onFillSample(false)}
            className="px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 text-xs font-semibold transition-colors"
          >
            Load Scam Sample
          </button>
          <button
            type="button"
            onClick={() => onFillSample(true)}
            className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 text-xs font-semibold transition-colors"
          >
            Load Safe Sample
          </button>
          <button
            type="button"
            onClick={onPaste}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#06070A] text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Clipboard className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Paste</span>
          </button>
        </div>
      </div>

      {showFileDrop && <FileDropZone fileObject={fileObject} fileInputRef={fileInputRef} onFileUpload={onFileUpload} />}

      {isMultiline ? (
        <textarea
          id="scam-content-input"
          rows={5}
          value={inputVal}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder={tabConfig.placeholder}
          className="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#06070A] text-xs text-slate-900 dark:text-slate-100 font-mono leading-relaxed resize-y"
        />
      ) : (
        <input
          id="scam-content-input"
          type="text"
          value={inputVal}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder={tabConfig.placeholder}
          className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#06070A] text-xs text-slate-900 dark:text-slate-100 font-mono"
        />
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div>
          <label htmlFor="context-mode-select" className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">
            Guidance Context
          </label>
          <select
            id="context-mode-select"
            value={contextMode}
            onChange={(e) => onContextChange(e.target.value as UserContextMode)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#06070A] text-slate-900 dark:text-slate-100 font-medium"
          >
            <option value="individual">Individual &amp; Family Protection</option>
            <option value="organization">Organization / Security Team</option>
          </select>
        </div>
        <div>
          <label htmlFor="ai-provider-select" className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">
            Analysis Engine
          </label>
          <select
            id="ai-provider-select"
            value={provider}
            onChange={(e) => onProviderChange(e.target.value as AIProvider)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#06070A] text-slate-900 dark:text-slate-100 font-medium"
          >
            <option value="gemini">Google Gemini AI (with Offline Fallback)</option>
            <option value="heuristic">Offline Deterministic Guard Engine</option>
          </select>
        </div>
      </div>

      {statusMessage && (
        <div role="status" aria-live="polite" className="px-3.5 py-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-medium">
          {statusMessage}
        </div>
      )}

      <button
        type="button"
        onClick={onAnalyze}
        disabled={isScanning}
        className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 disabled:opacity-60"
      >
        {isScanning ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Assessing Scam Risk...</span>
          </>
        ) : (
          <>
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Analyze Threat Level</span>
          </>
        )}
      </button>
    </section>
  );
}
