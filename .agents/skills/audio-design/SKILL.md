---
name: audio-design
description: >-
  Architects complete soundscapes for video productions—spotting music cues,
  ambient room tone, foley, transition risers/whooshes, UI micro-sounds, and
  synthesizing royalty-free procedural audio beds/stingers locally via FFmpeg
  and Python NumPy when external APIs are unavailable. Use when planning or
  building the non-dialogue sonic identity of a video.
---

# Audio Design

Designs multi-layered cinematic soundscapes (Dialogue + Music + Ambience + SFX/Foley) so every visual cut, animation beat, and emotional shift lands with physical weight.

## When to Use

- Creating an **Audio Spotting Sheet** after storyboarding or rough-cut assembly.
- Selecting/generating background music beds, ambient textures, transition whooshes, UI clicks, and sub-bass impacts.
- Synthesizing clean, royalty-free procedural soundscapes and stingers locally with Python/FFmpeg (zero API cost, zero copyright risk).

## 4-Stem Soundscape Architecture

1. **Stem 1 — Dialogue / Voiceover** (`-16 LUFS`, centered mono/stereo, king of the mix).
2. **Stem 2 — Music Score / Bed** (`-28 to -22 LUFS` under speech, swells during pauses/intros/outros).
3. **Stem 3 — Ambience / Room Tone** (`-38 to -32 LUFS`, glues cuts together so silence never feels "dead").
4. **Stem 4 — Spot SFX / Transitions / UI Foley** (`-20 to -12 LUFS` peak moments synced to exact animation frames).

## Zero-Cost Local Procedural Audio Synthesis (Python / FFmpeg)

When no paid music/SFX API is configured or approved, generate clean musical pads, harmonic chimes, and risers deterministically in Python (`numpy` + `wave`) or FFmpeg `lavfi`:

```powershell
# Generate a smooth 10-second ambient cinematic chord drone + fade in/out via FFmpeg
ffmpeg -y -f lavfi -i "sine=frequency=110:duration=10" `
  -f lavfi -i "sine=frequency=164.81:duration=10" `
  -f lavfi -i "sine=frequency=220:duration=10" `
  -f lavfi -i "sine=frequency=277.18:duration=10" `
  -filter_complex "[0:a]volume=0.22[a0];[1:a]volume=0.14[a1];[2:a]volume=0.12[a2];[3:a]volume=0.08[a3];[a0][a1][a2][a3]amix=inputs=4:normalize=0,lowpass=f=1200,aecho=0.8:0.88:60:0.4,afade=t=in:st=0:d=1.2,afade=t=out:st=8.5:d=1.5" `
  -ar 48000 -ac 2 production/audio/ambient_bed.wav
```

## Audio Spotting Sheet Template

```markdown
| Timecode | Visual Event | Layer | Sound Description | Source / Engine |
|----------|--------------|-------|-------------------|-----------------|
| 00:00.00 | Opening glow + grid reveal | Music + SFX | Deep warm pad swell + soft air whoosh | Procedural / ElevenLabs SFX |
| 00:01.20 | Hero title snaps into center | SFX | Crisp glassy chime + subtle sub hit | Procedural / `sound-effects` |
| 00:08.50 | End card fade out | Music | Harmonic chord resolve + clean 1.5s fade | Procedural / `music` |
```

## Dependencies & Configuration

- **Local tools**: `ffmpeg` 9.1 (`lavfi` audio filters), Python `videos/.venv` (`numpy`, stdlib `wave`).
- **Cloud companion skills (approval-gated)**: `sound-effects` and `music` (installed from `elevenlabs/skills`), `gemini-api-cli`.

## Quality Assurance Checklist

- [ ] Audio stems are separated (VO, Music, Ambience, SFX) so levels can be adjusted independently.
- [ ] Every transition SFX hits within ±1 frame (±33ms) of its visual motion peak.
- [ ] Zero harsh digital clicks/pops at audio starts or ends (always apply >= 20ms micro-fades).
- [ ] Music and ambience stay out of the 1 kHz–4 kHz speech intelligibility band under narration.
