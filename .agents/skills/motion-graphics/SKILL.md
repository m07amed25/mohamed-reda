---
name: motion-graphics
description: >-
  Designs and builds broadcast-grade motion graphics—lower thirds, HUD overlays,
  data charts, animated diagrams, UI walkthrough callouts, transitions, and
  title sequences—using Remotion (React/TypeScript), SVG animations, and FFmpeg
  compositing. Use when creating animated visual overlays, SaaS demos, explainer
  graphics, or branded title cards.
---

# Motion Graphics

Produces crisp, vector-sharp, frame-accurate motion graphics built on Disney animation principles (anticipation, ease-in/out, secondary motion, stagger) using Remotion and SVG/Canvas.

## When to Use

- Creating lower thirds, title cards, end cards, chapter markers, or callout badges.
- Animating dashboards, charts, architecture diagrams, or UI highlights for tutorials and product ads.
- Building reusable parameterized motion-graphics templates in `videos/src/`.

## Design & Animation Workflow

1. **Define Motion System Tokens**:
   - **Springs**: Snappy UI (`damping: 18, stiffness: 220, mass: 0.8`), Smooth Editorial (`damping: 200`), Hero Bounce (`damping: 12, stiffness: 160`).
   - **Stagger Rhythm**: Offset child elements by `3–5 frames` (`0.10–0.16s` at 30fps) to create fluid choreography instead of simultaneous pops.
   - **Safe Margins**: Keep graphics at least `96px` from horizontal edges and `64px` from vertical edges on `1920x1080`.
2. **Build Pure Frame-Driven Components**:
   - In Remotion, drive every opacity, transform, clip-path, and SVG `strokeDashoffset` strictly from `useCurrentFrame()` and `useVideoConfig()` (`spring`, `interpolate` with `extrapolateLeft/Right: "clamp"`).
   - Never rely on CSS `@keyframes` or `transition` for exported video timing.
3. **Layer Depth & Polish**:
   - Combine subtle radial glow/grid background + midground hero graphic + crisp foreground typography + optional subtle film grain/vignette.
4. **Preview & Iterate**: Run Remotion Studio (`npx remotion studio`) inside `videos/` to scrub frame-by-frame and verify curves.

## Reusable Remotion Lower-Third Pattern

```tsx
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const LowerThird: React.FC<{ name: string; role: string }> = ({ name, role }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 200 } });
  const slideX = interpolate(enter, [0, 1], [-80, 0]);
  const barScale = spring({ frame: frame - 4, fps, config: { damping: 20, stiffness: 180 } });

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", padding: "0 0 88px 96px" }}>
      <div style={{ display: "flex", alignItems: "stretch", gap: 16, opacity: enter, transform: `translateX(${slideX}px)` }}>
        <div style={{ width: 6, background: "#38BDF8", transform: `scaleY(${barScale})`, transformOrigin: "bottom" }} />
        <div style={{ background: "rgba(15, 23, 42, 0.88)", padding: "14px 26px", borderRadius: 10 }}>
          <div style={{ color: "#F8FAFC", fontSize: 34, fontWeight: 700 }}>{name}</div>
          <div style={{ color: "#94A3B8", fontSize: 22 }}>{role}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
```

## Dependencies & Configuration

- **Workspace project**: `videos/` (Remotion 4.0.548, React 19, TypeScript 5.9).
- **Companion skills**: `remotion-video`, `fal-motion-graphics`, `kinetic-typography`, `logo-animation`, `remotion-best-practices`.

## Quality Assurance Checklist

- [ ] All animations are 100% deterministic from frame number (no `Math.random()` or CSS timers).
- [ ] All text is legible at mobile scale (`>=32px` body, `>=64px` hero titles at 1080p).
- [ ] Motion uses eased springs/curves rather than robotic linear keyframes.
- [ ] Safe zones respected for 16:9 and 9:16 exports.
- [ ] Zero visual overlap, clipping, or layout shift during enter/exit transitions.
