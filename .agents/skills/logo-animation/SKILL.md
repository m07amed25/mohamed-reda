---
name: logo-animation
description: >-
  Creates polished animated logo intros, stingers, bumpers, and end-card brand
  lockups (2–6 seconds) using vector SVG path animation in Remotion, 3D metallic
  extrusion in Blender, or transparent overlays for FFmpeg compositing. Use when
  building branded intros, outros, watermarks, or channel stingers.
---

# Logo Animation

Transforms static SVG/PNG brand marks and wordmarks into crisp 2–6 second animated intros, stingers, and end-card lockups suitable for reuse across every video.

## When to Use

- Building a reusable brand intro/outro bumper (`3–5 seconds`).
- Animating a product or personal portfolio logo reveal with tagline and audio stinger.
- Exporting a transparent-background logo animation (`WebM VP9` / `ProRes 4444`) to stamp onto any final edit.

## Animation Blueprint (3.5-Second Standard Lockup)

| Phase | Time (30fps) | Visual Action | Audio Sync |
|-------|--------------|---------------|------------|
| **1. Reveal** | `0.0–1.0s` (f0–30) | Icon stroke draw-on or geometric assembly from center | Subtle riser / soft whoosh |
| **2. Lockup** | `1.0–1.8s` (f30–54) | Icon settles left/top; wordmark reveals from mask + specular sheen sweep | Clean harmonic chime / impact hit |
| **3. Tagline** | `1.8–2.6s` (f54–78) | Tagline fades/slides underneath with gentle letter-spacing settle | Warm resonant tail |
| **4. Hold / Resolve** | `2.6–3.5s` (f78–105) | Micro breathing motion or clean fade/wipe out | Tail decays to silence |

## Reusable Export Commands

```powershell
# Standard opaque 1080p MP4 stinger (from videos/)
npx remotion render LogoReveal out/logo_intro.mp4

# Transparent overlay for compositing over live video (ProRes 4444 with alpha)
npx remotion render LogoReveal out/logo_overlay.mov --codec=prores --prores-profile=4444 --image-format=png --pixel-format=yuva444p10le
```

## Dependencies & Configuration

- **Tools**: Remotion (`videos/`), Blender (`blender-animation` for 3D extruded marks), `ffmpeg`, `audio-design` / `sound-effects`.
- **Companion skills**: `motion-graphics`, `kinetic-typography`, `remotion-render`.

## Quality Assurance Checklist

- [ ] Brand mark preserves exact official geometry, proportions, and brand hex colors.
- [ ] Duration stays tight (2–5 seconds max; never slows down video hook).
- [ ] Both opaque dark/light variants and transparent overlay variant are supported.
- [ ] Audio stinger peaks align exactly on the visual lockup frame.
