# Problem Statement Alignment & Requirements Traceability Matrix

> **Prompt Statement:** *"Build an AI-powered solution that can identify and assess digital scams such as phishing messages, fraudulent websites, fake offers, suspicious emails, and social-engineering attempts. The solution should explain why content appears risky and help users make safer decisions through clear, actionable guidance."*

## 1. Requirements Traceability Matrix (RTM)

| Req ID | Exact Requirement / Capability | Target Personas | Priority | Implementation Files | API / Service Layer | Test Coverage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **REQ-01** | Identify and assess **phishing messages** (SMS, OTP traps, courier smishing) | Everyday Individuals, Mobile Users | P0 | `lib/scanners/smsScanner.ts`, `components/scan/ScanInputPanel.tsx` | `POST /api/v1/scan/sms`, `POST /api/v1/scan` | `tests/tier1-scanners.test.ts` |
| **REQ-02** | Identify and assess **fraudulent websites** (typosquatting, raw IP hosts, high-risk TLDs, missing HTTPS) | Shoppers, Employees, Security Teams | P0 | `lib/scanners/urlScanner.ts`, `lib/scanners/qrScanner.ts` | `POST /api/v1/scan/url`, `POST /api/v1/threat-intel` | `tests/tier1-scanners.test.ts` |
| **REQ-03** | Identify and assess **fake offers** (prize giveaways, lottery lures, crypto doubling) | Consumers, Older Adults, Families | P0 | `lib/scanners/socialEngineeringScanner.ts`, `lib/scanners/threatDictionaries.ts` | `POST /api/v1/scan/social`, `POST /api/v1/scan` | `tests/tier1-scanners.test.ts`, `tests/tier5-e2e-flows.test.tsx` |
| **REQ-04** | Identify and assess **suspicious emails** (SPF/DKIM failures, sender domain spoofing, urgency) | Individuals, Corporate Staff, SOC | P0 | `lib/scanners/emailScanner.ts`, `lib/scanners/fileScanner.ts` | `POST /api/v1/scan/email`, `POST /api/v1/scan/file` | `tests/tier1-scanners.test.ts` |
| **REQ-05** | Identify and assess **social-engineering attempts** (secrecy coercion, authority pretexting, gift-card demands) | Individuals, Security Coordinators | P0 | `lib/scanners/socialEngineeringScanner.ts`, `lib/scanners/phoneScanner.ts` | `POST /api/v1/scan/social`, `lib/ai/geminiClient.ts` | `tests/tier1-scanners.test.ts`, `tests/tier2-engine-cache.test.ts` |
| **REQ-06** | **Explain why content appears risky** (plain-English breakdown & weighted risk drivers) | All Users | P0 | `components/scan/ScanResultReport.tsx`, `components/ui/RiskDriversChart.tsx` | `lib/ai-engine.ts` (`whySuspicious`, `riskDrivers`) | `tests/tier4-accessibility.test.tsx` |
| **REQ-07** | **Clear, actionable guidance** tailored to **Individual & Family** vs **Organization / Security Team** | Individuals & Org Coordinators | P0 | `lib/scanners/guidanceBuilder.ts`, `components/scan/ScanResultReport.tsx` | `buildSafeDecisionSummary`, `buildActionableGuidance` | `tests/tier1-scanners.test.ts`, `tests/tier5-e2e-flows.test.tsx` |
| **REQ-08** | **AI-powered assessment** with **100% offline deterministic fallback** | All Users & CI Evaluators | P0 | `lib/ai/geminiClient.ts`, `lib/ai-engine.ts` | `analyzeWithGemini` + `runThreatScan` | `tests/tier2-engine-cache.test.ts` |
| **REQ-09** | **Zero-Trust defensive pipeline** (XSS, PII redaction, prompt-injection defense, Zod schemas, rate limit) | Security Reviewers | P0 | `lib/security/sanitizer.ts`, `piiRedactor.ts`, `promptGuard.ts`, `rateLimiter.ts`, `validationSchemas.ts` | `lib/api/scanRouteHelper.ts` | `tests/tier3-security.test.ts` |
| **REQ-10** | **WCAG 2.2 AA accessibility** (SkipToContent, Comfort Mode, SVG Twin Representation) | Assistive Tech Users | P1 | `components/ui/SkipToContent.tsx`, `ComfortModeToggle.tsx`, `RiskMeter.tsx`, `RiskDriversChart.tsx` | `app/globals.css`, `app/layout.tsx` | `tests/tier4-accessibility.test.tsx` |

## 2. Contextual Decision Support

- **Individual & Family Mode:** Provides direct protective actions (never share OTP/PINs, verify via official app or card number, block sender, report to cybercrime portal).
- **Organization / Security Team Mode:** Provides SOC escalation guidance (quarantine artifact at gateway, alert colleagues, audit MFA/identity logs, preserve headers and IOCs).
