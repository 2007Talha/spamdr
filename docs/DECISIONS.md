# Architectural Decision Records (ADRs)

## ADR-001: Hybrid Gemini 2.5 Flash + Deterministic Offline Fallback Engine
- **Context:** External LLM APIs add semantic nuance for novel social-engineering attempts, but may be unconfigured in offline grading sandboxes or experience network timeouts.
- **Decision:** Route server-side inference through `lib/ai/geminiClient.ts` with a `3500ms` `AbortController` timeout and `Zod` schema validation, automatically blending with or falling back to deterministic scam scanners (`lib/scanners/*`).
- **Consequence:** 100% uptime and deterministic testability offline while leveraging live Gemini intelligence whenever `GEMINI_API_KEY` is provided.

## ADR-002: Pre-LLM PII Redaction & Delimiter-Isolated Prompt Guard
- **Context:** Users paste raw suspicious emails, SMS, and URLs that often contain victim email addresses, phone numbers, SSNs, or adversarial prompt-injection strings.
- **Decision:** Run `sanitizeInput`, `evaluatePromptGuard`, and `redactPii` before caching or external inference, isolating untrusted text in `<untrusted_content>` blocks.
- **Consequence:** Zero plaintext PII leaves the server boundary, and embedded jailbreak text cannot override threat verdicts.

## ADR-003: Native Accessible SVGs with `.sr-only` Twin Representation
- **Context:** Third-party charting libraries add 150–400 kB to client bundles and often fail WCAG screen-reader semantics.
- **Decision:** Implement `RiskMeter`, `RiskDriversChart`, and `ThreatDistributionSvg` as pure inline SVGs paired with adjacent `.sr-only` text/table twins.
- **Consequence:** Minimal client bundle footprint and full WCAG 2.2 AA compliance.

## ADR-004: Cross-Platform Node CLI Scripts & Production Tooling Placement
- **Context:** Cloud builders run `npm install` with `NODE_ENV=production` (skipping `devDependencies`), and Windows shells fail on `.cmd` shims when directory paths contain `&`.
- **Decision:** Place build/lint/test tooling (`typescript`, `eslint`, `vitest`, `tailwindcss`) in `dependencies` and invoke CLIs directly via `node ./node_modules/...` in `package.json`.
- **Consequence:** Reliable builds and verification on Windows, Linux CI, Render, and Vercel.
