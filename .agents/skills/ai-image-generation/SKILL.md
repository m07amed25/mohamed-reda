---
name: ai-image-generation
description: >-
  Generates production keyframes, style frames, backgrounds, character sheets,
  and thumbnail assets across interchangeable AI image providers (Google Gemini
  Imagen / Nano Banana, OpenAI GPT Image, fal.ai Flux, Hugging Face Inference,
  and local ComfyUI). Use when creating still visual assets for storyboards,
  image-to-video anchors, backgrounds, or thumbnails.
---

# AI Image Generation

Provider-agnostic workflow for generating consistent, production-resolution still assets (keyframes, backgrounds, character turnarounds, product hero shots, and thumbnails) with explicit cost approval before any paid API call.

## When to Use

- Generating keyframe anchors before `image-to-video` generation.
- Creating bespoke cinematic backgrounds, textures, matte paintings, or product scenes.
- Generating reference character sheets (`character-consistency`) or YouTube thumbnails (`thumbnail-design`).

## Provider Matrix (Interchangeable)

| Provider | Best For | Env Var | Local/Paid |
|----------|----------|---------|------------|
| **Google Gemini (`google-genai`)** | Photorealism, text rendering, multimodal editing, reference-guided keyframes | `GEMINI_API_KEY` | Paid API (free tier limited) |
| **fal.ai (`fal-client`)** | Fast Flux Pro/Dev/Kontext, LoRA/ControlNet, batch variations | `FAL_KEY` | Paid API |
| **OpenAI (`openai`)** | Clean graphic/editorial compositions, transparent PNGs, accurate text | `OPENAI_API_KEY` | Paid API |
| **Hugging Face (`huggingface_hub`)** | Open-weights Flux/SDXL inference | `HUGGINGFACE_TOKEN` | Free/Paid Inference |
| **ComfyUI (local)** | Zero-per-image cost, full node graph control, IP-Adapter/ControlNet | `COMFYUI_URL` (`http://127.0.0.1:8188`) | Local GPU (Free) |

## Production Workflow

1. **Cost Gate**: Count required images × resolution × estimated provider cost. Request explicit human approval before calling any paid cloud API. Use local ComfyUI or programmatic Pillow/SVG/Remotion graphics when zero-cost is preferred.
2. **Author Engineered Prompt**: Apply `cinematic-prompt-engineering` and inject locked tokens from `character-consistency` / `environment-consistency`.
3. **Lock Aspect Ratio**: Match target video canvas (`16:9` → `1920x1080` / `1344x768`, `9:16` → `768x1344`, `1:1` → `1024x1024`) to avoid destructive cropping.
4. **Generate & Version**: Save outputs under `production/assets/images/<shot_id>_v<N>.png` with sidecar metadata `<shot_id>_v<N>.json` (provider, model, prompt, seed, timestamp).
5. **Inspect & Upscale**: Check hands, faces, typography, and perspective. Upscale to final delivery resolution (`>=1920x1080`) if needed before compositing.

## Reusable Python Provider Adapter Example

```python
import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

def generate_image(prompt: str, out_path: str, provider: str = "gemini", aspect_ratio: str = "16:9"):
    """Interchangeable image generation adapter. Requires explicit user approval before execution."""
    Path(out_path).parent.mkdir(parents=True, exist_ok=True)
    if provider == "gemini":
        from google import genai
        client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])
        res = client.models.generate_images(
            model="imagen-3.0-generate-002",
            prompt=prompt,
            config={"number_of_images": 1, "aspect_ratio": aspect_ratio},
        )
        res.generated_images[0].image.save(out_path)
    elif provider == "fal":
        import fal_client, requests
        result = fal_client.subscribe("fal-ai/flux/dev", arguments={"prompt": prompt, "image_size": "landscape_16_9"})
        Path(out_path).write_bytes(requests.get(result["images"][0]["url"], timeout=60).content)
    elif provider == "openai":
        import base64
        from openai import OpenAI
        client = OpenAI(api_key=os.environ["OPENAI_API_KEY"])
        img = client.images.generate(model="gpt-image-1", prompt=prompt, size="1536x1024")
        Path(out_path).write_bytes(base64.b64decode(img.data[0].b64_json))
    else:
        raise ValueError(f"Unsupported provider: {provider}")
    return out_path
```

## Dependencies & Configuration

- **Python venv**: `videos/.venv` with `google-genai`, `openai`, `fal-client`, `huggingface-hub`, `pillow`, `python-dotenv`, `requests`.
- **Companion skills**: `gemini-api-dev`, `comfyui-api`, `comfyui-workflow-builder`, `model-routing`, `cinematic-prompt-engineering`.

## Quality Assurance Checklist

- [ ] Human approval obtained before executing paid image API calls.
- [ ] Generated resolution and aspect ratio match the target video canvas without distortion.
- [ ] Prompt, seed, model, and provider are logged in a sidecar JSON for reproducibility.
- [ ] Visual inspection confirms zero anatomical glitches, garbled text, or unintended watermarks.
- [ ] Colors and lighting match the project's Director's Brief palette.
