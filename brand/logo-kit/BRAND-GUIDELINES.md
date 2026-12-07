# Mohamed Reda — Brand & Logo Guidelines

> **Brand mark:** **Trefoil Helix** — a pure 3-fold rotational modern-tech symbol for Mohamed Reda, Full-Stack Web Developer & Software Architect.

---

## 1. The Logo

- **Concept:** Three identical curved-to-beveled ribbon modules rotating 120° around an open central void — uniting fluid creative craft with engineered structural precision.
- **Approved versions:**
  - **Primary horizontal lockup:** Symbol + `Mohamed Reda` (`source/mohamed-reda-horizontal-*.svg`) — default for website headers, CVs, email signatures, and GitHub README banners.
  - **Stacked lockup:** Symbol centered above `Mohamed Reda` (`source/mohamed-reda-stacked-*.svg`) — for covers, cards, posters, and square social headers.
  - **Symbol only:** Standalone **Trefoil Helix** (`source/mohamed-reda-symbol-*.svg`) — for favicons, app icons, social avatars, footer marks, and motion loaders.
  - **Wordmark only:** Standalone `Mohamed Reda` (`source/mohamed-reda-wordmark-*.svg`) — only when the symbol already appears nearby in the same layout.
- **Which file goes where:**
  - **Web & apps:** Use vector `source/*.svg` wherever possible; use `web-icons/` for favicons, Apple Touch icons, and PWA manifests.
  - **Documents, slides & social:** Use transparent `digital/*.png` (1024–2400 px) and circle-safe `social/*.png` (1024 px).
  - **Print, embroidery & laser etching:** Use `source/*-black.svg` or `source/*-color.svg` converted to CMYK/spot colour in a vector print tool (all paths are outlined fills with zero live `<text>`, zero strokes, and zero filters).

---

## 2. Clear Space

Maintain a clear zone of at least **1 × $u$** around all four sides of the logo, where **$u$ = the ribbon stroke width of one arm** (approx. `10%` of the symbol height, or half the cap height of `M` in horizontal lockups). No text, borders, UI chrome, or page edges should intrude into this zone.

---

## 3. Minimum Size & Optical Cuts

| Version | Minimum Screen Size | Minimum Print Size | File to Use |
|---|---|---|---|
| **Horizontal lockup** | `120 px` wide | `30 mm` wide | `mohamed-reda-horizontal-*.svg` |
| **Stacked lockup** | `72 px` wide | `20 mm` wide | `mohamed-reda-stacked-*.svg` |
| **Symbol (standard)** | `28 px` | `8 mm` | `mohamed-reda-symbol-color.svg` / `-black.svg` |
| **Symbol (micro / favicon)** | `16 px` | `6 mm` | `mohamed-reda-symbol-small.svg` / `web-icons/favicon.*` |
| **Symbol (dark mode / reversed)** | `24 px` | `8 mm` | `mohamed-reda-symbol-white.svg` / `-dark-accent.svg` *(thinned −4.5% to prevent white-on-dark irradiation)* |

---

## 4. Colour System

| Role | Name | HEX | RGB | CMYK (approx.) | Pantone (approx.) | Contrast | Use |
|---|---|---|---|---|---|---|---|
| **Primary** | **Meridian Emerald** | `#0F6E52` | `15, 110, 82` | `88, 18, 62, 12` | `3302 C` / `7727 C` | `6.2 : 1` on `#FFF` | Primary light-mode symbol, app tile, key accents |
| **Dark Ink** | **Obsidian Ink** | `#111312` | `17, 19, 18` | `70, 60, 62, 88` *(rich)* / `0, 0, 0, 95` *(1c)* | `Black 6 C` | `18.7 : 1` on `#FFF` | Primary light-mode wordmark, headings, dark UI surfaces (`#0D1110`) |
| **Dark Accent** | **Signal Mint** | `#5CE1B0` | `92, 225, 176` | `59, 0, 22, 12` | `338 C` | `12.4 : 1` on `#0D1110` | Dark-mode symbol, interactive highlights, dark social avatar |
| **Light Surface** | **Alabaster** | `#F7F7F4` | `247, 247, 244` | `2, 1, 3, 0` | `Warm Gray 1 C` | — | Subtle warm paper cards, stationery, light sections |

*(Verify approximate CMYK and Pantone swatches against physical print guides before offset/spot print runs.)*

**Approved logo / background combinations:**
- **On White / Alabaster:** Meridian Emerald symbol + Obsidian Ink wordmark, OR 1-colour Black.
- **On Obsidian (`#0D1110` / `#111312`):** Signal Mint symbol + White wordmark, OR 1-colour Reversed White (`-white.svg` thinned cut).
- **On Meridian Emerald (`#0F6E52`):** 1-colour Reversed White (`-white.svg` thinned cut).
- **On photography / busy textures:** Place the White or Obsidian mark over a calm dark/light region, or use the contained `app-icon` / `social` tile.

---

## 5. Typography & Licensing Notes

- **Lockup wordmark:** Custom optically kerned `Mohamed Reda` (`Mohamed` SemiBold 650 + `Reda` Regular 400), delivered as **100% outlined vector paths** (zero font dependency in SVG/PNG).
- **Font provenance & commercial licensing:** Outlines in this delivery set were constructed from local `Bahnschrift` variable font paths. Before formal commercial trademark filing or third-party distribution requiring an explicit open-source font licence, re-outline the wordmark in an **SIL Open Font License (OFL)** family such as **Inter** (already configured in your site CSS) or **Plus Jakarta Sans**. The **Trefoil Helix** symbol itself is 100% original custom vector geometry with zero third-party font dependency.
- **Brand UI & editorial typography system:**
  - **Primary UI / headings / body:** `Inter` (`400`, `500`, `600`, `700`) — fallback: `system-ui, -apple-system, sans-serif`.
  - **Editorial display accents (optional):** `Playfair Display` (as used on your portfolio).
  - **Technical / code callouts:** `JetBrains Mono` or `ui-monospace`.

---

## 6. Usage Don'ts

- Don't stretch, squash, or skew the symbol or lockups.
- Don't rotate the Trefoil Helix off its locked upright axis (except purposeful, smooth 120°/360° animated loading rotations).
- Don't recolour outside the approved palette or apply drop shadows, outer glows, bevels, or multi-stop gradients to the master mark.
- Don't alter the spacing or relative scale between the symbol and wordmark.
- Don't place the standard light-mode `#0F6E52` symbol directly on near-black backgrounds (use `#5CE1B0` dark-accent or thinned `#FFFFFF` reversed instead).
- Don't use the standard symbol at 16 px — always use the dedicated open-channel `small` / `favicon` cut.

---

## 7. Handover & QA Summary

- **Automated SVG audit (`svg_audit.py`):** All master symbol variants (`color`, `dark-accent`, `black`, `white`, `small`) scored **100/100** (27 anchor points, zero live text, zero rasters, zero filters, zero near-miss angles, contrast verified on `#FFFFFF` and `#0D1110`).
- **Optical engineering applied:**
  - Exact 36-step arc-sampled centering (`L27.5 R27.5`, subtle `-1.5u` vertical optical lift).
  - Reversed white & dark-accent cuts thinned by **−4.5%** (`w = 24.5 → 23.4`, `gap = 14.5 → 15.6`) to prevent optical irradiation bloom on dark surfaces.
  - Small-size 16–24 px cut opened by **+23% wider channels** (`gap = 14.5 → 17.8`, `h_in = 19 → 21.5`) so 16×16 px favicons stay clean.
- **Open items before public launch:**
  - Run a formal trademark database search and reverse-image search in your target jurisdictions before filing for trademark protection.
  - If producing physical CMYK/Pantone print collateral, verify `#0F6E52` against a physical Pantone Coated swatch book.
- **Master kit location:** `brand/logo-kit/`
