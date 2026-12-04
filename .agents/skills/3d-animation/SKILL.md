---
name: 3d-animation
description: >-
  Directs and produces 3D animated scenes, camera flythroughs, product turntables,
  3D data visualizations, and abstract 3D motion backgrounds using headless
  Blender Python scripting (bpy), Manim 3D, or Remotion Three.js. Use when a
  video requires true 3D perspective, physically based lighting, camera orbits,
  or 3D product/architecture visualization.
---

# 3D Animation

Coordinates end-to-end 3D scene creation, camera animation, PBR materials, lighting, and headless rendering for cinematic product ads, scientific/AI visualizations, and 3D motion graphics.

## When to Use

- Product hero turntables, exploded-view hardware demos, or architectural walkthroughs (`blender-animation`).
- 3D mathematical surfaces, neural-network spatial graphs, and vector fields (`manim-animation` `ThreeDScene`).
- Interactive/procedural WebGL 3D backgrounds integrated directly into React video compositions (`remotion-video` + Three.js).

## Engine Selection

| Use Case | Recommended Engine | Output |
|----------|--------------------|--------|
| Photorealistic product renders, PBR shaders, volumetrics, physics | **Blender (`blender -b --python scene.py`)** | PNG sequence / EXR / MP4 |
| 3D math/AI embeddings, camera orbit over equations & axes | **Manim `ThreeDScene`** | MP4 / transparent WebM |
| Real-time stylized 3D UI cards & synced React overlays | **Remotion (`@remotion/three`)** | Direct MP4 |

## Headless 3D Pipeline Workflow

1. **Block Geometry & Scale**: Work in real-world metric units (`1 Blender unit = 1m`) so depth-of-field, lighting falloff, and physics behave realistically.
2. **Animate Camera First**: Use smooth Bézier interpolation on camera position + `Track To` constraint on a target empty for silky orbits, dollies, and crane shots.
3. **Apply PBR Materials & 3-Point Lighting**: Follow `cinematic-lighting` (key/fill/rim + subtle roughness variation; avoid 0.0 mirror perfection).
4. **Render Strategy**:
   - Preview drafts: **EEVEE** at 50% resolution (`960x540`) to validate motion in seconds.
   - Final beauty pass: **Cycles** (denoised) or tuned **EEVEE** at `1920x1080` PNG sequence → assemble to H.264 MP4 via `ffmpeg-video-editing` so a crash never loses completed frames.
5. **Render Command (Windows Headless Blender)**:
   ```powershell
   blender -b -P scripts/render_scene.py -- --output production/renders/3d_shot/frame_####.png --samples 64
   ```

## Dependencies & Configuration

- **Tools**: Blender 5.x (`blender`), `ffmpeg`, Python `videos/.venv` (`manim`), Remotion (`videos/`).
- **Companion skills**: `blender-animation` (installed from `roble3/cc-blender-skill`), `cinematic-lighting`, `manim-animation`, `video-compositing`.

## Quality Assurance Checklist

- [ ] Motion validated via fast draft render before committing to high-sample Cycles render.
- [ ] Camera paths use eased Bézier curves with zero abrupt snapping or gimbal flips.
- [ ] Output rendered as PNG sequence or lossless intermediate before H.264 mastering.
- [ ] Lighting, shadows, and focal length match adjacent live/AI shots in the edit.
