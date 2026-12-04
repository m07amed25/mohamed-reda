---
name: ai-video-generation
description: >-
  Orchestrates AI text-to-video, reference-guided video generation, and video
  editing across interchangeable providers (Google Gemini Omni 1.2 Flash / Veo,
  fal.ai Kling / Wan / Hailuo / LTX, OpenAI Sora, and local ComfyUI video
  pipelines). Use when producing photorealistic, cinematic, or stylized AI video
  clips from scripts, prompts, or reference frames.
---

# AI Video Generation

Multi-provider workflow for generating, managing, and validating cinematic AI video clips with deterministic shot specs, fallback routing, and strict cost-approval gates.

## When to Use

- Generating live-action, B-roll, cinematic establishing shots, or stylized video shots that cannot be built purely in Remotion/Manim/Blender.
- Selecting the optimal AI video model for a shot's motion complexity, duration, audio requirement, and budget.
- Chaining generated shots into `ffmpeg-video-editing`, `remotion-video`, or `video-compositing`.

## Provider & Model Selection Matrix

| Provider | Strengths | Companion Skill | Env Var |
|----------|-----------|-----------------|---------|
| **Google Gemini (`gemini-omni-1.2-flash` / Veo)** | Generative video editing, first/last frame transitions, reference-guided video + synchronized audio | `gemini-omni-flash-api`, `gemini-api-cli` | `GEMINI_API_KEY` |
| **fal.ai (Kling / Wan / LTX-2 / Veo)** | Fast hosted multi-model routing, strong camera control, image-to-video | `fal-video-generation`, `model-routing` | `FAL_KEY` |
| **OpenAI (Sora API)** | Complex physics & editorial realism | — | `OPENAI_API_KEY` |
| **ComfyUI Local (Wan 2.1 / LTX / CogVideoX)** | Zero per-clip cloud cost, ControlNet/LoRA control (requires local GPU) | `comfyui-workflow-builder`, `comfyui-api` | `COMFYUI_URL` |

## Production Workflow

1. **Approval Gate (Mandatory)**: Calculate `num_clips × clip_seconds × unit_cost` and get explicit user approval before triggering any paid video generation API.
2. **Prefer Keyframe-First (I2V) Over Raw T2V**: For hero shots requiring character/brand consistency, generate the start keyframe first (`ai-image-generation`), approve it, then animate via `image-to-video`.
3. **Constrain Shot Physics**: Keep clips to **4–8 seconds**, ONE primary action, and ONE camera move (`cinematic-prompt-engineering`).
4. **Execute & Poll Safely**: Submit async job, log job ID + prompt + seed to `production/assets/video/<shot_id>_meta.json`, download MP4 to `production/assets/video/<shot_id>_v<N>.mp4`.
5. **Normalize Immediately**: Inspect every returned clip with `ffprobe` and conform FPS (`30fps`), resolution (`1920x1080`), pixel format (`yuv420p`), and color metadata before editing.
6. **Retry Policy**: On morphing, temporal flicker, or physics artifacts, diagnose via `prompt-optimization`, simplify camera motion, or switch to a keyframe-anchored `image-to-video` pass (max 2 automated retries before escalating to user).

## FFprobe Post-Generation Validation Command

```powershell
ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt,duration -of json production/assets/video/S01_SH020_v1.mp4
```

## Dependencies & Configuration

- **Tools**: `ffmpeg`, `ffprobe`, Python `videos/.venv` (`google-genai`, `fal-client`, `openai`, `requests`).
- **Installed Companion Skills**: `gemini-omni-flash-api`, `gemini-api-dev`, `fal-video-generation`, `model-routing`, `comfyui-api`, `image-to-video`.

## Quality Assurance Checklist

- [ ] Explicit user approval granted before any paid video generation call.
- [ ] Every clip validated with `ffprobe` for resolution, FPS, codec, and non-zero duration.
- [ ] Temporal stability checked (no melted faces, flickering textures, or impossible limb physics).
- [ ] Clip matches shot list duration, screen direction, and lighting mood.
- [ ] Prompt, seed, model ID, and generation cost logged in sidecar metadata.
