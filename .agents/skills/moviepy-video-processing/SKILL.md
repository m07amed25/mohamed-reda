---
name: moviepy-video-processing
description: >-
  Scripts automated Python video editing, clip trimming, concatenation,
  subclipping, dynamic overlays, audio mixing, speed ramps, and batch rendering
  using MoviePy 2.x inside `videos/.venv`. Use when building reproducible Python
  video assembly pipelines, batch-generating variations from CSV/JSON data, or
  combining Pillow/NumPy/OpenCV visuals with audio tracks.
---

# MoviePy Video Processing

Python-scripted non-linear video assembly and batch automation using MoviePy inside the workspace virtual environment (`videos/.venv`).

## When to Use

- Programmatically assembling multi-clip edits, slide decks, or batch social variations from structured Python data.
- Combining NumPy/Pillow/OpenCV procedural frames with WAV/MP3 voiceover and background music tracks.
- Automating repetitive video edits where Python logic (data parsing, dynamic durations, silence trimming) is cleaner than raw FFmpeg filter graphs.

## MoviePy 2.x API Quick Reference

> **Important (MoviePy v2.x)**: MoviePy 2.x replaced `moviepy.editor` with top-level imports (`from moviepy import VideoFileClip, ImageClip, AudioFileClip, CompositeVideoClip, concatenate_videoclips`) and renamed `set_*` methods to `with_*` (`with_duration`, `with_start`, `with_position`, `with_audio`, `resized`, `cropped`).

```python
from moviepy import ColorClip, ImageClip, AudioFileClip, CompositeVideoClip

bg = ColorClip(size=(1920, 1080), color=(15, 23, 42), duration=5.0)
card = ImageClip("overlay.png").with_duration(5.0).with_position("center")
final = CompositeVideoClip([bg, card])

# Optional audio
# audio = AudioFileClip("voiceover.wav")
# final = final.with_audio(audio)

final.write_videofile(
    "out/moviepy_demo.mp4",
    fps=30,
    codec="libx264",
    audio_codec="aac",
    ffmpeg_params=["-pix_fmt", "yuv420p", "-movflags", "+faststart"],
)
final.close()
```

## Execution Workflow (Windows 11)

1. Write script under `videos/scripts/<task>.py`.
2. Run with the workspace venv interpreter:
   ```powershell
   & "d:\My Projects\mohamed-reda\videos\.venv\Scripts\python.exe" videos/scripts/<task>.py
   ```
3. Always call `.close()` (or use `with` context managers) on clips to release Windows file handles cleanly.
4. Validate output with `ffprobe`.

## Dependencies & Configuration

- **Python venv**: `videos/.venv` (`moviepy`, `pillow`, `numpy`, `imageio-ffmpeg`).
- **System tools**: `ffmpeg`, `ffprobe`.
- **Companion skills**: `opencv-video-processing`, `ffmpeg-video-editing`, `video-quality-assurance`.

## Quality Assurance Checklist

- [ ] Uses MoviePy 2.x API (`from moviepy import ...`, `with_*` methods) rather than legacy 1.x `moviepy.editor`.
- [ ] All clip objects are explicitly closed so Windows file locks are freed.
- [ ] Export passes `-pix_fmt yuv420p` and `-movflags +faststart` in `ffmpeg_params`.
- [ ] Output verified with `ffprobe` for duration, resolution, FPS, and audio sync.
