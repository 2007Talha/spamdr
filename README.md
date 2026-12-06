# Spam Dr — AI-Powered Digital Scam & Phishing Assessment

> *"Build an AI-powered solution that can identify and assess digital scams such as phishing messages, fraudulent websites, fake offers, suspicious emails, and social-engineering attempts. The solution should explain why content appears risky and help users make safer decisions through clear, actionable guidance."*

**Spam Dr** (by UGZ Devs) combines server-side **Google Gemini 2.5 Flash** reasoning with a **100% offline deterministic cybersecurity engine** to assess suspicious content across 8 channels, explain **why content appears risky**, and deliver **clear, actionable guidance** tailored to both individuals/families and organization security teams.

---

## 1. Core Problem Statement Alignment

- **Phishing Messages (`lib/scanners/smsScanner.ts`):** Detects OTP/PIN theft requests, fake bank lockouts, and courier smishing traps.
- **Fraudulent Websites (`lib/scanners/urlScanner.ts`, `qrScanner.ts`):** Identifies brand typosquatting, raw IP hosts, high-risk TLDs, and missing TLS encryption.
- **Fake Offers (`lib/scanners/socialEngineeringScanner.ts`):** Exposes lottery/giveaway bait, crypto doubling lures, and unrealistic reward claims.
- **Suspicious Emails (`lib/scanners/emailScanner.ts`, `fileScanner.ts`):** Audits SPF/DKIM failure markers, sender domain spoofing, urgency pressure, and macro/executable attachments (`.docm`, `.pdf.exe`).
- **Social-Engineering Attempts (`lib/scanners/socialEngineeringScanner.ts`, `phoneScanner.ts`):** Flags secrecy coercion, gift-card demands, remote-access pretexts, and scam caller patterns.
- **Plain-English Risk Explanations & Actionable Decisions (`lib/scanners/guidanceBuilder.ts`, `components/scan/ScanResultReport.tsx`):** Every scan provides a 0–100 Risk Gauge, weighted risk drivers chart, bulleted "why this appears risky" breakdown, and step-by-step safety guidance.

---

## 2. Architecture & Defense-in-Depth Flow

```text
User Input (Scan Center / REST API)
  ├─► 1. XSS & Control-Char Sanitizer (lib/security/sanitizer.ts)
  ├─► 2. Prompt-Injection Guard & Delimiter Isolation (lib/security/promptGuard.ts)
  ├─► 3. Pre-LLM PII Redaction [EMAIL/PHONE/SSN/CARD] (lib/security/piiRedactor.ts)
  ├─► 4. Hash-Keyed LRU Response Cache (<5ms replay) (lib/cache/responseCache.ts)
  ├─► 5. Deterministic O(1) Scam Engines (lib/scanners/*)
  └─► 6. Server-Side Gemini 2.5 Flash (3.5s AbortController + Zod Validation + Offline Fallback)
```

---

## 3. Quick Start & Verification

```bash
# 1. Install dependencies
npm install

# 2. Optional: configure server-side Gemini API key in .env.local
# GEMINI_API_KEY="your_actual_key"

# 3. Run PromptWars verification checks
npm run typecheck
npm run lint
npm test
npm run build
```

Visit `http://localhost:3000/scan` to analyze suspicious URLs, emails, SMS messages, fake offers, QR payloads, files, phone numbers, or screenshot text.

---

## 4. PromptWars Evaluation Artifacts

- [PROBLEM_ALIGNMENT.md](file:///c:/Users/Talha/A&S/spamchecker/PROBLEM_ALIGNMENT.md) — Requirements Traceability Matrix (`REQ-01`–`REQ-10`)
- [SECURITY.md](file:///c:/Users/Talha/A&S/spamchecker/SECURITY.md) — Zero-Trust secrets, OWASP defenses, and 5-layer security pipeline
- [EFFICIENCY.md](file:///c:/Users/Talha/A&S/spamchecker/EFFICIENCY.md) — Hash-keyed LRU caching, $O(1)$ lookups, and bundle minimization
- [TESTING.md](file:///c:/Users/Talha/A&S/spamchecker/TESTING.md) — 5-tier offline test suite and verified results
- [ACCESSIBILITY.md](file:///c:/Users/Talha/A&S/spamchecker/ACCESSIBILITY.md) — WCAG 2.2 AA compliance, Comfort Mode, and SVG Twin Representations
- [CODE_QUALITY.md](file:///c:/Users/Talha/A&S/spamchecker/CODE_QUALITY.md) & [docs/CODE_QUALITY_REPORT.md](file:///c:/Users/Talha/A&S/spamchecker/docs/CODE_QUALITY_REPORT.md) — Modularity & line-limit compliance
- [docs/DECISIONS.md](file:///c:/Users/Talha/A&S/spamchecker/docs/DECISIONS.md) & [docs/PLAN.md](file:///c:/Users/Talha/A&S/spamchecker/docs/PLAN.md) — ADRs and engineering roadmap
