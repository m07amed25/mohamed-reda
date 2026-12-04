---
name: whisper-transcription
description: >-
  Transcribes audio and video files locally on Windows 11 with word-level
  timestamps using Whisper (`faster-whisper` CTranslate2 or `openai-whisper`)
  inside `videos/.venv`, with cloud fallback via OpenAI Whisper API or
  ElevenLabs Scribe. Use when extracting transcripts, generating word-accurate
  caption JSON/SRT/VTT files, or aligning kinetic typography to speech.
---

# Whisper Transcription

Windows-native local-first speech-to-text pipeline producing exact sentence and word-level timestamps for subtitles, Remotion kinetic captions, chapter detection, and rough-cut editing.

## When to Use

- Generating `.srt`, `.vtt`, and word-level `.json` timestamps from any voiceover, interview, tutorial recording, or finished rough cut.
- Syncing kinetic typography (`kinetic-typography`) or Remotion captions (`remotion-captions`) to exact spoken word onset frames.
- Running zero-cost offline transcription locally before resorting to paid cloud transcription APIs.

## Local Execution Workflow (Windows 11, Zero API Cost)

1. **Extract Clean 16 kHz Mono Audio** (optimal Whisper input):
   ```powershell
   ffmpeg -y -i input.mp4 -vn -ac 1 -ar 16000 -c:a pcm_s16le temp_16k.wav
   ```
2. **Transcribe with Word-Level Timestamps (`faster-whisper` in `videos/.venv`)**:
   ```python
   import json
   from pathlib import Path
   from faster_whisper import WhisperModel

   def transcribe_to_json_and_srt(audio_path: str, out_prefix: str, model_size: str = "base", device: str = "auto"):
       # Use compute_type="int8" on CPU or "float16" on NVIDIA CUDA
       model = WhisperModel(model_size, device=device, compute_type="int8" if device == "cpu" else "default")
       segments, info = model.transcribe(audio_path, word_timestamps=True, vad_filter=True)
       seg_list, srt_lines = [], []
       for idx, seg in enumerate(segments, start=1):
           seg_list.append({
               "id": idx,
               "start": round(seg.start, 3),
               "end": round(seg.end, 3),
               "text": seg.text.strip(),
               "words": [{"word": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3)} for w in (seg.words or [])],
           })
           def ts(t):
               h, rem = divmod(int(t * 1000), 3600000)
               m, rem = divmod(rem, 60000)
               s, ms = divmod(rem, 1000)
               return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"
           srt_lines.append(f"{idx}\n{ts(seg.start)} --> {ts(seg.end)}\n{seg.text.strip()}\n")
       Path(f"{out_prefix}.json").write_text(json.dumps({"language": info.language, "segments": seg_list}, indent=2), encoding="utf-8")
       Path(f"{out_prefix}.srt").write_text("\n".join(srt_lines), encoding="utf-8")
   ```
3. **Cloud Fallback (Approval-Gated)**: If local hardware is too slow for multi-hour audio or requires speaker diarization, request user approval and use OpenAI `whisper-1` / `gpt-4o-transcribe` (`OPENAI_API_KEY`) or ElevenLabs `speech-to-text` (`ELEVENLABS_API_KEY`).

## Dependencies & Configuration

- **Python venv**: `videos/.venv` (`faster-whisper`, optional `openai-whisper`, `openai`, `elevenlabs`).
- **System tools**: `ffmpeg`, `ffprobe`.
- **Companion skills**: `subtitle-generation`, `remotion-captions`, `speech-to-text`.

## Quality Assurance Checklist

- [ ] Audio converted to 16 kHz mono WAV if source has non-standard codecs or heavy noise.
- [ ] Domain-specific jargon/proper nouns checked and corrected in final SRT/JSON.
- [ ] Timestamps are strictly monotonic (`start < end`, no negative or overlapping cues).
- [ ] Output JSON preserves word-level start/end timestamps for Remotion/kinetic captioning.
