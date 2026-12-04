---
name: shot-planning
description: >-
  Builds detailed technical shot lists, camera blocking plans, lens schedules,
  coverage matrices, and render-time budgets from a storyboard. Use when
  converting storyboard panels into executable shot specifications for AI video
  generation, Blender 3D cameras, or hybrid motion-graphics edits.
---

# Shot Planning

Bridges creative storyboarding and technical production by specifying exact camera geometry, lens focal length, duration, coverage, transitions, and asset dependencies for every shot.

## When to Use

- After `storyboard-creator` produces `production/03_storyboard.json`.
- Before generating AI shots (`ai-video-generation`, `image-to-video`) or setting up 3D cameras (`blender-animation`).
- When verifying 180-degree rule, eye-line match, motion direction continuity, and render cost estimates.

## Shot Planning Workflow

1. **Assign Shot IDs**: Number shots deterministically (`S01_SH010`, `S01_SH020` in increments of 10 so insert shots like `S01_SH015` can be added without renumbering).
2. **Define Coverage & Blocking**: Map spatial orientation (screen-left to screen-right travel, 180° axis of action, eye-lines) so cuts never disorient the viewer.
3. **Match Focal Length to Emotion**:
   - `16–24mm`: Scale, architecture, dynamic depth, environments
   - `35–50mm`: Natural human perspective, narrative dialogue, tutorials
   - `85–135mm`: Intimate close-ups, product hero compression, blurred backgrounds
4. **Plan Edit Handles & Transitions**: Add 0.5–1.0s head/tail handles on generated clips when cross-dissolves, speed ramps, or J/L-cuts are planned.
5. **Compute Cost & Time Budget**: Classify every shot as `LOCAL_FREE` (Remotion/Manim/Blender/FFmpeg) vs `PAID_API` (Veo/fal.ai/OpenAI/ElevenLabs) and compute total estimated API units for user approval.
6. **Save Artifact**: Export `production/04_shot_list.csv` and `production/04_shot_list.json`.

## Shot List CSV Template

```csv
shot_id,scene,duration_sec,frames_30fps,shot_size,lens_mm,camera_move,subject_direction,transition_out,engine,cost_tier,asset_deps
S01_SH010,S01,4.0,120,WIDE,24,dolly_in_slow,center,cut,remotion-video,LOCAL_FREE,brand_logo.svg
S01_SH020,S01,5.0,150,MEDIUM,50,track_right,L_to_R,j_cut,ai-video-generation,PAID_API,CHAR_01;ENV_01
S02_SH010,S02,6.0,180,MCU,85,static,center,dissolve,manim-animation,LOCAL_FREE,attention_eq.py
```

## Dependencies & Configuration

- **Upstream**: `production/03_storyboard.json` from `storyboard-creator`.
- **Companion skills**: `cinematography`, `fal-shot-craft`, `scene-continuity`, `blender-animation`.

## Quality Assurance Checklist

- [ ] Every shot has a unique increment-of-10 ID (`S##_SH###`).
- [ ] Consecutive shots vary shot size by at least one step (e.g., Wide → Medium → Close-up) to prevent jump cuts.
- [ ] Screen direction and 180-degree axis are consistent within each scene.
- [ ] Clips feeding cross-dissolves or J/L-cuts include head/tail frame handles.
- [ ] Every `PAID_API` shot is flagged for human cost approval before generation.
