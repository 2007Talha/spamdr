# Code Quality & Modularity Standards

## 1. Architectural Separation of Concerns
- **Config Layer (`lib/config/constants.ts`):** Centralizes all timeouts, cache limits, rate limits, threat thresholds, storage keys, and prompt-guard regex rules (zero magic literals).
- **Security Layer (`lib/security/`):** Single-responsibility modules for XSS sanitization, pre-LLM PII redaction, prompt-injection defense, sliding-window rate limiting, and Zod validation.
- **Domain & AI Layer (`lib/scanners/`, `lib/ai/`, `lib/ai-engine.ts`):** Pure deterministic scam detectors, context-aware guidance builder, and server-side Gemini 2.5 Flash bridge with offline fallback.
- **API Layer (`lib/api/scanRouteHelper.ts`, `app/api/v1/`):** Shared Zod-validated route handler returning uniform `{ success, data, error }` envelopes.
- **UI Layer (`components/`, `app/`):** Modular React 19 components and App Router pages with zero business-logic duplication.

## 2. Strict TypeScript & Linting Enforcement
- `tsconfig.json` enforces `"strict": true`, `"noUncheckedIndexedAccess": true`, and `"verbatimModuleSyntax": true`.
- `tsconfig.app.json` excludes test suites (`tests`, `**/*.test.ts`, `**/*.test.tsx`) from production compilation checks.
- `.eslintrc.json` extends `["next/core-web-vitals", "next/typescript"]` with `@typescript-eslint/no-explicit-any: "error"`, `@typescript-eslint/no-unused-vars: "error"`, and `no-console: "error"`.
- Zero `any` annotations, zero `alert()`/`confirm()` stubs, zero dead tabs, and JSDoc (`@param`, `@returns`) on exported library functions.
