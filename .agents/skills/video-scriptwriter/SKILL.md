---
name: video-scriptwriter
description: >-
  Writes production-ready video scripts with spoken narration, on-screen visual
  cues, timing budgets (words-per-minute to exact seconds), hooks, retention
  beats, and B-roll/motion-graphics callouts. Use when scripting explainers,
  tutorials, documentaries, product ads, Reels/Shorts, or cinematic narratives.
---

# Video Scriptwriter

Transforms a Director's Brief into a timed, two-column audiovisual (AV) script ready for voiceover synthesis, storyboarding, and programmatic scene timing.

## When to Use

- Converting a `01_directors_brief.md` or topic outline into a timed script.
- Rewriting technical documentation or blog posts into engaging spoken narration.
- Tightening pacing for Shorts/Reels/TikTok (15–60s) or structuring long-form tutorials/documentaries (3–20 min).

## Scriptwriting Workflow

1. **Calculate Word Budget**: Use realistic spoken pacing:
   - Energetic Shorts/Ads: **155–175 WPM** (~2.7 words/sec)
   - Technical Explainers / Tutorials: **135–150 WPM** (~2.3 words/sec)
   - Cinematic / Documentary: **110–130 WPM** (~2.0 words/sec, allowing visual breathing room)
2. **Structure Narrative Arc**:
   - **Hook (0–3s)**: Pattern interrupt, visual contrast, or sharp question—zero throat-clearing ("Hey guys, welcome back...").
   - **Promise / Stakes (3–10s)**: Why this matters right now.
   - **Body Beats**: One core idea per 8–15s beat; alternate visual modes every 3–6 seconds to reset attention.
   - **Payoff & CTA (final 5–8s)**: Crisp resolution + single unambiguous next action.
3. **Write for the Ear, Not the Page**:
   - Prefer short active sentences (<18 words), contractions, and concrete imagery.
   - Annotate pronunciation hints, pauses (`[pause 0.4s]`), and vocal emphasis (`*key word*`) for TTS engines.
4. **Synchronize Audio & Visual Columns**: Every spoken line MUST pair with an explicit visual action, B-roll/animation cue, on-screen text, and SFX cue.
5. **Save Artifact**: Write `production/02_script.md` and `production/02_narration_clean.txt` (TTS-ready plain text with no visual directions).

## Two-Column AV Script Template

```markdown
# Script: <Project Title>
- **Target Duration**: 30s | **Target WPM**: 140 (~70 words) | **Tone**: Confident, clear

| Beat | Timecode | Duration | AUDIO (Narration + SFX) | VISUAL (Shot / Graphics / On-Screen Text) |
|------|----------|----------|-------------------------|-------------------------------------------|
| 01 Hook | 00:00-00:04 | 4.0s | **VO**: "Every frame you render can be code." `[SFX: crisp whoosh]` | Dark slate canvas; kinetic title snaps in: **CODE → CINEMA** |
| 02 Problem | 00:04-00:12 | 8.0s | **VO**: "Manual timelines break the moment your data changes." | Split screen: cluttered timeline dissolves into clean TypeScript component |
| 03 Solution | 00:12-00:24 | 12.0s | **VO**: "With Remotion and AI pipelines, one prompt drives script, motion, and render." | Animated pipeline flow diagram lighting up stage by stage |
| 04 CTA | 00:24-00:30 | 6.0s | **VO**: "Build your autonomous video studio today." `[Music swell + resolve]` | Clean logo lockup + URL lower-third |
```

## Dependencies & Configuration

- **Upstream input**: `production/01_directors_brief.md` from `video-director`.
- **Downstream handoff**: `storyboard-creator`, `ai-voiceover`, `subtitle-generation`.

## Quality Assurance Checklist

- [ ] Total word count matches target runtime within ±10% at the chosen WPM.
- [ ] Opening 3 seconds hook the viewer immediately with no filler intro.
- [ ] Every narration beat has a matching visual cue and duration in seconds/frames.
- [ ] Clean TTS narration track (`02_narration_clean.txt`) has no stray stage directions.
- [ ] Technical acronyms and brand names have pronunciation guidance if ambiguous.
