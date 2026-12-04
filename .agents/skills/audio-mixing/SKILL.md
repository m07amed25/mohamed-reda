---
name: audio-mixing
description: >-
  Mixes and masters multi-track video audio—balancing voiceover, music,
  ambience, and SFX with automatic sidechain ducking, EQ carving, compression,
  true-peak limiting, and EBU R128 loudness normalization (-14 LUFS web / -16
  LUFS mobile)—using FFmpeg audio filter graphs. Use before final video delivery
  to guarantee broadcast-grade audio clarity and zero clipping.
---

# Audio Mixing

Performs multi-stem mixing, voice-priority ducking, spectral cleanup, and EBU R128 loudness mastering using FFmpeg's professional audio filter pipeline.

## When to Use

- Combining separate voiceover, background music, ambience, and SFX tracks into a single stereo master.
- Fixing muddy dialogue, overly loud background music, inconsistent scene volume, or clipping peaks.
- Mastering final exports to platform loudness targets (`-14 LUFS` YouTube/Web, `-16 LUFS` Mobile/Podcasts).

## Mixing & Mastering Standards

- **Sample Rate / Format**: `48000 Hz`, Stereo (`2ch`), AAC-LC `192–256 kbps` for MP4 delivery (PCM 24-bit WAV for archive master).
- **Integrated Loudness**: `-14 LUFS` (±1 LU) for YouTube/Web; `-16 LUFS` for mobile/Reels/Shorts.
- **True Peak Ceiling**: `<= -1.0 dBTP` (never clip `0.0 dBFS`).
- **Voiceover Ducking**: Automatically duck music by `8–12 dB` whenever dialogue is active using `sidechaincompress`.

## Reusable FFmpeg Sidechain Ducking + Mastering Command

```powershell
# Input 0: Voiceover (vo.wav), Input 1: Music bed (music.wav), Input 2: SFX track (sfx.wav)
ffmpeg -y -i vo.wav -i music.wav -i sfx.wav `
  -filter_complex "
    [0:a]highpass=f=80,equalizer=f=3000:t=q:w=1.2:g=2,acompressor=threshold=-18dB:ratio=3:attack=5:release=60,asplit=2[vo_mix][vo_sc];
    [1:a]volume=-14dB,equalizer=f=2500:t=q:w=1.0:g=-3[mus_pre];
    [mus_pre][vo_sc]sidechaincompress=threshold=0.02:ratio=6:attack=25:release=350[mus_ducked];
    [2:a]volume=-6dB[sfx_lvl];
    [vo_mix][mus_ducked][sfx_lvl]amix=inputs=3:duration=longest:dropout_transition=2:normalize=0,
    alimiter=limit=-1dB,loudnorm=I=-14:TP=-1.0:LRA=11[master]
  " `
  -map "[master]" -ar 48000 -ac 2 -c:a pcm_s16le production/audio/final_master.wav
```

## Loudness Measurement Verification Command

```powershell
ffmpeg -i final_video.mp4 -af "loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json" -f null - 2>&1
```

## Dependencies & Configuration

- **System tools**: `ffmpeg` 9.1, `ffprobe`.
- **Companion skills**: `audio-design`, `ai-voiceover`, `ffmpeg-video-editing`, `video-quality-assurance`.

## Quality Assurance Checklist

- [ ] Dialogue is effortlessly intelligible on both studio headphones and phone speakers.
- [ ] Music ducks smoothly under speech (`attack ~25ms, release ~350ms`) with no jarring pumping.
- [ ] Measured integrated loudness is within `-14 ± 1.5 LUFS` (web) or `-16 ± 1.5 LUFS` (mobile).
- [ ] True peak never exceeds `-1.0 dBTP` (zero clipping distortion).
- [ ] Audio sample rate is `48000 Hz` stereo aligned precisely with video duration.
