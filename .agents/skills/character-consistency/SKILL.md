---
name: character-consistency
description: >-
  Maintains identical character identity, facial structure, hairstyle, wardrobe,
  proportions, and voice across every shot of a multi-scene AI video using
  canonical Character Bibles, multi-angle turnaround sheets, reference-image
  conditioning, seed locking, and voice ID binding. Use whenever a recurring
  person, presenter, or mascot appears in two or more shots.
---

# Character Consistency

Prevents identity drift across AI-generated shots by establishing an immutable **Character Bible**, generating canonical multi-angle reference sheets, and enforcing reference conditioning on every downstream image/video/voice call.

## When to Use

- Any narrative film, documentary reenactment, product commercial, or animated explainer featuring a recurring character, host, or mascot across multiple shots.
- Before generating scene keyframes (`ai-image-generation`) or video clips (`ai-video-generation`).

## Character Lock Pipeline

1. **Author the Character Bible (`production/bibles/characters.json`)**:
   - Assign a stable ID (`CHAR_01`).
   - Lock immutable visual traits: age range, skin tone, facial geometry, eye/hair color & style, exact wardrobe (garment cut, fabric texture, color hexes), signature accessory, and body build.
   - Lock voice identity: provider (`elevenlabs` / `gemini` / `openai`), `voice_id`, speaking rate, and emotional register.
2. **Generate Master Character Sheet** (use companion `character-sheet` skill):
   - Produce a clean neutral-lit turnaround sheet (Front, 3/4 Left, Side Profile, Full Body) on a flat light-gray background.
   - Get human visual sign-off on the master sheet BEFORE generating any story shots.
3. **Enforce Reference Conditioning in Every Shot**:
   - Pass the approved master portrait/turnaround as a visual reference image (`reference_images` in Gemini Omni / Flux Kontext / Kling Elements / ComfyUI IP-Adapter FaceID).
   - Prepend the exact immutable character token string verbatim to every shot prompt—never paraphrase clothing or hair between shots.
4. **Cross-Shot Identity Audit**: Compare rendered frames side-by-side in a contact sheet (`Pillow` / `ffmpeg tile`) before assembling the edit.

## Character Bible JSON Template

```json
{
  "character_id": "CHAR_01",
  "name": "Nadia",
  "immutable_prompt_anchor": "Nadia, late-20s Egyptian female robotics engineer, shoulder-length dark curly hair tied half-up, warm olive skin, thin silver round glasses, fitted matte-navy chore jacket over heather-gray crewneck tee, brushed-steel wristwatch on left wrist",
  "wardrobe_variants": {
    "default": "matte-navy chore jacket over heather-gray crewneck tee, dark slate trousers"
  },
  "reference_assets": {
    "turnaround_sheet": "production/assets/characters/CHAR_01_turnaround.png",
    "closeup_portrait": "production/assets/characters/CHAR_01_portrait.png"
  },
  "voice": {
    "provider": "elevenlabs",
    "voice_id": "<LOCKED_VOICE_ID>",
    "tone": "warm, articulate, confident",
    "wpm": 145
  }
}
```

## Dependencies & Configuration

- **Companion skills**: `character-sheet` (installed from `fal-ai-community/skills`), `scene-continuity`, `ai-image-generation`, `ai-video-generation`, `elevenlabs-integration`.
- **Verification tool**: Python `Pillow` or FFmpeg `tile` filter for side-by-side face/wardrobe contact sheets.

## Quality Assurance Checklist

- [ ] Every recurring character has a locked `CHAR_##` entry in `production/bibles/characters.json`.
- [ ] Master turnaround sheet is approved before generating multi-shot scenes.
- [ ] Verbatim `immutable_prompt_anchor` and reference image are passed to every shot generation.
- [ ] Side-by-side contact sheet confirms consistent face, hairstyle, glasses/accessories, and wardrobe.
- [ ] Recurring speaking characters use one locked `voice_id` across the entire project.
