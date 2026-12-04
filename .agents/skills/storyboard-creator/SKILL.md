---
name: storyboard-creator
description: >-
  Converts video scripts into structured frame-by-frame visual storyboards with
  panel descriptions, framing, camera movement, composition notes, timing, and
  reference image generation prompts. Use when visualizing scenes before asset
  generation, animation, or video rendering.
---

# Storyboard Creator

Translates an AV script into an unambiguous visual blueprint—panel by panel—so AI generators, Remotion compositions, Manim scenes, and Blender rigs execute exact compositions with zero ambiguity.

## When to Use

- Right after `video-scriptwriter` finishes `production/02_script.md`.
- Before generating AI keyframes (`ai-image-generation`), AI video clips (`ai-video-generation`), or coding multi-scene animations (`remotion-video`, `manim-animation`, `blender-animation`).

## Storyboarding Workflow

1. **Decompose Script into Visual Panels**: Create at least one panel per camera cut, scene transition, or major graphic state change (typically 1 panel every 2–5 seconds).
2. **Define Frame Geometry**: Specify composition rule (rule of thirds, centered symmetry, leading lines, foreground framing) and safe zones (keep titles inside 10% title-safe margin; for 9:16 Reels/Shorts keep UI clear of bottom 20% and right 15% platform overlays).
3. **Specify Motion & Transitions**: Annotate subject movement, camera motion (`static`, `slow dolly in`, `pan L→R`, `orbit`), and edit transition (`hard cut`, `J-cut`, `L-cut`, `match cut`, `cross-dissolve`).
4. **Bind Consistency Tokens**: Reference locked Character IDs (`CHAR_01`) and Environment IDs (`ENV_01`) from `character-consistency` and `environment-consistency`.
5. **Optional Animatic**: Render placeholder storyboard PNGs (via Pillow/Remotion) timed to narration to validate pacing before spending API credits on AI video generation.
6. **Save Artifact**: Write `production/03_storyboard.json` and human-readable `production/03_storyboard.md`.

## Storyboard JSON Schema & Template

```json
{
  "project": "autonomous-studio-demo",
  "fps": 30,
  "resolution": { "width": 1920, "height": 1080 },
  "panels": [
    {
      "panel_id": "P01",
      "scene_id": "S01",
      "start_sec": 0.0,
      "duration_sec": 4.0,
      "duration_frames": 120,
      "shot_size": "Wide Establishing",
      "camera_angle": "Eye-level",
      "camera_movement": "Slow push-in (3% scale over 4s)",
      "subject_action": "Title card materializes from luminous grid particles",
      "composition": "Centered focal lockup, deep navy radial gradient backdrop",
      "lighting_mood": "Cool cyan rim glow, warm amber highlight",
      "characters": [],
      "environment_id": "ENV_STUDIO_DARK",
      "on_screen_text": "AI VIDEO STUDIO",
      "audio_cue": "VO beat 01 + low sub-bass swell",
      "transition_out": "Hard cut on beat",
      "engine": "remotion-video",
      "image_prompt": null
    }
  ]
}
```

## Dependencies & Configuration

- **Local tools**: Optional Python (`Pillow`) or Remotion (`videos/`) for generating visual storyboard contact sheets / animatics.
- **Companion skills**: `cinematography`, `shot-planning`, `visual-storytelling`, `character-consistency`, `environment-consistency`.

## Quality Assurance Checklist

- [ ] Sum of panel durations equals target runtime exactly (`sum(duration_frames) == total_frames`).
- [ ] Every panel specifies shot size, camera movement, lighting mood, transition, and target engine.
- [ ] Title-safe and platform UI-safe margins are respected for the target aspect ratio.
- [ ] Character IDs and Environment IDs are consistently referenced across adjacent panels.
- [ ] Visual variety prevents two identical static framings back-to-back unless intentionally matched.
