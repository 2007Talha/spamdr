# Accessibility & Inclusivity Manifesto (WCAG 2.2 Level AA)

## 1. Semantic Landmarks & Keyboard Navigation
- **Bypass Block:** `<SkipToContent />` (`components/ui/SkipToContent.tsx`) provides a keyboard-accessible skip link targeting `<main id="main-content">`.
- **Single Top-Level Landmarks:** `<header role="banner">`, `<nav aria-label="...">`, `<main id="main-content">`, `<aside aria-label="Platform Sidebar">`, `<section aria-labelledby="...">`, and `<footer role="contentinfo">`.
- **Visible Focus Outlines:** Global `:focus-visible` `2px solid #10B981` focus ring across all buttons, links, inputs, and selects (`app/globals.css`).
- **Native Interactive Semantics:** Zero clickable `<div>` elements; all interactive controls use native `<button type="button">`, `<Link>`, or `<select>` with associated `<label htmlFor="...">` or `aria-label`.

## 2. Twin Representation Rule (WCAG SC 1.1.1)
Every visual SVG chart or gauge is marked `aria-hidden="true"` and paired with an adjacent `.sr-only` structured text/table twin:
1. **`RiskMeter.tsx`:** Pairs the animated radial SVG gauge with an `aria-live="polite"` `.sr-only` status block (`"Threat Risk Gauge: {score} out of 100, classified as {statusText}."`).
2. **`RiskDriversChart.tsx`:** Pairs the SVG horizontal bar chart with an adjacent `.sr-only` `<table>` listing each risk factor, point weight, and matched evidence.
3. **`ThreatDistributionSvg.tsx`:** Pairs the dashboard SVG bar distribution with an adjacent `.sr-only` `<table>` listing Safe, Phishing, Scam/Spam, and Malware counts.

## 3. Comfort Mode & Visual Contrast
- **Comfort Mode (`components/ui/ComfortModeToggle.tsx`):** One-click toggle (`data-comfort="true"`) scales interactive controls to `min-height: 56px`, expands line height (`1.65`), and boosts body legibility.
- **Tabular Numerals:** Risk scores, confidence values, and telemetry timings use `tabular-nums` to prevent layout jitter.
- **Dual High-Contrast Themes:** Verified light (`#FFFFFF` / `#0F172A` / `#475569`) and dark (`#09090B` / `#FAFAFA` / `#A1A1AA`) palettes with accessible brand contrast (`Spam Dr`).
