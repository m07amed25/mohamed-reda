---
name: kinetic-typography
description: >-
  Choreographs high-impact kinetic typography—word-by-word reveals, rhythmic
  beat-synced headlines, dynamic lyric/quote animations, split-line masks, and
  bold social-media caption hooks—in Remotion and FFmpeg. Use when text itself
  is the visual hero in ads, intros, Reels/Shorts, explainers, or title cards.
---

# Kinetic Typography

Turns spoken hooks, quotes, and technical punchlines into expressive, rhythmically timed typographic motion graphics that command attention even on mute.

## When to Use

- High-energy opening hooks (0–5s) for Reels, TikToks, Shorts, and product launches.
- Animated title cards, chapter dividers, and pull-quote highlights in explainers/documentaries.
- Syncing word reveals precisely to voiceover timestamps (`whisper-transcription`).

## Typography Choreography Rules

1. **Hierarchy & Contrast**: Pair one high-character display weight (`700–900`, tight tracking `-0.03em`) with one clean body/mono accent (`400–500`). Never exceed 2 font families per video.
2. **Word Chunking**: Display **2–5 words per beat** for hero kinetic sequences so the eye absorbs each phrase instantaneously without scanning lines.
3. **Mask Reveals Over Plain Fades**: Prefer vertical overflow-mask slide-ups (`overflow: hidden` container + `translateY(110% → 0%)`) and word-by-word spring emphasis over generic linear opacity fades.
4. **Beat Synchronization**: Align word entrance frames to Whisper word-level timestamps (`Math.round(word.start * fps)`) or musical downbeats.
5. **Accent Highlighting**: Differentiate 1–2 power words per sentence via accent color, subtle scale pop (`1.0 → 1.06`), or highlight pill background.

## Reusable Masked Headline Reveal (Remotion)

```tsx
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const MaskedWord: React.FC<{ text: string; delay: number; accent?: boolean }> = ({ text, delay, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame: frame - delay, fps, config: { damping: 16, stiffness: 210 } });
  const y = interpolate(progress, [0, 1], [110, 0]);
  return (
    <span style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom", marginRight: 18 }}>
      <span style={{ display: "inline-block", transform: `translateY(${y}%)`, color: accent ? "#38BDF8" : "#F8FAFC" }}>
        {text}
      </span>
    </span>
  );
};
```

## Dependencies & Configuration

- **Tools**: Remotion (`videos/`), optional Whisper word timestamps (`whisper-transcription`).
- **Companion skills**: `motion-graphics`, `remotion-captions`, `subtitle-generation`, `remotion-video`.

## Quality Assurance Checklist

- [ ] Every word stays on screen long enough to read comfortably (minimum `0.25s` per short word, `1.2s+` for full phrases).
- [ ] Text contrast ratio is >= 7:1 against dark or blurred backdrops.
- [ ] Line height (`1.05–1.2` for display) and word spacing prevent overlapping descenders.
- [ ] Margins keep text safely clear of 9:16 Shorts/Reels UI overlays and 16:9 edges.
