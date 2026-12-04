---
name: ai-voiceover
description: >-
  Generates natural, broadcast-ready AI voiceovers and narration tracks across
  interchangeable TTS providers (ElevenLabs, Google Gemini TTS, OpenAI TTS) with
  script pacing alignment, pause shaping, voice locking, and loudness
  normalization. Use when producing spoken narration, character dialogue, or
  multilingual dubs for videos.
---

# AI Voiceover

Provider-agnostic voiceover production workflow that turns timed scripts (`production/02_narration_clean.txt`) into broadcast-ready 48 kHz mono/stereo narration tracks locked to each character or host voice.

## When to Use

- Generating narration for explainers, tutorials, documentaries, Reels/Shorts, or product ads.
- Producing multi-character dialogue with distinct locked `voice_id` profiles (`character-consistency`).
- Switching seamlessly between ElevenLabs, Google Gemini TTS, and OpenAI TTS based on cost, language, and expressiveness.

## Provider Matrix (Interchangeable)

| Provider | Best For | Env Var | Companion Skill |
|----------|----------|---------|-----------------|
| **ElevenLabs** | Expressive human prosody, 90+ languages, voice cloning/dubbing | `ELEVENLABS_API_KEY` | `elevenlabs-integration`, `text-to-speech` |
| **Google Gemini TTS** | Multimodal tone steering, custom voice design, tight Gemini pipeline integration | `GEMINI_API_KEY` | `gemini-api-dev`, `gemini-api-cli` |
| **OpenAI TTS (`gpt-4o-mini-tts` / `tts-1-hd`)** | Fast, clean technical narration with style instructions | `OPENAI_API_KEY` | — |

## Production Workflow

1. **Cost Gate**: Calculate total character count across `02_narration_clean.txt` and obtain explicit human approval before calling paid TTS APIs.
2. **Prepare Clean TTS Text**: Strip visual cues, expand ambiguous abbreviations (e.g., `K8s` → `Kubernetes`, `SQL` → `sequel` or `S-Q-L`), and split long narration into scene-aligned chunks so timing drifts never compound.
3. **Generate Scene Audio**: Export high-quality uncompressed WAV (`48kHz`) or high-bitrate MP3 (`192kbps+`) to `production/audio/vo/<scene_id>.wav`.
4. **Master Narration Bus (FFmpeg)**:
   ```powershell
   # High-pass rumble filter + gentle compression + normalize narration to -16 LUFS before mixing
   ffmpeg -y -i raw_vo.mp3 -af "highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=60,loudnorm=I=-16:TP=-1.5:LRA=9" -ar 48000 -ac 2 production/audio/vo/S01_vo_clean.wav
   ```
5. **Measure Exact Duration**: Use `ffprobe` to read the real spoken duration of every scene WAV and update Remotion/FFmpeg scene frame counts BEFORE final animation render (`frames = Math.ceil(durationSec * fps)`).

## Dependencies & Configuration

- **Python venv**: `videos/.venv` (`elevenlabs`, `google-genai`, `openai`, `python-dotenv`).
- **System tools**: `ffmpeg`, `ffprobe`.
- **Companion skills**: `elevenlabs-integration`, `text-to-speech`, `whisper-transcription`, `audio-mixing`.

## Quality Assurance Checklist

- [ ] Explicit human approval obtained before paid TTS API calls.
- [ ] Every voiceover clip is 48 kHz with no clipping, breaths harshness, or mispronounced technical terms.
- [ ] Exact `ffprobe` durations are fed back into scene timing so visuals stay locked to speech.
- [ ] Consistent `voice_id` and speaking style used across every segment of the same narrator.
