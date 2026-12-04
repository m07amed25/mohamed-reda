---
name: remotion-video
description: >-
  Builds, previews, and renders programmatic React/TypeScript videos inside the
  workspace Remotion project (`videos/`) using the official installed Remotion
  skills (`remotion-create`, `remotion-studio`, `remotion-render`,
  `remotion-best-practices`, `remotion-captions`, `remotion-multimedia`). Use
  when creating data-driven videos, title cards, UI demos, SaaS ads, captions,
  or multi-scene motion graphics in code.
---

# Remotion Video

Workspace integration skill for programmatic video engineering with Remotion (`v4.0.548`, React 19, TypeScript 5.9) inside `d:\My Projects\mohamed-reda\videos`.

## When to Use

- Creating any code-driven video composition: animated title cards, UI tutorials, SaaS product ads, Reels/Shorts, lower-third overlays, data charts, or synced caption videos.
- Combining external assets (AI video clips, ElevenLabs voiceovers, Manim/Blender renders) into a deterministic, editable timeline in React.
- Previewing compositions live in Remotion Studio and rendering production MP4s or transparent overlays.

## Official Installed Remotion Skills (Mandatory References)

Before authoring or rendering compositions, consult the official Remotion skills installed in `videos/.agents/skills/`:
- `videos/.agents/skills/remotion-create/SKILL.md` — Project & composition creation
- `videos/.agents/skills/remotion-studio/SKILL.md` — Launching & previewing Remotion Studio
- `videos/.agents/skills/remotion-render/SKILL.md` — Rendering MP4, stills, frame sequences, transparent exports
- `videos/.agents/skills/remotion-best-practices/SKILL.md` — Performance, timing, fonts, audio, sequencing
- `videos/.agents/skills/remotion-captions/SKILL.md` — Synced word-level captions
- `videos/.agents/skills/remotion-multimedia/SKILL.md` — Video/audio metadata and embedding

## Workspace Production Workflow

1. **Open Remotion Studio** (from `videos/`):
   ```powershell
   Set-Location "d:\My Projects\mohamed-reda\videos"
   npx remotion studio
   ```
2. **Register Composition in `videos/src/Root.tsx`**: Define explicit `id`, `width` (`1920`), `height` (`1080`), `fps` (`30`), `durationInFrames`, and typed `defaultProps` so Studio users can tweak text/colors live.
3. **Author Frame-Pure Components in `videos/src/`**:
   - Place static assets (audio, images, fonts, clips) in `videos/public/` and load via `staticFile("...")`.
   - Drive all motion with `useCurrentFrame()`, `spring()`, `interpolate()`, and `<Sequence>` / `<TransitionSeries>`.
4. **Lint & Typecheck**:
   ```powershell
   Set-Location "d:\My Projects\mohamed-reda\videos"
   npm run lint
   ```
5. **Render Production MP4**:
   ```powershell
   Set-Location "d:\My Projects\mohamed-reda\videos"
   npx remotion render <CompositionId> out/<video-name>.mp4 --codec=h264 --pixel-format=yuv420p
   ```
6. **Verify Output**: Run `ffprobe` on `videos/out/<video-name>.mp4` to confirm resolution, FPS, duration, and audio track.

## Dependencies & Configuration

- **Workspace project**: `d:\My Projects\mohamed-reda\videos` (`remotion@4.0.548`, `@remotion/cli@4.0.548`, `react@19.3.1`, `typescript@5.9.3`).
- **Node.js**: v26.13.0, npm 11.20.0.

## Quality Assurance Checklist

- [ ] `npm run lint` (ESLint + TypeScript) passes with zero errors in `videos/`.
- [ ] Every composition specifies explicit `id`, `width`, `height`, `fps`, and `durationInFrames`.
- [ ] All external files in `videos/public/` use `staticFile()` rather than brittle relative URLs.
- [ ] Rendered MP4 exists in `videos/out/` and passes `ffprobe` validation.
