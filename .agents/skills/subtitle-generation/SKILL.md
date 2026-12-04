---
name: subtitle-generation
description: >-
  Generates, formats, styles, validates, and embeds broadcast-standard SRT,
  WebVTT, ASS, and Remotion word-highlighted captions with reading-speed
  enforcement, line-length limits, and FFmpeg burn-in or soft-sub muxing. Use
  when adding accessible captions, multilingual subtitles, or bold Shorts/Reels
  animated subtitles to any video.
---

# Subtitle Generation

Produces readable, accurately timed subtitles in soft-track (`.srt`/`.vtt`), styled burned-in (`.ass` + FFmpeg), or animated word-by-word (`remotion-captions`) formats.

## When to Use

- Adding closed captions (`.srt`/`.vtt`) for YouTube, LinkedIn, courses, and accessibility compliance.
- Burning styled captions directly into 9:16 Reels, TikToks, and YouTube Shorts.
- Converting Whisper transcription JSON (`whisper-transcription`) into clean, line-wrapped subtitle tracks.

## Broadcast Captioning Standards

- **Max Characters Per Line**: `42 chars` (16:9 landscape) / `24–28 chars` (9:16 vertical).
- **Max Lines Per Cue**: `2 lines` max (1–2 short lines for vertical Shorts).
- **Reading Speed**: Target `15–20 characters/second`; minimum display duration `1.0s`, maximum `6.0s`.
- **Safe Placement**: Keep burned subtitles at least `10%` above bottom edge on 16:9, and `22–28%` above bottom edge on 9:16 (above TikTok/Reels/Shorts description overlays).

## Workflow & Commands

1. **Generate Raw Timestamps**: Run `whisper-transcription` (local) or align against `02_narration_clean.txt`.
2. **Proofread & Format**: Fix technical spelling/capitalization, enforce 42-char / 2-line wrap, and remove filler stutters if editorial style requires.
3. **Export Soft Subtitles + Mux into MP4** (toggleable in players):
   ```powershell
   ffmpeg -y -i video.mp4 -i captions.srt -c copy -c:s mov_text -metadata:s:s:0 language=eng output_softsubs.mp4
   ```
4. **Burn Styled Subtitles into Video** (Windows path escaping required):
   ```powershell
   # Note: Escape colon and use forward slashes inside FFmpeg subtitles filter on Windows
   ffmpeg -y -i video.mp4 -vf "subtitles='captions.srt':force_style='FontName=Arial,FontSize=22,PrimaryColour=&H00FFFFFF,OutlineColour=&H000F172A,BackColour=&H800F172A,BorderStyle=1,Outline=2,Shadow=0,MarginV=48'" -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a copy output_burned.mp4
   ```
5. **Word-by-Word Highlighted Captions**: Use `videos/.agents/skills/remotion-captions/SKILL.md` for TikTok/Reels-style animated word pop captions in Remotion.

## Dependencies & Configuration

- **System tools**: `ffmpeg` 9.1 (libass/subtitles filter).
- **Python venv**: `videos/.venv` (`faster-whisper`).
- **Companion skills**: `whisper-transcription`, `remotion-captions`, `kinetic-typography`, `social-media-video-export`.

## Quality Assurance Checklist

- [ ] Every subtitle cue is <= 2 lines and respects platform character limits.
- [ ] Subtitle timing syncs within ±100ms of spoken audio with zero overlapping timestamps.
- [ ] All technical terms, brand names, and proper nouns are spelled accurately.
- [ ] High-contrast outline or translucent box guarantees legibility over bright and dark frames.
- [ ] Burned subtitles stay clear of 9:16 platform UI overlays (caption area & right action buttons).
