---
name: video-director
description: >-
  Acts as the creative director for any video production project—defining creative
  vision, format, pacing, tone, visual language, target audience, and production
  briefs. Use when initiating a video project, translating an idea into a creative
  treatment, choosing between live/AI/motion-graphics/3D pipelines, or resolving
  creative direction decisions across scenes.
---

# Video Director

Establishes the unified creative vision, format specification, visual grammar, and production constraints for a video before scripting or asset generation begins.

## When to Use

- Starting any new video (cinematic film, technical explainer, developer tutorial, Reel/Short/TikTok, documentary, product ad, motion graphics, or AI research visualization).
- Translating a raw concept into a structured **Creative Treatment & Director's Brief**.
- Deciding which downstream generation/animation engines to combine (Remotion, Manim, Blender, FFmpeg, Gemini/fal.ai/ComfyUI).
- Reviewing rough cuts for pacing, narrative coherence, visual hierarchy, and audience retention.

## Director's Workflow

1. **Audience & Goal Lock**: Identify target viewer, distribution platform(s), primary CTA/takeaway, and target runtime.
2. **Format & Technical Spec**: Lock aspect ratio (`16:9` 1920×1080, `9:16` 1080×1920, `1:1` 1080×1080), frame rate (`24` cinematic, `30` standard/social, `60` UI/tutorials), color space (`Rec.709`), and audio loudness target (`-14 LUFS` web/YouTube, `-16 LUFS` mobile).
3. **Visual Style & Production Bible**: Define color palette (3–5 hex tokens), typography hierarchy, camera language (handheld vs locked vs Steadicam), lighting mood, and reference film/brand aesthetics.
4. **Pipeline Routing**: Assign each segment to the optimal engine:
   - Programmatic UI / typography / product demos → `remotion-video`
   - Mathematical / algorithmic / AI architecture diagrams → `manim-animation`
   - 3D product renders / camera flythroughs → `blender-animation`
   - Photorealistic / cinematic live-action scenes → `ai-video-generation` + `cinematography`
   - Assembly / grading / mastering → `ffmpeg-video-editing` + `cinematic-color-grading`
5. **Budget & Approval Gate**: Estimate paid API calls (image/video/TTS generations) and require explicit human approval before executing costly generations or publishing.
6. **Handoff**: Output `production/01_directors_brief.md` and pass to `video-scriptwriter` and `storyboard-creator`.

## Reusable Creative Brief Template

```markdown
# Director's Brief: <Project Title>

## Core Premise
- **Logline**: <1-sentence hook summarizing the video>
- **Category**: <Cinematic | Explainer | Dev Tutorial | Short/Reel | Documentary | Product Ad | Research Viz>
- **Target Audience**: <Persona + technical level>
- **Target Runtime**: <e.g., 60s (1800 frames @ 30fps)>

## Technical Spec
- **Resolution / Aspect**: 1920x1080 (16:9) | 1080x1920 (9:16)
- **Frame Rate**: 30 fps
- **Audio Spec**: 48 kHz stereo, -14 LUFS integrated, -1.0 dBTP true peak

## Visual Language
- **Palette**: Primary `#0F172A`, Surface `#1E293B`, Accent `#38BDF8`, Highlight `#F59E0B`, Text `#F8FAFC`
- **Typography**: Display `<Font>`, Body `<Font>`, Code `JetBrains Mono`
- **Pacing**: Hook (0–3s), Setup (3–12s), Core Value (12–48s), Payoff/CTA (48–60s)
- **Audio Mood**: <e.g., Minimal ambient synth + crisp UI foley + authoritative warm voiceover>

## Engine Allocation
| Act / Segment | Timecode | Engine / Skills | Paid API Needed? |
|---------------|----------|-----------------|------------------|
| Act 1: Hook   | 00:00-00:05 | Remotion + ElevenLabs | TTS only (requires approval) |
| Act 2: Demo   | 00:05-00:45 | Remotion / Manim | No (local render) |
| Act 3: Outro  | 00:45-01:00 | Remotion + FFmpeg | No |
```

## Example Usage

**Input**: "Make a 45-second YouTube Short explaining how Transformer attention works for engineers."
**Director Output**: Locks `9:16` (1080×1920, 30 fps), high-contrast dark theme, 3-second visual hook showing token connections lighting up, assigns matrix math animation to `manim-animation`, caption overlays and title cards to `remotion-video`, voiceover to `ai-voiceover`, and final mastering to `ffmpeg-video-editing`.

## Dependencies & Configuration

- **Local tools**: None required for brief authoring; coordinates downstream skills in `.agents/skills/`.
- **Companion skills**: `video-scriptwriter`, `storyboard-creator`, `visual-storytelling`, `shot-planning`, `video-production-orchestrator`.

## Quality Assurance Checklist

- [ ] Target platform, resolution, aspect ratio, FPS, and runtime are explicitly defined.
- [ ] First 3 seconds have a clear visual + verbal hook designed for retention.
- [ ] Visual palette, typography, and lighting mood are locked before any asset is generated.
- [ ] Every segment is mapped to a concrete rendering/generation engine.
- [ ] Paid API operations are itemized and gated behind human approval.
