---
name: ffmpeg-video-editing
description: >-
  Performs professional video editing, transcoding, concatenation, trimming,
  scaling, audio muxing, filter-graph compositing, subtitle burn-in, loudness
  normalization, and FFprobe media verification on Windows 11 using FFmpeg 9.1.
  Use for assembling edits, normalizing clips, exporting H.264/HEVC/ProRes
  deliverables, or inspecting video/audio streams.
---

# FFmpeg Video Editing

Command-line video engineering, timeline assembly, stream inspection, filter-graph processing, and broadcast mastering powered by the installed FFmpeg 9.1 / FFprobe toolchain.

## When to Use

- Conforming heterogeneous clips (AI clips, Remotion renders, Manim scenes, Blender sequences) to a single resolution (`1920x1080`), frame rate (`30fps`), pixel format (`yuv420p`), and audio rate (`48kHz`).
- Trimming, concatenating, crossfading (`xfade` / `acrossfade`), overlaying PiP/watermarks/alpha layers, burning subtitles, and mastering final H.264 MP4 deliverables.
- Inspecting media integrity and codec metadata with `ffprobe`.

## Core Recipes (PowerShell / Windows 11)

### 1. Inspect Any Media File (`ffprobe`)
```powershell
ffprobe -v error -show_format -show_streams -of json input.mp4
```

### 2. Conform Clip to Master Spec (1080p30, H.264, 48kHz AAC)
```powershell
ffmpeg -y -i raw_clip.mp4 `
  -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:black,fps=30,format=yuv420p" `
  -c:v libx264 -preset medium -crf 18 -c:a aac -ar 48000 -ac 2 -b:a 192k `
  -movflags +faststart conformed.mp4
```

### 3. Seamless Multi-Clip Concatenation (Same Spec)
```powershell
# concat.txt contains lines: file 'clip1.mp4'
ffmpeg -y -f concat -safe 0 -i concat.txt -c copy merged.mp4
```

### 4. Smooth Crossfade Between Two Clips (0.5s Video + Audio)
```powershell
ffmpeg -y -i clip1.mp4 -i clip2.mp4 `
  -filter_complex "[0:v][1:v]xfade=transition=fade:duration=0.5:offset=4.5,format=yuv420p[v];[0:a][1:a]acrossfade=d=0.5[a]" `
  -map "[v]" -map "[a]" -c:v libx264 -crf 18 -c:a aac -b:a 192k -movflags +faststart transition.mp4
```

### 5. Mux Separate Video + Audio + Loudness Normalize (-14 LUFS)
```powershell
ffmpeg -y -i video_only.mp4 -i audio_mix.wav `
  -map 0:v:0 -map 1:a:0 -c:v copy `
  -af "loudnorm=I=-14:TP=-1.0:LRA=11" -c:a aac -ar 48000 -b:a 192k `
  -shortest -movflags +faststart final_master.mp4
```

### 6. PNG Sequence (Blender/OpenCV) → H.264 MP4
```powershell
ffmpeg -y -framerate 30 -i "renders/frame_%04d.png" -c:v libx264 -crf 16 -pix_fmt yuv420p -movflags +faststart sequence.mp4
```

## Dependencies & Configuration

- **System binaries**: `ffmpeg` (`C:\ProgramData\chocolatey\bin\ffmpeg.exe`, v9.1) and `ffprobe` (`C:\ProgramData\chocolatey\bin\ffprobe.exe`) — verified installed.
- **Companion skills**: `cinematic-color-grading`, `audio-mixing`, `subtitle-generation`, `video-optimization`, `video-quality-assurance`.

## Quality Assurance Checklist

- [ ] Always include `-pix_fmt yuv420p` and `-movflags +faststart` on H.264 MP4 delivery exports for universal player/browser compatibility.
- [ ] Verify every output with `ffprobe` (confirm non-zero duration, expected resolution, FPS, codec, and audio stream).
- [ ] Escape Windows paths properly in `subtitles` / `lut3d` filter strings (`C\:/path/to/file.srt`).
- [ ] Never overwrite source masters in place; write to `out/` or versioned filenames.
