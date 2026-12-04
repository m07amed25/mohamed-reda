# AI Provider & API Configuration Guide

The AI Video Production Studio keeps all external AI providers **interchangeable** behind environment variables and standard SDKs installed in `videos/.venv`. No API keys are hardcoded or fabricated, and all billable API calls are approval-gated.

## 1. Provider Capabilities Matrix

| Provider | Video / Media Capabilities | Python SDK (`videos/.venv`) | Required Env Var(s) | Free / Local Alternative |
|----------|---------------------------|-----------------------------|---------------------|--------------------------|
| **Google Gemini** | Imagen image generation, Gemini Omni 1.2 Flash & Veo video generation/editing, TTS, music, multimodal analysis | `google-genai` (plus installed `gemini-api` Antigravity plugin) | `GEMINI_API_KEY` | ComfyUI / Remotion / FFmpeg |
| **OpenAI** | GPT Image generation, Sora video generation, TTS (`gpt-4o-mini-tts`), Whisper API cloud transcription, scriptwriting | `openai` | `OPENAI_API_KEY` | Local `faster-whisper`, Remotion |
| **ElevenLabs** | Expressive TTS (90+ languages), Sound Effects, Music generation, Voice Isolation, Dubbing, Scribe STT | `elevenlabs` (plus 6 official skills in `.agents/skills/`) | `ELEVENLABS_API_KEY`, optional `ELEVENLABS_DEFAULT_VOICE_ID` | Local FFmpeg/NumPy procedural audio, local Whisper |
| **fal.ai** | Fast multi-model routing: Flux image models, Kling / Wan / LTX-2 / Veo video, motion graphics, upscalers | `fal-client` (plus 9 skills from `fal-ai-community/skills`) | `FAL_KEY` | ComfyUI local GPU |
| **ComfyUI** | Local node-graph Stable Diffusion / Flux / Wan / LTX image & video pipelines with IP-Adapter, ControlNet, LoRA | `requests` (HTTP REST API + `comfyui-api` & `comfyui-workflow-builder` skills) | `COMFYUI_URL` (default `http://127.0.0.1:8188`) | Built-in local zero-cloud option |
| **Hugging Face** | Open-weights Inference API, model hub downloads for local `faster-whisper` & diarization models | `huggingface-hub` | `HUGGINGFACE_TOKEN` | Public unauthenticated Whisper weights |

## 2. Safe Environment Setup

1. Review `.env.example` at the workspace root (`d:\My Projects\mohamed-reda\.env.example`). Your existing `GMAIL_USER` and `GMAIL_APP_PASSWORD` entries are preserved untouched.
2. Add only the API keys for the providers you want to enable into your local `.env` file (which is gitignored — never commit `.env`).
3. Validate configuration **without exposing any secret values** using this safe PowerShell command:

```powershell
& "d:\My Projects\mohamed-reda\videos\.venv\Scripts\python.exe" -c "
import os
from dotenv import load_dotenv
load_dotenv('d:/My Projects/mohamed-reda/.env')
keys = ['GEMINI_API_KEY', 'OPENAI_API_KEY', 'ELEVENLABS_API_KEY', 'FAL_KEY', 'HUGGINGFACE_TOKEN', 'COMFYUI_URL']
for k in keys:
    v = os.getenv(k)
    print(f'{k:22s}:', 'CONFIGURED' if (v and v.strip()) else 'NOT CONFIGURED')
"
```

## 3. Current Workspace Credential Audit

As of environment setup (checked via key-name inspection only — no secret values read or logged):

| Variable | Status | Impact When Missing |
|----------|--------|---------------------|
| `GEMINI_API_KEY` | Not configured | Gemini cloud image/video/TTS unavailable; local Remotion/Manim/Blender/FFmpeg still fully operational |
| `OPENAI_API_KEY` | Not configured | OpenAI GPT Image/Sora/TTS/Whisper API unavailable; local `faster-whisper` handles transcription free |
| `ELEVENLABS_API_KEY` | Not configured | ElevenLabs cloud TTS/SFX/Music unavailable; local procedural audio (`audio-design`) handles beds/stingers free |
| `FAL_KEY` | Not configured | fal.ai hosted image/video models unavailable; local engines unaffected |
| `HUGGINGFACE_TOKEN` | Not configured | Gated Hugging Face models unavailable; public `faster-whisper` models download without token |
| `COMFYUI_URL` | Not configured (no local ComfyUI server detected) | Local node-graph AI diffusion requires installing ComfyUI + GPU models separately |

## 4. Provider Interchangeability Strategy

Every generation skill (`ai-image-generation`, `ai-video-generation`, `ai-voiceover`, `whisper-transcription`) abstracts provider calls so you can switch models simply by configuring any one key:
- **Voiceover**: ElevenLabs → Gemini TTS → OpenAI TTS
- **Transcription**: Local `faster-whisper` (default, $0) → OpenAI Whisper API → ElevenLabs Scribe
- **Image Generation**: Gemini Imagen → fal.ai Flux → OpenAI GPT Image → Local ComfyUI → Procedural Pillow/SVG
- **Video Generation**: Local Remotion/Manim/Blender (default for graphics/tutorials/math/3D, $0) → Gemini Omni/Veo → fal.ai Kling/Wan → OpenAI Sora → Local ComfyUI
