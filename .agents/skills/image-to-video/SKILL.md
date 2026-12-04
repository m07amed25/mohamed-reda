---
name: image-to-video
description: >-
  Animates approved static keyframes, character sheets, product photography,
  diagrams, or first-and-last-frame pairs into smooth, artifact-free video clips
  using AI image-to-video models (Gemini Omni/Veo, fal.ai Kling/Wan, ComfyUI) or
  deterministic 2.5D Ken Burns / parallax motion in FFmpeg and Remotion. Use
  when converting still frames into dynamic shots while preserving exact visual
  composition and identity.
---

# Image-to-Video

Turns approved still images into fluid motion shots—either through generative AI I2V models (for realistic physics, subtle hair/water/camera motion, or first-to-last-frame morphs) or deterministic zero-cost 2.5D camera moves (Ken Burns, depth parallax) in Remotion/FFmpeg.

## When to Use

- Animating approved hero keyframes where composition, product branding, or character face must stay locked.
- Creating seamless transitions between an authored start frame and end frame (`first-and-last-frame`).
- Adding subtle life (camera push, parallax, ambient particles) to illustrations, screenshots, or photography without cloud API cost.

## Mode Selection

| Need | Engine | Cost |
|------|--------|------|
| Realistic human/cloth/water/lighting motion | Gemini Omni 1.2 Flash / fal.ai Kling or Wan I2V | Paid API (requires approval) |
| Exact start-frame → end-frame camera bridge | Gemini Omni 1.2 Flash (`first-and-last-frame`) / Kling I2V | Paid API (requires approval) |
| Product screenshots, diagrams, documentary photos | Remotion spring scale/pan or FFmpeg `zoompan` | Free (local) |

## Production Workflow

1. **Prep Source Image**: Confirm exact target aspect ratio (`16:9` or `9:16`) and clean edges (no borders, watermarks, or low-res compression artifacts). For high-DPI assets, downscale cleanly to `1920x1080` PNG.
2. **Choose Motion Intensity**:
   - **Subtle / Editorial** (portraits, product heroes): 3–5% slow push-in, gentle light shimmer, blinking/breathing.
   - **Dynamic / Cinematic** (establishing shots, transitions): Smooth dolly, parallax orbit, wind/smoke/particles.
3. **Write Motion-Only Prompt (for AI I2V)**: Because the image already defines subject and framing, dedicate 80% of the prompt to **what moves, how fast, and how the camera moves**—do not re-describe conflicting scene details.
4. **Zero-Cost Local Ken Burns Template (FFmpeg)**:
   ```powershell
   ffmpeg -y -loop 1 -i input.png -vf "scale=3840:-1,zoompan=z='min(zoom+0.0005,1.08)':d=150:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x1080:fps=30,format=yuv420p" -t 5 -c:v libx264 -crf 18 out_i2v.mp4
   ```
5. **Validate Motion & Seam**: Inspect frame 0 vs source image (confirm zero color shift/crop jump) and check final frame for drift.

## Dependencies & Configuration

- **Local tools**: `ffmpeg`, `videos/` (Remotion), Python `videos/.venv` (`pillow`, `opencv-python`).
- **Cloud APIs (approval-gated)**: `GEMINI_API_KEY`, `FAL_KEY`, or local `COMFYUI_URL`.
- **Companion skills**: `gemini-omni-flash-api`, `fal-video-generation`, `ai-image-generation`, `remotion-video`.

## Quality Assurance Checklist

- [ ] Source keyframe matches target aspect ratio with clean framing before animation.
- [ ] AI I2V prompts describe motion/camera physics without contradicting the source image.
- [ ] No color shift, aspect stretch, or jitter between frame 0 and the original still.
- [ ] Motion speed feels intentional and eases naturally without abrupt warping at the end.
- [ ] Local FFmpeg/Remotion fallback used whenever generative physics are unnecessary.
