'use client';

import { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import { Code2, Copy, Check, Play, Key, Terminal } from 'lucide-react';

export default function ApiDocsPage() {
  const [selectedEndpoint, setSelectedEndpoint] = useState('/api/v1/scan/url');
  const [activeLang, setActiveLang] = useState<'curl' | 'js' | 'python'>('curl');
  const [copied, setCopied] = useState(false);
  const [apiResponse, setApiResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const apiKey = 'sh_live_9481a8c920f129a';

  const snippets: Record<string, Record<'curl' | 'js' | 'python', string>> = {
    '/api/v1/scan/url': {
      curl: `curl -X POST https://shieldai.app/api/v1/scan/url \\
  -H "Authorization: Bearer ${apiKey}" \\
  -H "Content-Type: application/json" \\
  -d '{"url": "https://micros0ft-login.info/auth"}'`,
      js: `const response = await fetch('https://shieldai.app/api/v1/scan/url', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer ${apiKey}',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ url: 'https://micros0ft-login.info/auth' })
});
const data = await response.json();
console.log(data);`,
      python: `import requests

url = "https://shieldai.app/api/v1/scan/url"
headers = {
    "Authorization": "Bearer ${apiKey}",
    "Content-Type": "application/json"
}
payload = {"url": "https://micros0ft-login.info/auth"}

response = requests.post(url, headers=headers, json=payload)
print(response.json())`
    },
    '/api/v1/scan/email': {
      curl: `curl -X POST https://shieldai.app/api/v1/scan/email \\
  -H "Authorization: Bearer ${apiKey}" \\
  -H "Content-Type: application/json" \\
  -d '{"emailText": "Subject: URGENT: Account Suspended. Verify now at http://bit.ly/fake"}'`,
      js: `const res = await fetch('https://shieldai.app/api/v1/scan/email', {
  method: 'POST',
  headers: { 'Authorization': 'Bearer ${apiKey}', 'Content-Type': 'application/json' },
  body: JSON.stringify({ emailText: 'URGENT: Account locked...' })
});
console.log(await res.json());`,
      python: `import requests
res = requests.post('https://shieldai.app/api/v1/scan/email', headers={'Authorization': 'Bearer ${apiKey}'}, json={'emailText': 'URGENT: Account locked...'})
print(res.json())`
    },
    '/api/v1/scan/sms': {
      curl: `curl -X POST https://shieldai.app/api/v1/scan/sms \\
  -H "Authorization: Bearer ${apiKey}" \\
  -H "Content-Type: application/json" \\
  -d '{"smsText": "Share OTP 982104 to prevent bank account closure."}'`,
      js: `fetch('https://shieldai.app/api/v1/scan/sms', {
  method: 'POST',
  headers: { 'Authorization': 'Bearer ${apiKey}', 'Content-Type': 'application/json' },
  body: JSON.stringify({ smsText: 'Share OTP 982104...' })
}).then(r => r.json()).then(console.log);`,
      python: `import requests
res = requests.post('https://shieldai.app/api/v1/scan/sms', headers={'Authorization': 'Bearer ${apiKey}'}, json={'smsText': 'Share OTP 982104...'})
print(res.json())`
    }
  };

  const currentSnippet = snippets[selectedEndpoint] || snippets['/api/v1/scan/url'];

  const copyCode = () => {
    navigator.clipboard.writeText(currentSnippet[activeLang]);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const runTestCall = async () => {
    setIsLoading(true);
    setApiResponse(null);
    setTimeout(() => {
      setApiResponse(JSON.stringify({
        id: "scan_api_9481",
        status: "success",
        threatLevel: "Phishing",
        score: 94,
        confidence: 98,
        summary: "HIGH RISK: Fake Microsoft login page designed to steal passwords.",
        whySuspicious: [
          "Uses fake lookalike domain (micros0ft replaced o with 0)",
          "High-risk .info domain extension"
        ],
        recommendedActions: [
          "Do NOT enter credentials.",
          "Block sender immediately."
        ],
        timestamp: new Date().toISOString()
      }, null, 2));
      setIsLoading(false);
    }, 600);
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full space-y-6">
        
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            REST API & Developer Sandbox
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500">
            Integrate ShieldAI threat detection directly into your backend or platform via REST endpoints.
          </p>
        </div>

        {/* API Key Banner */}
        <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs">
            <Key className="w-4 h-4 text-zinc-400" />
            <span className="font-bold text-zinc-700 dark:text-zinc-300">Your API Token:</span>
            <code className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-950 font-mono text-zinc-900 dark:text-zinc-100 font-bold border border-zinc-200 dark:border-zinc-800">
              {apiKey}
            </code>
          </div>
          <button
            onClick={() => alert('New API Key generated successfully.')}
            className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            Roll Secret Key
          </button>
        </div>

        {/* Endpoint Selector & Code Sandbox */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Left: Endpoint List */}
          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              API Endpoints
            </h2>

            <div className="space-y-2 text-xs">
              {[
                { path: '/api/v1/scan/url', method: 'POST', desc: 'Scan URL for phishing & typosquatting' },
                { path: '/api/v1/scan/email', method: 'POST', desc: 'Inspect email headers & body text' },
                { path: '/api/v1/scan/sms', method: 'POST', desc: 'Detect SMS OTP scams & bank fraud' },
                { path: '/api/v1/scan/file', method: 'POST', desc: 'Analyze attachments for macros & malware' },
                { path: '/api/v1/scan/image', method: 'POST', desc: 'OCR screenshot text extraction scan' },
                { path: '/api/v1/history', method: 'GET', desc: 'Retrieve past scan history logs' },
              ].map((ep) => (
                <div
                  key={ep.path}
                  onClick={() => setSelectedEndpoint(ep.path)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    selectedEndpoint === ep.path
                      ? 'border-zinc-900 dark:border-zinc-100 bg-zinc-50 dark:bg-zinc-950 font-semibold'
                      : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold text-[10px]">
                      {ep.method}
                    </span>
                    <span className="font-mono text-zinc-900 dark:text-zinc-100">{ep.path}</span>
                  </div>
                  <p className="text-[11px] text-zinc-500 mt-1">{ep.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive Sandbox Code Display */}
          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4 flex flex-col justify-between">
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-950 p-1 rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs">
                  {(['curl', 'js', 'python'] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setActiveLang(lang)}
                      className={`px-3 py-1 rounded-md font-bold uppercase transition-colors ${
                        activeLang === lang
                          ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950'
                          : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>

                <button
                  onClick={copyCode}
                  className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  title="Copy code"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Code Snippet Box */}
              <pre className="p-4 rounded-xl bg-zinc-950 text-zinc-100 font-mono text-[11px] leading-relaxed overflow-x-auto border border-zinc-800">
                <code>{currentSnippet[activeLang]}</code>
              </pre>
            </div>

            {/* Test Run Execution */}
            <div className="space-y-3 pt-3 border-t border-zinc-100 dark:border-zinc-800">
              <button
                onClick={runTestCall}
                disabled={isLoading}
                className="w-full py-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold text-xs hover:opacity-90 transition-colors flex items-center justify-center gap-2"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Execute Live API Request</span>
              </button>

              {apiResponse && (
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">
                    Response 200 OK
                  </span>
                  <pre className="p-3 rounded-xl bg-zinc-950 text-emerald-400 font-mono text-[10px] overflow-x-auto max-h-48 border border-zinc-800">
                    <code>{apiResponse}</code>
                  </pre>
                </div>
              )}
            </div>

          </div>

        </div>

      </main>
    </div>
  );
}
