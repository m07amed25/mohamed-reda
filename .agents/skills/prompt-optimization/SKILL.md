---
name: prompt-optimization
description: >-
  Diagnoses weak, inconsistent, or artifact-prone AI image, video, and audio
  generation outputs and systematically refines prompts, parameters, seeds,
  and model routing to converge on cinema-grade results in minimum iterations.
  Use when a generation fails QA, exhibits visual/temporal artifacts, or needs
  cross-provider tuning.
---

# Prompt Optimization

Applies structured failure diagnosis and single-variable prompt iteration so AI generations converge quickly without wasting API credits on random guesswork.

## When to Use

- An AI image, video, TTS, or SFX generation failed visual/audio QA.
- Adapting a working prompt from one provider (e.g., Gemini) to another (e.g., fal.ai Kling or ComfyUI Flux).
- Reducing prompt bloat, conflicting directives, or temporal flicker before re-running a paid generation.

## Diagnostic & Iteration Loop

1. **Classify the Failure Mode**:
   - **Temporal flicker / morphing**: Too many simultaneous motions or conflicting camera + subject verbs → strip to 1 action + 1 gentle camera move, or switch to keyframe-anchored `image-to-video`.
   - **Identity / wardrobe drift**: Missing reference image or paraphrased traits → restore verbatim `immutable_prompt_anchor` from `character-consistency` + attach master sheet.
   - **Plastic / "AI sheen" look**: Buzzwords ("hyperrealistic 8k octane render") → delete buzzwords; add physical imperfections (natural skin pores, 35mm subtle grain, motivated soft window light, imperfect matte surfaces).
   - **Garbled text**: Model cannot render long text cleanly → remove text from AI prompt and composite crisp vector typography in `remotion-video` or `ffmpeg-video-editing`.
   - **Wrong composition / cropped subject**: Aspect ratio mismatch or missing shot size → put shot size (`Wide 24mm establishing shot`) in the first 10 words and explicitly match output aspect ratio.
2. **Change One Variable Per Retry**: Modify only the diagnosed lever (motion verb, lens, lighting, guidance scale, or model) and log the diff in `production/logs/prompt_iterations.md`.
3. **Cap Retries**: Maximum **2 automated retries** per paid shot; if still below QA threshold, switch engine/strategy (e.g., I2V or Remotion/Blender) and ask user approval before spending more credits.

## Iteration Log Template

```markdown
| Shot ID | Attempt | Provider / Model | Failure Diagnosed | Targeted Fix | QA Pass? |
|---------|---------|------------------|-------------------|--------------|----------|
| S01_SH020 | v1 | fal-ai/kling | Camera jitter + background warp | Replaced "fast orbiting pan" with "locked tripod, subtle 3% dolly-in" | Yes |
```

## Dependencies & Configuration

- **Companion skills**: `cinematic-prompt-engineering`, `model-routing`, `video-quality-assurance`, `character-consistency`.

## Quality Assurance Checklist

- [ ] Root cause is explicitly diagnosed before editing the prompt.
- [ ] All meaningless quality buzzwords are removed and replaced with optical/physical terms.
- [ ] Text-heavy overlays are offloaded from generative video models to Remotion/FFmpeg.
- [ ] Paid retries stay within the approved iteration budget (max 2 before user check-in).
