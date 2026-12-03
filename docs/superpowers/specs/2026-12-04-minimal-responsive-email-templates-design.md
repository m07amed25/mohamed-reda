# Minimal & Responsive Contact Email Templates — Design

**Date:** 2026-12-04  
**Size:** Small change (two self-contained email templates and their unit tests)  
**Scope:** `server/contact-mail.ts`, `tests/contact.test.ts`

## Intent & Why

The current contact emails in `server/contact-mail.ts` (~1,070 lines) use heavy visual chrome—a dark masthead banner, pill badges, three button styles, a duplicated 2×2 metric card strip, green-tinted callout boxes, and zebra-striped fixed-width tables—and include no responsive CSS rules, causing columns to squeeze on mobile screens. Replacing them with an editorial minimal layout makes both emails feel calm, authentic, and professional while staying readable across desktop and mobile email clients.

## Goals, Non-Goals & Anti-Goals

- **Goals:**
  - Redesign both the **owner notification** (`renderOwnerEmail`) and **client receipt** (`renderReceiptEmail`) templates to be as clean, simple, and minimal as possible.
  - Make both templates genuinely responsive across screen sizes using a fluid single-column stacked structure enhanced with `@media (max-width: 600px)` rules.
  - Eliminate repeated fields (remove the 2×2 summary metrics strip) and simplify the codebase significantly.
  - Keep plain-text fallbacks aligned with the minimal copy and complete inquiry details.
- **Non-Goals:**
  - Changing `api/contact.ts`, `server/contact.ts`, validation rules, rate limiting, Nodemailer SMTP configuration, or `createContactDelivery` behavior.
  - Adding new npm dependencies (continue using `react-email`).
- **Anti-Goals:**
  - Dark banners, colored pill badges, shaded cards, zebra-striped tables, multi-column grids that break on narrow screens, or marketing-style step boxes.

## Constraints

- Preserve all exported signatures from `server/contact-mail.ts` (`MailMessage`, `renderOwnerEmail`, `renderReceiptEmail`, `createContactDelivery`, `createGmailDelivery`).
- Maintain strict output escaping (React-escaped user input, `http(s)://` URL validation before creating `href` links, single-line sanitization for subjects and `mailto:` headers).
- Ensure `tests/contact-production.test.ts` continues to transpile and load `server/contact-mail.ts` cleanly, and keep `npm test`, `npm run lint`, and `npm run build` passing.

## Approaches Considered

1. **Editorial Minimal (Single-Column Stacked + Responsive Media Queries) — Chosen**
   - Pure white canvas, crisp system typography, thin `#e4e4e7` hairline rules, one restrained dark-green link accent (`#166534`), inline text action links (`Reply · WhatsApp · Call`), and stacked label/value detail rows inside a fluid `max-width: 560px` container with `@media (max-width: 600px)` padding/type adjustments.
   - *Trade-off:* Removes decorative branding elements (dark masthead, filled buttons, badges) in exchange for timeless clarity and guaranteed mobile readability even in clients that strip `<style>` tags.
   - *Why chosen:* Matches the portfolio's editorial restraint, cuts visual clutter and field duplication, and makes mobile responsiveness structural rather than fragile.
2. **Ultra-Minimal Personal Letter**
   - Unstyled left-aligned plain-letter look with no header rule or structured detail sections.
   - *Trade-off:* Maximum minimalism, but harder to scan when an inquiry includes many optional fields.
3. **Minimal Structured Card (2-Column Desktop → 1-Column Mobile)**
   - White card on a neutral canvas with a `Reply` button and 2-column detail tables that stack below `600px`.
   - *Trade-off:* Relies on `@media` support to avoid squished mobile columns in email clients that strip `<style>` blocks.

## Agreed Design Decisions

- **Palette & Typography:**
  - Surface `#ffffff`, primary ink `#18181b`, secondary `#3f3f46`, muted labels `#71717a`, hairline borders `#e4e4e7`, link accent `#166534`.
  - System sans-serif stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`).
- **Responsive Shell:**
  - `<Head>` includes `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, color-scheme meta tags, and a compact `<style>` block:
    - `@media only screen and (max-width: 600px)` tightens outer container padding (`36px 24px` → `24px 16px`), adjusts heading size (`22px` → `20px`), and stacks the header brand and date cleanly on narrow screens.
    - `@media (prefers-color-scheme: dark)` gently adapts background, ink, borders, and links for dark-mode clients.
  - Fluid container (`width: 100%; max-width: 560px; margin: 0 auto`) with `overflow-wrap: anywhere` on values and URLs.
- **Owner Notification (`renderOwnerEmail`):**
  - Minimal top bar: `Mohamed Reda` + UTC date stamp, followed by a hairline divider.
  - Header block: sender `name`, optional subtitle (`jobTitle at company · location`), and plain inline action links (`Reply` · optional `WhatsApp` · optional `Call`).
  - `Message` section: muted eyebrow label + multiline message body.
  - `Project details` (rendered only when populated) and `Client details` sections: single-column stacked label-above-value rows separated by subtle spacing/hairlines.
  - Footer: hairline divider + single muted reply hint line.
- **Client Receipt (`renderReceiptEmail`):**
  - Same minimal top bar and hairline divider.
  - Greeting (`Thanks for reaching out, {firstName}.`) + concise 2-sentence confirmation stating receipt and expected follow-up via their chosen contact channel (`WhatsApp`, `a phone call`, or `email`) within 1–2 business days (replaces the 3-step "What happens next" box).
  - `Your message`, optional `Project details`, and `Client details` stacked sections.
  - Closing note ("Reply directly to this email if you'd like to add anything."), signature (`Best, / Mohamed Reda / Full-Stack Web Developer`), and a minimal footer with `GitHub · LinkedIn · Instagram` and copyright year.
- **Plain-Text Fallbacks (`renderPlainText`):**
  - Keep concise, cleanly formatted plain text matching the updated copy while retaining every non-empty inquiry value.

## Left to the Builder

- Exact vertical spacing rhythm, font sizes/line-heights within the editorial scale, dark-mode color-token tuning, and updating unit test assertions in `tests/contact.test.ts` to verify the new minimal responsive markup and edge cases.
