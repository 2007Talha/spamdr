'use client';

import { useState } from 'react';
import { Copy, Check, Play } from 'lucide-react';
import Sidebar from '@/components/layout/Sidebar';

const ENDPOINTS = [
  { path: '/api/v1/scan', method: 'POST', desc: 'Unified Zod-validated scam & phishing assessment', body: '{"type":"url","input":"https://micros0ft-login.info/auth"}' },
  { path: '/api/v1/scan/url', method: 'POST', desc: 'Scan URL for phishing & typosquatting', body: '{"url":"https://micros0ft-login.info/auth"}' },
  { path: '/api/v1/scan/email', method: 'POST', desc: 'Inspect email headers & body text', body: '{"emailText":"Subject: URGENT: Account Suspended. Verify at http://bit.ly/fake"}' },
  { path: '/api/v1/scan/sms', method: 'POST', desc: 'Detect SMS OTP scams & bank fraud', body: '{"smsText":"Share OTP 982104 to prevent bank account closure."}' },
  { path: '/api/v1/scan/social', method: 'POST', desc: 'Detect fake offers & social-engineering coercion', body: '{"text":"Congratulations! You won $5000. Keep this confidential."}' },
  { path: '/api/v1/health', method: 'GET', desc: 'Check live AI provider & cache telemetry', body: '' },
];

export default function ApiDocsPage() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeLang, setActiveLang] = useState<'curl' | 'js' | 'python'>('curl');
  const [copied, setCopied] = useState(false);
  const [apiResponse, setApiResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const ep = ENDPOINTS[selectedIdx] ?? ENDPOINTS[0]!;
  const snippet =
    activeLang === 'curl'
      ? ep.method === 'GET'
        ? `curl http://localhost:3000${ep.path}`
        : `curl -X POST http://localhost:3000${ep.path} \\\n  -H "Content-Type: application/json" \\\n  -d '${ep.body}'`
      : activeLang === 'js'
        ? `const res = await fetch('${ep.path}', {\n  method: '${ep.method}',\n  headers: { 'Content-Type': 'application/json' },\n${ep.body ? `  body: JSON.stringify(${ep.body}),\n` : ''}});\nconst data = await res.json();`
        : `import requests\nres = requests.${ep.method.toLowerCase()}('http://localhost:3000${ep.path}'${ep.body ? `, json=${ep.body}` : ''})\nprint(res.json())`;

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const runLiveRequest = async () => {
    setIsLoading(true);
    setApiResponse(null);
    try {
      const res = await fetch(ep.path, {
        method: ep.method,
        headers: ep.body ? { 'Content-Type': 'application/json' } : undefined,
        body: ep.body || undefined,
      });
      const json: unknown = await res.json();
      setApiResponse(JSON.stringify(json, null, 2));
    } catch {
      setApiResponse(JSON.stringify({ success: false, error: 'Request failed' }, null, 2));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      <Sidebar />
      <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            REST API &amp; Live Sandbox
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500">
            Execute live requests against Zod-validated, rate-limited endpoints.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">Endpoints</h2>
            {ENDPOINTS.map((item, idx) => (
              <button
                key={item.path}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`w-full text-left p-3 rounded-xl border transition-all text-xs ${
                  selectedIdx === idx
                    ? 'border-zinc-900 dark:border-zinc-100 bg-zinc-50 dark:bg-zinc-950 font-semibold'
                    : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-400'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 rounded bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold text-[10px]">
                    {item.method}
                  </span>
                  <span className="font-mono text-zinc-900 dark:text-zinc-100">{item.path}</span>
                </div>
                <p className="text-[11px] text-zinc-500 mt-1">{item.desc}</p>
              </button>
            ))}
          </div>

          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-950 p-1 rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs">
                  {(['curl', 'js', 'python'] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setActiveLang(lang)}
                      className={`px-3 py-1 rounded-md font-bold uppercase ${
                        activeLang === lang
                          ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950'
                          : 'text-zinc-500'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={copyCode}
                  aria-label="Copy API snippet"
                  className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
                </button>
              </div>
              <pre className="p-4 rounded-xl bg-zinc-950 text-zinc-100 font-mono text-[11px] overflow-x-auto border border-zinc-800">
                <code>{snippet}</code>
              </pre>
            </div>

            <div className="space-y-3 pt-3 border-t border-zinc-100 dark:border-zinc-800">
              <button
                type="button"
                onClick={runLiveRequest}
                disabled={isLoading}
                className="w-full py-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold text-xs flex items-center justify-center gap-2"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isLoading ? 'Executing...' : 'Execute Live API Request'}</span>
              </button>
              {apiResponse && (
                <pre className="p-3 rounded-xl bg-zinc-950 text-emerald-400 font-mono text-[10px] overflow-x-auto max-h-52 border border-zinc-800">
                  <code>{apiResponse}</code>
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
