---
name: 2d-animation
description: >-
  Creates procedural and illustrated 2D animations—vector character rigs, SVG
  morphing, explainer diagrams, Canvas/Lottie sequences, and frame-by-frame
  stylized animation—using Remotion SVG/Canvas, Manim, and Python Pillow/OpenCV.
  Use when building 2D explainer scenes, icon animations, or stylized 2D stories.
---

# 2D Animation

Guides production of crisp, resolution-independent 2D animations for explainers, educational videos, UI stories, and stylized narratives.

## When to Use

- Animating vector illustrations, icons, flowcharts, mascots, or character silhouettes.
- Creating SVG stroke draw-on animations, path morphs, or procedural 2D particle/wave effects.
- Building 2D cartoon/cel-shaded scenes when 3D or photorealistic video is unnecessary.

## Production Workflow

1. **Select 2D Engine**:
   - **SVG / React UI / Vector Motion** → Remotion (`videos/`) with inline SVG + `interpolate`/`spring` + `@remotion/paths`.
   - **Technical / Mathematical 2D Diagrams** → `manim-animation` (smooth geometric morphing, LaTeX, graphs).
   - **Procedural Generative Pixel/Canvas Frames** → Python (`Pillow` / `OpenCV` / `NumPy`) piped directly to FFmpeg.
2. **Apply Core 2D Principles**:
   - **Squash & Stretch**: Subtle `scaleX/scaleY` inverse coupling (`scaleX = 1/scaleY`) on impacts.
   - **Follow-Through & Overlapping Action**: Secondary shapes trail primary shapes by 2–4 frames.
   - **Clean Silhouettes**: Maintain high contrast between foreground animated subjects and simplified low-frequency backgrounds.
3. **SVG Draw-On Pattern (Remotion)**:
   ```tsx
   // Animate an SVG stroke of known pathLength using frame interpolation
   const progress = interpolate(frame, [0, 45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
   <path d="M 20 80 Q 150 10 280 80" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress} stroke="#38BDF8" strokeWidth={6} fill="none" />
   ```
4. **Render & Composite**: Export clean H.264 MP4 or transparent ProRes 4444 / WebM (`remotion-render`) for layering over live/AI plates.

## Dependencies & Configuration

- **Tools**: Remotion (`videos/`), Python `videos/.venv` (`pillow`, `opencv-python`, `numpy`, `manim`), `ffmpeg`.
- **Companion skills**: `motion-graphics`, `manim-animation`, `remotion-video`, `logo-animation`.

## Quality Assurance Checklist

- [ ] Vector assets render crisp at 1080p/4K with zero pixelation or jagged edges.
- [ ] Frame timing uses smooth easing and staggered secondary motion.
- [ ] Transparent overlays export with clean premultiplied/straight alpha (no halo fringes).
- [ ] Color contrast meets >= 4.5:1 for foreground subjects and labels.
