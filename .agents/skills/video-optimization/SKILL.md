---
name: video-optimization
description: >-
  Optimizes video encoding bitrates, H.264/HEVC/AV1 compression profiles,
  fast-start MP4 atom placement, streaming-ready file sizes, and high-motion
  clarity using FFmpeg two-pass and CRF encoding. Use when shrinking large
  renders for web/social/email delivery without visible banding or blockiness.
---

# Video Optimization

Balances visual fidelity, playback compatibility, fast web startup, and file size using tuned FFmpeg encoding profiles.

## When to Use

- Shrinking oversized Remotion, Blender, or master renders for web embeds, GitHub, Discord, WhatsApp, or social uploads.
- Eliminating color banding in dark gradients (common in motion graphics) or macroblocking in high-motion footage.
- Preparing separate **Archive Master** vs **Web/Platform Delivery** encodes from one source.

## Recommended Encoding Ladder (1080p @ 30fps)

| Target | Video Codec | Rate Control | Audio | Extra Flags |
|--------|-------------|--------------|-------|-------------|
| **YouTube / Master Delivery** | `libx264` High@4.1 | `-crf 17 -preset slow` | AAC 256k 48kHz | `-pix_fmt yuv420p -movflags +faststart` |
| **Social (Reels/Shorts/X/LinkedIn)** | `libx264` High@4.1 | `-crf 19 -maxrate 10M -bufsize 20M` | AAC 192k 48kHz | `-pix_fmt yuv420p -movflags +faststart` |
| **Web Hero / Docs Embed (<10 MB)** | `libx264` Main@4.0 | `-crf 23 -maxrate 3.5M -bufsize 7M` | AAC 128k 48kHz | `-pix_fmt yuv420p -movflags +faststart` |
| **Next-Gen Ultra-Compact Web** | `libsvtav1` / `libx265` | `-crf 28` (AV1) / `-crf 24` (HEVC) | Opus / AAC 128k | Keep H.264 fallback for legacy players |

## Reusable Optimization Command (High-Quality Streaming MP4)

```powershell
ffmpeg -y -i master.mp4 `
  -c:v libx264 -profile:v high -level:v 4.1 -preset slow -crf 18 `
  -maxrate 12M -bufsize 24M -pix_fmt yuv420p `
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 `
  -c:a aac -b:a 192k -ar 48000 -ac 2 `
  -movflags +faststart optimized_delivery.mp4
```

## Anti-Banding Tip for Dark Gradients

Dark slate motion-graphics backgrounds (`#0F172A`) can band in 8-bit `yuv420p`. Add ultra-light temporal dither (`noise=alls=2:allf=t+u`) or encode at `-crf 16–18` to keep gradients silky smooth.

## Dependencies & Configuration

- **System tools**: `ffmpeg` 9.1, `ffprobe`.
- **Companion skills**: `ffmpeg-video-editing`, `social-media-video-export`, `video-quality-assurance`.

## Quality Assurance Checklist

- [ ] `moov` atom moved to start of file (`-movflags +faststart`) for instant web streaming.
- [ ] Pixel format is `yuv420p` (`8-bit 4:2:0`) for 100% browser, iOS, Android, and Windows playback.
- [ ] File size meets platform upload limits without visible gradient banding or text blur.
- [ ] Original master file preserved untouched alongside the optimized deliverable.
