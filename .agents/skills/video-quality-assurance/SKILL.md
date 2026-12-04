---
name: video-quality-assurance
description: >-
  Runs automated technical, visual, audio, and editorial QA gates on rendered
  videos using FFprobe, FFmpeg loudness/blackdetect/freezedetect filters, and
  OpenCV/Pillow contact-sheet inspection before delivery. Use before finalizing
  or publishing any video asset to catch broken streams, A/V desync, clipping,
  black frames, visual glitches, or subtitle overlap.
---

# Video Quality Assurance

Mandatory final verification gate ensuring every rendered video meets broadcast technical standards, visual cleanliness, audio loudness compliance, and creative brief specs.

## When to Use

- After every rough cut, final render, or platform transcode (`remotion-video`, `ffmpeg-video-editing`, `social-media-video-export`).
- Before handing a completed video back to the user or requesting final publishing approval.

## Automated 5-Point Verification Pipeline

### 1. Stream & Container Integrity (`ffprobe`)
```powershell
ffprobe -v error -show_format -show_streams -of json out/final.mp4
```
Verify: `codec_name == "h264"`, `pix_fmt == "yuv420p"`, exact `width`/`height`, exact `r_frame_rate` (e.g., `30/1`), non-zero `duration`, audio `sample_rate == "48000"`, `channels == 2`, and `abs(video_duration - audio_duration) <= 0.15s`.

### 2. Black-Frame & Freeze-Frame Detection (`ffmpeg`)
```powershell
ffmpeg -i out/final.mp4 -vf "blackdetect=d=0.5:pix_th=0.08,freezedetect=n=-60dB:d=3.0" -an -f null - 2>&1
```

### 3. Audio Loudness & Clipping Audit (`ffmpeg`)
```powershell
ffmpeg -i out/final.mp4 -af "loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json" -f null - 2>&1
```
Verify: `input_i` near `-14 LUFS` (web) or `-16 LUFS` (mobile), `input_tp <= -1.0 dBTP`.

### 4. Visual Contact-Sheet Spot Check (6-Frame Strip)
```powershell
ffmpeg -y -i out/final.mp4 -vf "fps=6/10,scale=640:-1,tile=3x2" -frames:v 1 out/qa_contact_sheet.png
```
Inspect `out/qa_contact_sheet.png` for text clipping, misaligned overlays, aspect stretch, or visual artifacts.

### 5. Editorial & Brief Sign-Off
Confirm runtime, on-screen spelling, brand colors, CTA accuracy, and subtitle legibility.

## QA Report Template

```markdown
# QA Verification Report: <Video File>
- **Container / Codec**: MP4 / H.264 (`yuv420p`, `faststart`) — PASS/FAIL
- **Resolution / FPS**: 1920x1080 @ 30fps — PASS/FAIL
- **Duration / A-V Sync**: 10.00s video / 10.00s audio (Δ 0.00s) — PASS/FAIL
- **Loudness / True Peak**: -14.2 LUFS / -1.2 dBTP — PASS/FAIL
- **Black / Freeze Frames**: 0 unexpected — PASS/FAIL
- **Visual Contact Sheet**: Inspected — PASS/FAIL
```

## Dependencies & Configuration

- **System tools**: `ffmpeg` 9.1, `ffprobe`.
- **Python venv**: `videos/.venv` (`opencv-python`, `pillow`, `numpy`).
- **Companion skills**: `scene-continuity`, `video-optimization`, `opencv-video-processing`.

## Quality Assurance Checklist

- [ ] `ffprobe` confirms H.264 `yuv420p`, exact resolution, exact FPS, and valid duration.
- [ ] Audio and video track durations match within 150ms.
- [ ] No unintended black frames, frozen frames, or audio clipping (`> -1.0 dBTP`).
- [ ] Visual contact sheet reviewed for text readability, safe zones, and color consistency.
- [ ] Every failure triggers root-cause fix and full re-verification before delivery.
