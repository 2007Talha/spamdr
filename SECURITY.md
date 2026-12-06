# Security Architecture & OWASP Defense Specification

## 1. Zero-Trust Secrets & Environment Hygiene
- **Zero Hardcoded Credentials:** No API keys, tokens, or secrets are stored in client components, state defaults, or source files.
- **Server-Side Isolation:** `GEMINI_API_KEY` and `GOOGLE_SAFE_BROWSING_KEY` are read exclusively on the server (`lib/ai/geminiClient.ts`, `app/api/v1/health/route.ts`).
- **Sanitized Health Check:** `/api/v1/health` exposes only boolean configuration readiness (`geminiConfigured: true/false`), never credential values.
- **`.env.example` & `.gitignore`:** Local `.env` and `.env*.local` files are excluded from version control.

## 2. Five-Layer Defensive Security Pipeline (`lib/security/`)

| Layer | Module | Defense Mechanism | Mitigated Threat |
| :--- | :--- | :--- | :--- |
| **1. Input Sanitization** | `lib/security/sanitizer.ts` | Strips `<script>`, `<iframe>`, `on*=` event handlers, HTML tags, null bytes, and ASCII control characters (`[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]`); caps length at `10,000` chars. | Stored/Reflected XSS, payload bloat (OWASP A03) |
| **2. Pre-LLM PII Redaction** | `lib/security/piiRedactor.ts` | Scrubs emails (`[EMAIL_REDACTED]`), phones (`[PHONE_REDACTED]`), SSNs (`[SSN_REDACTED]`), payment cards (`[CARD_REDACTED]`), and street addresses (`[ADDRESS_REDACTED]`) before external LLM inference. | Sensitive data leakage to third-party APIs (OWASP LLM06) |
| **3. Prompt-Injection Guard** | `lib/security/promptGuard.ts` | Weighted regex detector for instruction overrides (`ignore previous instructions`), prompt probes, DAN/jailbreak attempts, and delimiter injections; isolates untrusted text inside `<untrusted_content>` tags. | Direct/Indirect Prompt Injection (OWASP LLM01) |
| **4. Sliding-Window Rate Limiter** | `lib/security/rateLimiter.ts` | Enforces sliding-window request quotas (`30 req / 60s` per IP) returning HTTP `429` on exhaustion. | Brute-force & API quota exhaustion (OWASP API4) |
| **5. Strict Zod Validation** | `lib/security/validationSchemas.ts` | Validates all incoming API payloads and outgoing Gemini JSON responses (`GeminiScamAnalysisSchema`), returning uniform `{ success, data, error }` envelopes without stack trace leaks. | Schema poisoning & improper error handling (OWASP A05/LLM02) |

## 3. HTTP Security Headers (`next.config.js`)
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(self), microphone=(), geolocation=()`

## 4. Safe Timeouts & Offline Fallback
- External Gemini API calls are guarded by `AbortController` (`3500ms` timeout) and `maxOutputTokens: 700`.
- On timeout, missing API key, HTTP failure, or malformed JSON, `runThreatScan` seamlessly falls back to the 100% offline deterministic engine.
