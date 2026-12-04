---
name: cinematic-prompt-engineering
description: >-
  Crafts high-precision, director-grade prompts for AI image and video models
  (Gemini/Imagen/Veo, fal.ai Flux/Kling/Wan, OpenAI GPT Image/Sora, ComfyUI)
  encoding camera optics, lens focal length, lighting ratios, motion physics,
  and color palette. Use when authoring prompts for photorealistic, cinematic,
  or stylized visual generation.
---

# Cinematic Prompt Engineering

Engineers deterministic, film-language prompts that give AI image and video generators concrete photographic and physical direction rather than vague buzzwords.

## When to Use

- Writing prompts for keyframe stills (`ai-image-generation`), text-to-video (`ai-video-generation`), or image-to-video (`image-to-video`).
- Upgrading generic prompts ("cool cyberpunk city, 8k, masterpiece") into physically grounded cinematographic instructions.
- Adapting a base shot prompt across different model families (Gemini/Veo, Flux/fal.ai, Kling, ComfyUI SDXL/Flux/Wan).

## 7-Layer Cinematic Prompt Formula

Assemble prompts in priority order (models weight early tokens most heavily):

1. **Subject & Action**: Who/what is in frame and the exact physical verb happening (keep to 1 clear primary action per 5s video clip).
2. **Shot Size & Framing**: `Extreme close-up`, `Medium close-up`, `Wide establishing shot`, `Over-the-shoulder`, `Low-angle hero shot`, placement in frame.
3. **Environment & Depth**: Foreground elements, midground subject, background depth, atmospheric haze/rain/dust motes.
4. **Camera & Lens Optics**: Sensor/film stock (`35mm anamorphic`, `ARRI Alexa LF`), focal length (`24mm wide`, `50mm natural`, `85mm shallow DOF f/1.8`), focus behavior (`rack focus from foreground cup to subject's eyes`).
5. **Lighting & Atmosphere**: Key light direction, color temperature contrast (`warm tungsten practicals vs cool moonlight rim`), shadow density (`chiaroscuro`, `soft overcast diffused`).
6. **Camera Movement (Video)**: Single controlled motion (`slow 5-degree dolly-in`, `locked tripod`, `smooth tracking shot left-to-right`). Never combine conflicting moves.
7. **Color Grade & Texture**: Palette anchors (`teal shadows, amber skin highlights`), realistic grain/micro-texture, and explicit style constraint (photorealistic vs 2D cel vs 3D Pixar-style).

## Provider-Specific Prompt Adaptation Rules

| Provider / Model | Prompt Style | Negative Prompt? | Key Guidance |
|------------------|--------------|------------------|--------------|
| **Gemini Imagen / Veo / Omni Flash** | Natural descriptive prose (2–4 vivid sentences) | Describe what TO show instead of "no X" | Include explicit audio/soundscape cues for Veo/Omni video |
| **fal.ai Flux / Kling / Wan** | Structured cinematographic prose | Supported on Kling/Wan (`negative_prompt`) | Keep single camera move; specify motion speed ("slow, deliberate") |
| **OpenAI GPT Image / Sora** | Clear editorial scene specification | Avoid negative lists; state positive constraints | Specify exact text strings in quotes if typography appears |
| **ComfyUI (SDXL / Flux / Wan)** | Weighted tokens (SDXL) or natural prose (Flux/Wan) | Standard negative conditioning node | Pair with seed locking, IP-Adapter, or ControlNet for consistency |

## Example Transformation

- **Weak**: `"A developer coding in a futuristic room, cinematic 8k ultra realistic"`
- **Engineered (Image/Video)**:
  > `"Medium side-profile shot of a software engineer in a dark charcoal hoodie focused on dual ultrawide monitors displaying glowing cyan code graphs in a dim minimalist studio. Shot on 50mm anamorphic lens at f/2.0 with shallow depth of field; soft cool screen bounce illuminates his face while a warm 2700K tungsten desk lamp creates a subtle amber rim light along his shoulder. Slow, smooth horizontal dolly from left to right. Realistic film grain, deep slate shadows, natural skin texture, moody Fincher-inspired color palette."`

## Dependencies & Configuration

- **Companion skills**: `cinematography`, `cinematic-lighting`, `prompt-optimization`, `character-consistency`, `environment-consistency`.

## Quality Assurance Checklist

- [ ] Prompt replaces empty buzzwords ("8k, trending on artstation, masterpiece") with concrete lens, lighting, and material cues.
- [ ] Video prompts specify at most ONE primary subject action and ONE camera movement per clip.
- [ ] Locked character and environment tokens match the project's consistency bible.
- [ ] Syntax is adapted to the target model family (prose vs negative prompt support).
- [ ] Prompt contains no contradictory lighting or framing directives.
