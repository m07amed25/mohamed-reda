---
name: scene-continuity
description: >-
  Audits and enforces continuity across multi-shot and multi-scene videos—
  verifying character appearance, wardrobe, props, 180-degree camera axis,
  screen direction, lighting direction, color grade, and audio room-tone bridges
  across every cut. Use before final assembly to eliminate jarring jumps between
  AI-generated, 3D, and motion-graphics shots.
---

# Scene Continuity

Acts as the **Script Supervisor** for autonomous video production, catching spatial, visual, temporal, and sonic discontinuities across cuts before final mastering.

## When to Use

- Reviewing multi-shot AI sequences (`ai-video-generation`, `image-to-video`) prior to final edit assembly.
- Bridging mixed-media transitions (e.g., AI establishing shot → Blender 3D close-up → Remotion graphic overlay).
- Fixing jarring jump cuts, flipped eye-lines, mismatched color temperatures, or abrupt audio drop-outs.

## Continuity Audit Dimensions

1. **Identity & Wardrobe Continuity**: Verify face, hair, glasses, clothing color/cut, and held props against `production/bibles/characters.json` (`character-consistency`).
2. **Spatial & 180° Axis Continuity**:
   - Subjects moving left-to-right in Shot A continue moving left-to-right in Shot B unless a neutral/establishing bridge shot resets orientation.
   - Dialogue eye-lines face each other across reverse cuts.
3. **Lighting & Color Continuity**: Key-light direction (left vs right), time-of-day color temperature, and black-point levels stay matched within each scene (`environment-consistency`, `cinematic-color-grading`).
4. **Audio Continuity**: Ambient room tone runs continuously beneath cuts (`audio-design`); use 0.2–0.5s J-cuts or L-cuts so dialogue/sound pulls smoothly across hard picture cuts.
5. **Motion & Typography Continuity**: Recurring lower thirds, chapter cards, and caption positions stay pixel-locked across the entire video.

## Continuity Audit Matrix Template

```markdown
| Cut (From → To) | Character Match | Spatial / 180° | Light / Color | Audio Bridge | Fix Required |
|-----------------|-----------------|----------------|---------------|--------------|--------------|
| S01_SH010 → S01_SH020 | PASS | PASS (L→R) | Minor warm shift | J-cut -0.3s | Match WB (`colortemperature`) on SH020 |
```

## Dependencies & Configuration

- **Tools**: `ffmpeg` (contact-sheet frame comparison around edit points), Python `videos/.venv` (`pillow`, `opencv-python`).
- **Companion skills**: `character-consistency`, `environment-consistency`, `shot-planning`, `cinematic-color-grading`, `video-quality-assurance`.

## Quality Assurance Checklist

- [ ] Every adjacent cut's outgoing tail frame and incoming head frame were visually compared.
- [ ] No character wardrobe, accessory, or facial identity shifts occur inside a scene.
- [ ] No accidental 180-degree axis flips or eye-line reversals occur.
- [ ] Audio room tone and J/L-cuts eliminate abrupt silent gaps at edit points.
