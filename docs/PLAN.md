# Strategic Engineering & Implementation Plan

## Phase 1: PromptWars Build & Tooling Hardening
1. Consolidate build, lint, TypeScript, and Vitest dependencies into `dependencies` for cloud builder resilience.
2. Enable `strict`, `noUncheckedIndexedAccess`, and `verbatimModuleSyntax` in `tsconfig.json` plus `tsconfig.app.json` production exclusion.
3. Configure `.eslintrc.json` with `next/core-web-vitals`, `next/typescript`, and zero-`any` rules.

## Phase 2: Zero-Trust Security Pipeline & LRU Cache
1. Implement `sanitizer.ts`, `piiRedactor.ts`, `promptGuard.ts`, `rateLimiter.ts`, and `validationSchemas.ts`.
2. Implement `responseCache.ts` with DJB2/FNV-1a composite hashing and 100-entry LRU eviction.

## Phase 3: Scam Detection Engines & Gemini Integration
1. Add dedicated `socialEngineeringScanner.ts` covering fake offers, secrecy coercion, and pretexting.
2. Upgrade URL, Email, SMS, QR, File, Phone, and Image scanners to $O(1)$ `Set`/`Map` lookups and context-aware guidance (`individual` vs `organization`).
3. Implement server-side `geminiClient.ts` with `3500ms` timeout and deterministic fallback.

## Phase 4: Modular UI, Accessibility & Telemetry
1. Refactor all pages below 170 lines, remove all browser `alert()`/`confirm()` stubs, and wire real API endpoints.
2. Add `<SkipToContent />`, Comfort Mode (`56px` touch targets), `.sr-only` SVG twins, and `TelemetryBar`.

## Phase 5: 5-Tier Offline Verification & Rubric Artifacts
1. Author deterministic unit, integration, security, accessibility, and E2E tests in `tests/`.
2. Optimize binary assets below 2 MB and generate full PromptWars rubric documentation.
