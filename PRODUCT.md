# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two equal primary audiences:

1. **Prospective freelance clients and product founders** evaluating Mohamed Reda to scope and commission web applications, redesigns, feature integrations, or AI/automation workflows, who need enough technical confidence and proof of craft to submit a project inquiry or reach out directly.
2. **Engineering and hiring teams (recruiters, tech leads, hiring managers)** reviewing Mohamed Reda for frontend or full-stack engineering roles, who need fast access to production experience, architectural judgment, live shipped code, and an ATS-ready downloadable CV.

## Product Purpose

Personal portfolio and professional hub for **Mohamed Reda** (Mohamed Reda Ali), a full-stack web developer and Computer Science graduate from Mansoura University. The site demonstrates real engineering judgment and shipped work, converts prospective freelance clients into qualified project inquiries, and enables hiring teams to review qualifications and download an ATS-ready CV.

Success means both audiences quickly verify real capability through live projects and structured credentials, then complete their primary action: submitting a scoped project inquiry (or emailing directly) for freelance work, or downloading the CV / contacting Mohamed Reda for engineering roles.

## Positioning

Combines **solid software architecture**, **intuitive user interfaces and interactions**, and **practical AI & process automation** — grounded in real, inspectable shipped work rather than generic developer templates.

Proof is anchored by three concrete pillars:

- **Code Catch (`codecatch.dev`)** — AI-powered GitHub pull-request code review and security platform that runs background reviews and posts severity-ranked findings and fixes directly inside GitHub workflows.
- **Rawad / رواد (`rawad-mu.vercel.app`)** — Arabic-language online exam and live proctoring platform built with disability accessibility embedded directly in the workflow (including per-question sign-language videos).
- **Omnexa (Frontend Developer Paid Internship, Jul 2026 – Oct 2026)** — Production experience architecting scalable admin dashboards, client/server state separation, RBAC, headless data tables with exports, and Arabic/English RTL/LTR interfaces.

## Operating Context

- Encountered across web browsers on desktop and mobile via `https://mohamed-reda-eg.vercel.app/`, linked from GitHub, LinkedIn, Instagram, email signatures, and the downloadable PDF CV.
- Evaluated alongside live project demos (`codecatch.dev`, `rawad-mu.vercel.app`), public GitHub repositories (`github.com/m07amed25`), and the ATS-ready PDF CV (`public/Mohamed-Reda-Ali-CV.pdf`).
- Project inquiries are submitted through an integrated `/api/contact` serverless endpoint (Vercel Node function + local Vite middleware) backed by Gmail delivery (`GMAIL_USER` / `GMAIL_APP_PASSWORD`) that sends the inquiry to Mohamed Reda with visitor `Reply-To` and emails a confirmation copy to the sender.

## Capabilities and Constraints

### Confirmed capabilities

- Single-page portfolio organized around Hero (availability status + direct social/contact links), About (bio, education, experience, focus areas), Tech Skills (filterable across Frontend, Backend, CI/CD & DevOps, AI & Agents), Selected Work (live + source links for Code Catch and Rawad), Philosophy (three engineering principles linked to real work), interactive on-page CV with ATS PDF download, and Contact project inquiry form.
- Contact inquiry form captures name, email, optional international phone number, job title, company, company website, preferred contact channel (Email, Phone call, WhatsApp), project type, budget + currency, team size, and project details, backed by automated validation and unit tests (`npm test`).
- Publicly deployed on Vercel (`vercel.json` configures Vite + `api/contact.ts` with `maxDuration: 60`); static-only deployment without the serverless function will not serve `/api/contact`.

### Technical & editorial constraints

- Keep `GMAIL_APP_PASSWORD` strictly server-side (never expose via `VITE_` prefixes or commit to Git).
- Maintain clean separation between the portfolio web app and auxiliary workspace folders (`videos/` is gitignored and separate from the deployed web app).
- Never fabricate client testimonials, case-study metrics, pricing tables, benchmarks, or unshipped project claims.

### Open decisions & factual items to verify

- **Bilingual / Arabic portfolio support:** Undecided — the portfolio is currently English-only (while project work demonstrates Arabic/RTL expertise).
- **Omnexa internship copy freshness:** `src/data/cv.ts` still phrases the `Jul 2026 – Oct 2026` Omnexa internship as *"currently gaining production experience"* — verify whether to update to past tense.
- **Canonical LinkedIn URL:** `src/components/hero/contact.ts` links to `https://www.linkedin.com/in/mhmd-reda-ali/`, while `src/data/cv.ts` links to `https://www.linkedin.com/in/mohamed-reda-ali` — confirm which slug is canonical.
- **Wordmark commercial licensing:** Per `brand/logo-kit/BRAND-GUIDELINES.md`, current lockup wordmark outlines were derived from `Bahnschrift`; if formal trademark registration is ever pursued, re-outline the wordmark in an SIL OFL typeface (the Trefoil Helix symbol itself is original vector geometry).

## Brand Commitments

- **Name:** **Mohamed Reda** (full legal/CV name: **Mohamed Reda Ali**).
- **Binding brand identity:** The **Trefoil Helix** brand mark and rules documented in `brand/logo-kit/BRAND-GUIDELINES.md` (with source vectors in `brand/logo-kit/source/` and web icons in `brand/logo-kit/web-icons/` and `public/`) are binding commitments for future work.
- **Brand personality & voice:** Strong, trustworthy, creative, professional. Direct, grounded, matter-of-fact engineering copy that explains what software actually does and respects the reader's time; avoid hype, inflated claims, or cliché developer tropes (`</>`, `>_`, generic circuit/cube graphics).
- **Identity integrity rules (per brand guidelines):** Preserve the Trefoil Helix upright axis (except purposeful 120°/360° loading motion), maintain `1u` clear space, use optical cuts for small/favicon and dark-surface reversed contexts, and do not distort, add outer glows/drop shadows, or recolor outside the documented brand system.

## Evidence on Hand

- **Live shipped products & repositories:**
  - Code Catch: `https://codecatch.dev/` · `https://github.com/m07amed25/DevReview-AI` · preview image `public/p5.png`
  - Rawad (رواد): `https://rawad-mu.vercel.app` · `https://github.com/m07amed25/rawad` · preview image `public/p6.png`
- **Credentials & resume:** `public/Mohamed-Reda-Ali-CV.pdf`, structured data in `src/data/cv.ts`, and categorized skill inventory in `src/data/skills.ts`.
- **Brand & social assets:** `brand/logo-kit/BRAND-GUIDELINES.md`, `brand/logo-kit/source/*.svg`, `brand/logo-kit/web-icons/`, `public/favicon.*`, `public/og.png`.
- **Verified contact & social channels:** `mailto:m07hamedreda25@gmail.com`, `+201068145227`, GitHub (`github.com/m07amed25`), LinkedIn (canonical slug TBD), Instagram (`instagram.com/m07amedr/`).
- **Explicit absences (do not fabricate):** No client testimonials, third-party press quotes, client logo walls, quantified ROI/performance case-study metrics, or fixed service pricing packages exist in the repository.

## Product Principles

1. **Prove capability through real, inspectable work.** Anchor every claim in live demos, public source code, and concrete engineering details rather than generic buzzwords.
2. **Serve freelance buyers and hiring teams with equal clarity.** Make both primary paths — scoping a project inquiry and evaluating engineering credentials/CV — obvious, direct, and low-friction.
3. **Put workflows and users before decoration.** Start from what visitors are trying to accomplish and where friction happens; keep software handling repeatable mechanics while people stay in control.
4. **Build accessibility and technical rigor into the foundation.** Treat semantic structure, keyboard/focus usability, reduced-motion respect, and clean architectural boundaries as core craft, not afterthoughts.
5. **Stay honest about scope and evidence.** Keep brand presentation consistent with the Trefoil Helix guidelines and never pad missing social proof with invented quotes, metrics, or claims.

## Accessibility & Inclusion

- Portfolio sections already apply semantic landmarks, `aria-labelledby` headings, visible keyboard focus indicators, accessible form validation (`aria-invalid`, `aria-describedby`, `role="alert"`), and `motion-safe` transitions; future work should preserve and build on these standards.
- Accessibility is a demonstrated domain strength (Rawad's sign-language exam support and Omnexa's Arabic/English RTL/LTR work). No formal external WCAG certification target has been specified yet (undecided).
