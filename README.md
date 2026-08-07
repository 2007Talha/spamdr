# Spam Dr - Free AI-Powered Spam & Phishing Protection by UGZ Devs

Spam Dr is a modern, 100% free cybersecurity platform designed to analyze URLs, Emails, SMS, QR Codes, Attachments, Phone Numbers, and Images for phishing, scam, spam, and malware threats.

Built by **UGZ Devs** with a high-contrast monochrome design system (Black & White dark mode + crisp light mode), plain-English threat breakdowns, multi-provider AI model support (OpenAI, Gemini, Claude), and production security audit compliance.

---

## 🌟 Key Capabilities & Feature Overview

### 1. 🛡️ 7 Specialist Security Scanners
- 🌐 **URL & Domain Scanner**: Analyzes domain age, typosquatting (`micros0ft-login.com`), HTTPS lock, TLD risk, and redirect chains.
- 📧 **Email Scanner**: Header verification (SPF/DKIM/DMARC), sender domain spoofing, urgency/scare tactics NLP analysis.
- 💬 **SMS Scanner**: OTP scams, bank account lockout traps, KYC fraud, and package delivery scam links.
- 📷 **QR Code Scanner**: Decodes camera stream or uploaded QR images and evaluates target link safety before opening.
- 📁 **Attachment Scanner**: Inspects PDF, DOCX, and ZIP archives for hidden executable scripts and macro threats.
- 📞 **Phone Number Scanner**: Geographic region lookup, carrier verification, and community scam call database lookup.
- 🖼️ **Image OCR Scanner**: Text extraction from screenshots with automatic link and phone threat analysis.

### 2. ⚡ AI Engine & Multi-Provider Support
- **OpenAI GPT-4o**: Nuanced NLP reasoning for context-heavy email header & text phishing analysis.
- **Google Gemini Pro**: High-speed multimodal image & URL parsing.
- **Anthropic Claude 3.5 Sonnet**: In-depth code & attachment analysis.
- **Local Cyber-LLM**: Offline zero-latency security heuristic engine.

### 3. 📊 Risk Meter Gauge & Plain-English Explanations
- Animated SVG Circular Gauge (0–100 scale).
- Simple English summaries ("Why this is dangerous", "What you should do right now", "Is it safe?").
- Indicator breakdown tables and actionable security checklists.

### 4. 📜 Scan History & Export Hub
- Store and search past scan logs.
- One-click **Export CSV** and **PDF Report Exporter**.
- Detail modal drawer for deep inspection.

### 5. 🔌 Developer REST API & Sandbox
- Interactive cURL, JavaScript, and Python code snippets.
- REST Endpoints:
  - `POST /api/v1/scan/url`
  - `POST /api/v1/scan/email`
  - `POST /api/v1/scan/sms`
  - `POST /api/v1/scan/file`
  - `POST /api/v1/scan/image`
  - `GET /api/v1/history`

### 6. 🧩 Chrome & Edge Browser Extension
- Manifest V3 browser extension packaged under `/public/extension`.
- Right-click context menus: "Analyze Link with Spam Dr", "Analyze Selected Text with Spam Dr".

---

## 🔒 Security Audits Compliance (`vibe-coding-security-prompts.pdf`)

1. **Secret Safety (Gitleaks)**: Zero hardcoded API keys or secret strings in source code. Environment variables template provided in `.env.example`.
2. **Data Privacy (Bearer)**: Sanitized logging (`[REDACTED]`), no PII stored in localStorage or sent to external analytics.
3. **Pre-Deploy Security**: HTTP security headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Content-Security-Policy`), generic sanitized error responses without stack trace leaks.
4. **Input Safety**: Sanitization against XSS and SQL injection across all input forms and REST endpoints.

---

## 🚀 Quick Start & Installation

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build production bundle
npm run build

# 4. Run production server
npm start
```

Visit `http://localhost:3000` to access Spam Dr.

---

## 📁 Repository Structure

```
spamchecker/
├── app/
│   ├── page.tsx               # High-contrast Landing Page
│   ├── dashboard/page.tsx     # Security Operations Dashboard
│   ├── scan/page.tsx          # 7-Tab Scan Center
│   ├── history/page.tsx       # Scan Logs & CSV Exporter
│   ├── threat-intel/page.tsx  # Threat Intel Feeds & Blacklist Lookup
│   ├── api-docs/page.tsx      # Developer API Sandbox
│   ├── settings/page.tsx      # AI Provider Switcher & Preferences
│   ├── admin/page.tsx         # Admin Console & Domain Blacklist Manager
│   └── extension/page.tsx     # Browser Extension Hub
├── components/
│   ├── layout/                # Header, Sidebar, Footer
│   └── ui/                    # RiskMeter, ThreatBadge, ThemeToggle, CyberBackground
├── lib/
│   ├── ai-engine.ts           # Universal Threat Scan Reasoner
│   ├── storage.ts             # LocalStorage & Security Stats
│   └── scanners/              # URL, Email, SMS, File, Phone, QR, Image Heuristics
├── public/
│   └── extension/             # Chrome Manifest V3 Extension Files
├── .env.example               # Environment Variables Template
├── next.config.js             # Security Headers & Config
└── tailwind.config.js         # Black & White Dark/Light Theme System
```
