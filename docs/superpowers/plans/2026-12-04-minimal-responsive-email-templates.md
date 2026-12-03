# Minimal & Responsive Contact Email Templates Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the owner notification and client receipt email templates in `server/contact-mail.ts` into a calm, editorial minimal layout that is structurally responsive across mobile and desktop email clients.

**Architecture:** Replace the dark masthead, 2×2 metric cards, green-tinted callout boxes, and two-column zebra-striped tables in `server/contact-mail.ts` with a pure-white single-column `react-email` shell (`max-width: 560px`), stacked label-above-value detail rows, responsive `@media only screen and (max-width: 600px)` and `@media (prefers-color-scheme: dark)` CSS in `<Head>`, and concise plain-text fallbacks. Keep all exported signatures, SMTP delivery, and `api/contact.ts` / `server/contact.ts` unchanged.

**Tech Stack:** TypeScript, `react-email`, `nodemailer`, Node native test runner (`node --test`).

**Spec:** [docs/superpowers/specs/2026-12-04-minimal-responsive-email-templates-design.md](../specs/2026-12-04-minimal-responsive-email-templates-design.md)

## Global Constraints

- Touch only `server/contact-mail.ts` and `tests/contact.test.ts` (never stage unrelated workspace files).
- Preserve all public exports from `server/contact-mail.ts`: `MailMessage`, `renderOwnerEmail`, `renderReceiptEmail`, `createContactDelivery`, `createGmailDelivery`.
- Palette: surface `#ffffff`, primary ink `#18181b`, secondary `#3f3f46`, muted labels `#71717a`, hairline rules `#e4e4e7`, link accent `#166534`.
- Typography: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`.
- Responsive shell: fluid `width: 100%; max-width: 560px`, `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, `@media only screen and (max-width: 600px)` mobile padding/type/header-stacking rules, `@media (prefers-color-scheme: dark)` graceful dark-mode rules, and `overflow-wrap: anywhere` on values/links.
- Zero decorative chrome: no `#131313` dark masthead, no pill badges, no 2×2 summary metrics strip (`ESTIMATED BUDGET`, `TARGET TIMELINE`), no green-tinted callout cards (`What happens next`), no filled pill buttons, and no zebra-striped two-column tables.
- Strict output safety: React-escape all user input, render `href` links only for valid `http(s)://` URLs (or sanitized `mailto:` / `tel:` / `https://wa.me/`), and sanitize subjects/headers to single lines.
- No new npm dependencies; `npm test`, `npm run lint`, and `npm run build` must all pass (including `tests/contact-production.test.ts`).

## Review Focus

1. **Long unbreakable URLs or strings overflowing mobile viewports:** Long `companyWebsite`, `profileUrl`, or message strings must carry `overflow-wrap: anywhere` and `word-break: break-word` so narrow screens never scroll horizontally (pinned in Task 1).
2. **Unsafe URL schemes in detail rows:** Passing `javascript:` or `mailto:` in `companyWebsite` or `profileUrl` directly to `renderOwnerEmail` / `renderReceiptEmail` must render plain text, never a clickable `<a href>` (pinned in Task 1).
3. **Header/subject injection and multiline message escaping:** Newlines in `name`/`projectType`/`email` must be collapsed in subjects and `mailto:` links, while multiline messages preserve `<br/>` breaks and HTML-escape tags like `<script>` (pinned in Task 1).
4. **Optional fields completely omitted without orphan headings:** A minimal inquiry (`name`, `email`, `message` only) must omit the subtitle, `WhatsApp`/`Call` action links, `Project details` section, and all blank rows in both HTML and plain text (pinned in Task 1 & Task 2).
5. **Channel phrasing and fallback greeting in client receipt:** `preferredContact` of `"WhatsApp"`, `"Phone call"`, and `""`/`"Email"` must produce `"via WhatsApp"`, `"via a phone call"`, and `"via email"`, and a whitespace-only name must fall back cleanly to `"there"` without breaking plain-text parity (pinned in Task 2).

---

### Task 1: Minimal Responsive Shell & Owner Notification Template

**Files:**
- Modify: `server/contact-mail.ts`
- Test: `tests/contact.test.ts`

**Interfaces:**
- Consumes: `Inquiry` from `./contact.ts`, `react-email` primitives (`Body`, `Container`, `Head`, `Heading`, `Hr`, `Html`, `Link`, `Preview`, `Section`, `Text`, `render`)
- Produces:
  - `export async function renderOwnerEmail(inquiry: Inquiry, sentAt?: Date): Promise<{ subject: string; html: string; text: string }>`
  - Internal shared layout helpers in `server/contact-mail.ts`:
    - `renderEmailShell(preview: string, dateLabel: string, content: ReactNode, footer: ReactNode)`
    - `renderSectionHeading(title: string)`
    - `renderMessageBlock(message: string, title: string)`
    - `renderDetailsList(title: string, rows: DetailRow[])`

- [ ] **Step 1: Add failing tests for the minimal responsive shell and owner notification in `tests/contact.test.ts`**

Import `renderOwnerEmail` from `../server/contact-mail.ts` and add a focused test verifying the minimal & responsive HTML contract plus Review Focus cases 1–4:

```ts
test("renderOwnerEmail renders a minimal, responsive, single-column template without heavy chrome", async () => {
  const result = await renderOwnerEmail(
    {
      ...inquiry,
      phoneCountry: "US",
      projectType: "Website\nor web app",
      message: "Line one\nLine two with <script>alert(1)</script>",
      companyWebsite: "javascript:alert(1)",
      profileUrl: "https://example.com/" + "a".repeat(80),
    },
    new Date("2026-12-04T00:00:00Z"),
  );

  // Single-line subject sanitization
  assert.equal(result.subject, "New inquiry from Sam Example · Website or web app");

  // Responsive viewport, media queries, and fluid container
  assert.match(result.html, /<meta[^>]+name="viewport"[^>]+width=device-width/);
  assert.match(result.html, /@media only screen and \(max-width:\s*600px\)/);
  assert.match(result.html, /@media \(prefers-color-scheme:\s*dark\)/);
  assert.match(result.html, /max-width:\s*560px/);
  assert.match(result.html, /overflow-wrap:\s*anywhere/);
  assert.match(result.html, /word-break:\s*break-word/);

  // Minimal editorial chrome (no dark masthead, no summary strip)
  assert.doesNotMatch(result.html, /#131313/i);
  assert.doesNotMatch(result.html, /ESTIMATED BUDGET|TARGET TIMELINE|PREFERRED CONTACT/);
  assert.match(result.html, /Mohamed Reda/);
  assert.match(result.html, /Dec 4, 2026/);

  // Inline actions, escaped multiline message, safe URL handling
  assert.match(result.html, /mailto:sam@example\.com\?subject=/);
  assert.match(result.html, /https:\/\/wa\.me\/12025550104/);
  assert.match(result.html, /tel:\+12025550104/);
  assert.match(result.html, /Line one<br\s*\/?>Line two with &lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(result.html, /href="javascript:/i);
  assert.match(result.html, /href="https:\/\/example\.com\/a{80}"/);
});
```

- [ ] **Step 2: Run `node --test tests/contact.test.ts` to verify the new test fails**

Run: `node --test tests/contact.test.ts`
Expected: FAIL on missing `viewport` meta tag, missing `@media` queries, `#131313` still present, and `ESTIMATED BUDGET` still present.

- [ ] **Step 3: Implement the minimal responsive shell, stacked detail helpers, and `renderOwnerEmail` in `server/contact-mail.ts`**

Replace the palette/layout helpers and `renderOwnerEmail` in `server/contact-mail.ts` with:
- Palette tokens from Global Constraints (`surface: '#ffffff'`, `ink: '#18181b'`, `inkSecondary: '#3f3f46'`, `inkMuted: '#71717a'`, `border: '#e4e4e7'`, `accent: '#166534'`).
- `EMAIL_STYLES` CSS string injected via `<style>` inside `<Head>`:
  - Mobile rules (`@media only screen and (max-width: 600px)`): `.email-container { padding: 24px 16px !important; }`, `.email-title { font-size: 20px !important; }`, `.email-header-row` stacks brand and date cleanly (`display: block !important; text-align: left !important;`).
  - Dark-mode rules (`@media (prefers-color-scheme: dark)`): `.email-body` background `#0f0f10` and text `#f4f4f5`, `.email-muted` `#a1a1aa`, `.email-secondary` `#d4d4d8`, `.email-rule` `#27272a`, `.email-link` `#86efac`.
- `renderEmailShell(preview, dateLabel, content, footer)`:
  - `<Html lang="en">` → `<Head>` with `viewport`, `color-scheme`, `supported-color-schemes`, and `<style>` → `<Preview>` → `<Body className="email-body">` (`margin: 0`, `backgroundColor: COLORS.surface`, `color: COLORS.ink`, `fontFamily: FONT_SANS`) → `<Container className="email-container">` (`width: '100%'`, `maxWidth: '560px'`, `margin: '0 auto'`, `padding: '36px 24px'`) containing a minimal top bar (`Mohamed Reda` + `dateLabel`), `<Hr className="email-rule" />`, `content`, `<Hr className="email-rule" />`, and `footer`.
- `renderSectionHeading(title)`: small uppercase muted label (`11px`, `fontWeight: '600'`, `letterSpacing: '0.08em'`, `color: COLORS.inkMuted`, `className: 'email-muted'`).
- `renderMessageBlock(message, title)`: section heading + clean multiline paragraph (`15px`, `lineHeight: '1.65'`, `overflowWrap: 'anywhere'`, `wordBreak: 'break-word'`), no shaded card or colored left border.
- `renderDetailsList(title, rows)`: returns `null` when `rows.length === 0`; otherwise renders section heading followed by single-column stacked items (muted label `12px` above value `14px` with `overflowWrap: 'anywhere'` and `wordBreak: 'break-word'`, hairline-separated, clickable `<Link className="email-link">` only when `row.href` is set).
- `renderOwnerActions(inquiry)`: single quiet text line with inline `<Link className="email-link">` items separated by ` · ` (`Reply`, plus `WhatsApp` when `formatWhatsAppHref(inquiry.phone)` exists and `Call` when `formatTelHref(inquiry.phone)` exists).
- `renderOwnerEmail(inquiry, sentAt = new Date())`: composes `renderEmailShell` with `Heading` (`className: 'email-title'`, `22px`, `600`) for `inquiry.name`, optional subtitle (`jobTitle at company · location`), `renderOwnerActions(inquiry)`, `renderMessageBlock(inquiry.message, 'Message')`, `renderDetailsList('Project details', projectRows)`, `renderDetailsList('Client details', clientRows)`, and a single muted footer line (`Portfolio contact form · Reply directly to respond to ${inquiry.name} (${inquiry.email}).`).
- Remove unused old components/helpers (`SummaryMetric`, `getSummaryMetrics`, `renderSummaryStrip`, `renderMasthead`, `renderMessageCard`, `renderDetailsTable`, `Button`, `Column`, `Row` if no longer needed).

- [ ] **Step 4: Run `node --test tests/contact.test.ts` to verify Task 1 tests pass**

Run: `node --test tests/contact.test.ts`
Expected: Owner email tests PASS (existing receipt test may still check the old `"What happens next"` text until Task 2 updates it — verify the new owner test passes cleanly).

---

### Task 2: Minimal Client Receipt Template, Plain-Text Alignment & Full Verification

**Files:**
- Modify: `server/contact-mail.ts`
- Modify: `tests/contact.test.ts`

**Interfaces:**
- Consumes: `renderEmailShell`, `renderMessageBlock`, `renderDetailsList`, `getClientDetailRows`, `getProjectDetailRows`, `getFirstName`, `SOCIAL_LINKS` from Task 1 in `server/contact-mail.ts`
- Produces:
  - `export async function renderReceiptEmail(inquiry: Inquiry, sentAt?: Date): Promise<{ subject: string; html: string; text: string }>`
  - Aligned `renderPlainText(inquiry: Inquiry, isCopy: boolean): string`

- [ ] **Step 1: Update receipt assertions and add failing channel/fallback tests in `tests/contact.test.ts`**

1. In the existing `"delivers the inquiry to the owner and sends the visitor a signed copy"` test, replace `assert.match(mail[1].html, /What happens next/i)` with `assert.doesNotMatch(mail[1].html, /What happens next/i)` and assert `mail[1].html` does not contain `#131313` and still includes `via WhatsApp` and `https://github.com/m07amed25`.
2. In `"accepts an inquiry without the optional contact fields"`, ensure it asserts `assert.doesNotMatch(message.html, /Project details/i)` instead of `ESTIMATED BUDGET|PROJECT DETAILS`.
3. Import `renderReceiptEmail` and add a focused test covering Review Focus case 5:

```ts
test("renderReceiptEmail adapts follow-up phrasing, handles blank first name, and stays minimal", async () => {
  const phoneCallReceipt = await renderReceiptEmail(
    { ...inquiry, name: "   ", preferredContact: "Phone call" },
    new Date("2026-12-04T00:00:00Z"),
  );

  assert.equal(phoneCallReceipt.subject, "Thanks for reaching out, there — Mohamed Reda");
  assert.match(phoneCallReceipt.html, /Thanks for reaching out, there\./);
  assert.match(phoneCallReceipt.html, /via a phone call/);
  assert.match(phoneCallReceipt.html, /1–2 business days/);
  assert.doesNotMatch(phoneCallReceipt.html, /What happens next|#131313/i);
  assert.match(phoneCallReceipt.html, /<meta[^>]+name="viewport"/);
  assert.match(phoneCallReceipt.html, /© 2026 Mohamed Reda/);
  assert.match(phoneCallReceipt.html, /https:\/\/github\.com\/m07amed25/);
  assert.match(phoneCallReceipt.text, /Hi there,/);
  assert.match(phoneCallReceipt.text, /via a phone call/);
});
```

- [ ] **Step 2: Run `node --test tests/contact.test.ts` to verify the new receipt assertions fail**

Run: `node --test tests/contact.test.ts`
Expected: FAIL because `renderReceiptEmail` still renders the `"What happens next"` card / `#131313` masthead and `renderPlainText` does not mention `via a phone call`.

- [ ] **Step 3: Implement minimal `renderReceiptEmail` and align `renderPlainText` in `server/contact-mail.ts`**

- Add small helper `formatFollowUpChannel(preferredContact: string)` returning `'WhatsApp'`, `'a phone call'`, or `'email'`.
- Rewrite `renderReceiptEmail(inquiry, sentAt = new Date())` using `renderEmailShell`:
  - `Heading` (`className: 'email-title'`, `22px`, `600`): `Thanks for reaching out, ${firstName}.`
  - Concise confirmation paragraph (`15px`, `lineHeight: '1.6'`, `className: 'email-secondary'`): `I’ve received your inquiry and will follow up via ${followUpChannel} within 1–2 business days. Here is a copy of what you sent for your records.`
  - `renderMessageBlock(inquiry.message, 'Your message')`
  - `renderDetailsList('Project details', projectRows)`
  - `renderDetailsList('Client details', clientRows)`
  - Closing paragraph (`14px`, `className: 'email-secondary'`): `Reply directly to this email if you’d like to add anything.`
  - Clean signature (`Best,` / `Mohamed Reda` / `Full-Stack Web Developer`).
  - Minimal footer: plain inline `SOCIAL_LINKS` separated by ` · ` (`className: 'email-link'`), followed by `© ${sentAt.getUTCFullYear()} Mohamed Reda`.
  - Remove `renderNextStepsCard`.
- Update `renderPlainText(inquiry, isCopy)` so the receipt plain-text closing also reflects `via ${followUpChannel} within 1–2 business days` while keeping all non-empty inquiry fields, `Phone country`, `Budget`, and the `Best,\nMohamed Reda` signature intact.

- [ ] **Step 4: Run full verification suite**

Run:
- `npm test` (verifies `tests/contact.test.ts`, `tests/contact-production.test.ts`, `tests/contact-scroll.test.ts`, `tests/philosophy.test.ts`)
- `npm run lint`
- `npm run build`

Expected: All tests PASS with 0 failures, `eslint` exits 0 with 0 errors, and `tsc -b && vite build` succeeds cleanly.

- [ ] **Step 5: Commit only the email template redesign and its docs**

```bash
git add docs/superpowers/specs/2026-12-04-minimal-responsive-email-templates-design.md docs/superpowers/plans/2026-12-04-minimal-responsive-email-templates.md server/contact-mail.ts tests/contact.test.ts
git commit -m "refactor(email): redesign contact templates to minimal responsive editorial layout"
```
