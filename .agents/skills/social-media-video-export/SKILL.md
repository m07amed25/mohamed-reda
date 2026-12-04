---
name: social-media-video-export
description: >-
  Adapts and exports master videos into platform-native specifications for
  YouTube Shorts, Instagram Reels, TikTok (9:16), LinkedIn/X (1:1 or 16:9),
  and YouTube 16:9—handling smart reframing, UI safe-zone checks, burned
  captions, loudness normalization, and bitrate caps via FFmpeg and Remotion.
  Use when repurposing a master video for multi-platform social distribution.
---

# Social Media Video Export

Converts a master edit into crisp, platform-compliant social deliverables with verified aspect ratios, UI safe zones, captions, and upload-friendly bitrates.

## When to Use

- Exporting vertical `9:16` (`1080x1920`) cuts for YouTube Shorts, Instagram Reels, and TikTok.
- Repurposing a `16:9` master into `9:16` (with smart crop or split-screen top/bottom framing) or `1:1` (`1080x1080`) for LinkedIn/Instagram Feed.
- Ensuring captions, titles, and logos never collide with platform HUD buttons.

## Platform Export Spec Matrix

| Platform | Aspect / Resolution | FPS | Max Duration | Audio Target | UI Safe Zones (Keep Clear) |
|----------|---------------------|-----|--------------|--------------|----------------------------|
| **YouTube 16:9** | `1920x1080` / `3840x2160` | 30 / 60 | Unlimited | `-14 LUFS` | 5% outer margin |
| **YouTube Shorts** | `1080x1920` (9:16) | 30 / 60 | 180s | `-14 LUFS` | Bottom 22%, Right 16%, Top 12% |
| **Instagram Reels** | `1080x1920` (9:16) | 30 | 90s–180s | `-16 LUFS` | Bottom 25%, Right 16%, Top 14% |
| **TikTok** | `1080x1920` (9:16) | 30 / 60 | 60s–10m | `-16 LUFS` | Bottom 24%, Right 18%, Top 12% |
| **LinkedIn / X** | `1920x1080` or `1080x1080` | 30 | 140s (X) / 10m | `-14 LUFS` | Burn captions (autoplays muted) |

## Reusable FFmpeg 16:9 → 9:16 Reframe Recipes

### Center Smart Crop (When Action Is Centered)
```powershell
ffmpeg -y -i master_16x9.mp4 `
  -vf "crop=ih*9/16:ih,scale=1080:1920:flags=lanczos,format=yuv420p" `
  -c:v libx264 -crf 19 -maxrate 10M -bufsize 20M -c:a aac -ar 48000 -b:a 192k `
  -af "loudnorm=I=-16:TP=-1.0:LRA=11" -movflags +faststart out_9x16_vertical.mp4
```

### Blurred-Backdrop Letterbox (Best for Code / Wide UI Tutorials)
```powershell
ffmpeg -y -i master_16x9.mp4 `
  -filter_complex "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=25:5,eq=brightness=-0.15[bg];[0:v]scale=1080:-2[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,format=yuv420p[v]" `
  -map "[v]" -map 0:a? -c:v libx264 -crf 19 -c:a aac -ar 48000 -b:a 192k -movflags +faststart out_9x16_tutorial.mp4
```

## Dependencies & Configuration

- **Tools**: `ffmpeg` 9.1, `ffprobe`, Remotion (`videos/`), Python `videos/.venv` (`opencv-python` for face-tracked reframing).
- **Companion skills**: `reels-creator` (installed from `fal-ai-community/skills`), `subtitle-generation`, `video-optimization`, `video-quality-assurance`.

## Quality Assurance Checklist

- [ ] Aspect ratio, resolution, FPS, and duration strictly match target platform limits.
- [ ] All captions and graphics clear platform bottom/right/top UI overlays.
- [ ] Burned captions included for mute-autoplay feeds (Reels, TikTok, LinkedIn, X).
- [ ] Audio normalized to `-16 LUFS` (vertical/mobile) or `-14 LUFS` (landscape) with `-1.0 dBTP` ceiling.
- [ ] Every exported variant validated with `ffprobe`.
