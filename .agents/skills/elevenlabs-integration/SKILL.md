---
name: elevenlabs-integration
description: >-
  Integrates ElevenLabs official audio AI capabilities—Text-to-Speech narration,
  Sound Effects generation, Music composition, Speech-to-Text (Scribe), Voice
  Isolation, and Video Dubbing—using the official installed ElevenLabs skills
  and Python SDK (`elevenlabs`) inside `videos/.venv`. Use whenever a video
  requires ElevenLabs voices, SFX, background music, dubbing, or vocal cleanup.
---

# ElevenLabs Integration

Bridges the video production pipeline to the **6 official ElevenLabs skills** installed from `elevenlabs/skills` and the `elevenlabs` Python SDK in `videos/.venv`.

## Installed Official ElevenLabs Skills

Read the specific official skill before calling its endpoint:
- `.agents/skills/text-to-speech/SKILL.md` — Narration & character voices in 90+ languages
- `.agents/skills/sound-effects/SKILL.md` — Cinematic impacts, whooshes, ambience, UI foley
- `.agents/skills/music/SKILL.md` — Instrumental background scores & jingles
- `.agents/skills/speech-to-text/SKILL.md` — Scribe transcription & subtitle timing
- `.agents/skills/voice-isolator/SKILL.md` — Removing background noise/music from dialogue
- `.agents/skills/dubbing/SKILL.md` — Multi-language video localization preserving speaker voice

## Configuration & Credential Check (Zero Secret Exposure)

1. Set `ELEVENLABS_API_KEY` in `.env` (never hardcode or print the key).
2. Validate availability safely from PowerShell:
   ```powershell
   & "d:\My Projects\mohamed-reda\videos\.venv\Scripts\python.exe" -c "import os; from dotenv import load_dotenv; load_dotenv(); print('ELEVENLABS_API_KEY:', 'CONFIGURED' if os.getenv('ELEVENLABS_API_KEY') else 'MISSING')"
   ```

## Reusable Python Snippet (Approval-Gated)

```python
import os
from pathlib import Path
from dotenv import load_dotenv
from elevenlabs.client import ElevenLabs

load_dotenv()

def synthesize_voiceover(text: str, out_path: str, voice_id: str = "JBFqnCBsd6RMkjVDRZzb", model_id: str = "eleven_multilingual_v2"):
    """Requires explicit user approval before execution (paid API)."""
    api_key = os.environ.get("ELEVENLABS_API_KEY")
    if not api_key:
        raise RuntimeError("ELEVENLABS_API_KEY is not set in .env")
    client = ElevenLabs(api_key=api_key)
    audio_stream = client.text_to_speech.convert(
        voice_id=voice_id,
        model_id=model_id,
        text=text,
        output_format="mp3_44100_128",
    )
    Path(out_path).parent.mkdir(parents=True, exist_ok=True)
    with open(out_path, "wb") as f:
        for chunk in audio_stream:
            f.write(chunk)
    return out_path
```

## Dependencies & Configuration

- **Python venv**: `videos/.venv` (`elevenlabs`, `python-dotenv`).
- **Environment variable**: `ELEVENLABS_API_KEY` (documented in `.env.example`).

## Quality Assurance Checklist

- [ ] Credential presence verified without printing or logging the API key value.
- [ ] Explicit human approval obtained before executing any credit-consuming ElevenLabs request.
- [ ] Generated audio resampled to 48 kHz WAV before final FFmpeg/Remotion mixing.
- [ ] Output duration and bitrate validated with `ffprobe`.
