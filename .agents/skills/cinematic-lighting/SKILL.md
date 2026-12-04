---
name: cinematic-lighting
description: >-
  Designs physically motivated lighting setups—key/fill/rim ratios, color
  temperature contrast, motivated practicals, volumetric atmosphere, and
  three-point or Chiaroscuro lighting—for AI generation prompts, Blender 3D
  scenes, and composited motion graphics. Use when defining lighting mood,
  building Blender light rigs, or fixing flat, amateur-looking visuals.
---

# Cinematic Lighting

Replaces flat, unmotivated illumination with intentional, physically grounded cinematic lighting across AI prompts, Blender 3D rigs, and composited overlays.

## When to Use

- Writing lighting directives in `cinematic-prompt-engineering`.
- Setting up area lights, HDRIs, and volumetrics in `blender-animation`.
- Matching foreground graphics/subjects to background plates in `video-compositing`.

## Core Lighting Archetypes & Specs

| Mood / Genre | Setup | Key : Fill Ratio | Color Contrast | Best For |
|--------------|-------|------------------|----------------|----------|
| **Tech / Modern Studio** | Soft large diffused key 45° + subtle cyan/amber edge rim | 3:1 | 5600K key vs 3200K practical accent | Dev tutorials, product ads, SaaS |
| **Dramatic / Documentary** | Rembrandt / single side key + negative fill opposite side | 6:1 to 8:1 | Warm 3200K tungsten vs deep cool slate shadows | Documentaries, dramatic films |
| **Clean Explainer / Daylight** | High soft wrap key + gentle bounce fill | 2:1 | Neutral 5200K–5600K crisp whites | Educational explainers, UI showcases |
| **Cyber / Research Viz** | Motivated emissive screen/hologram bounce + cool rim | 5:1 | Electric cyan (`#38BDF8`) vs deep indigo shadows | AI research, futuristic demos |

## Workflow

1. **Motivate Every Light Source**: Identify the physical light source in the world (window, overhead softbox, monitor glow, streetlamp, sun) so shadows fall in one coherent direction.
2. **Shape with Contrast & Negative Fill**: Add dark shadows (negative fill) on the non-key side to create 3D depth instead of lighting evenly from all sides.
3. **Separate Subject from Background**: Add a subtle rim/hair light (15–30% intensity) or background practical glow so dark subjects never blend into dark backdrops.
4. **Apply in Blender (Python `bpy` Three-Point Rig Snippet)**:
   ```python
   import bpy, math
   def add_area_light(name, location, rotation_deg, energy, size, color):
       data = bpy.data.lights.new(name=name, type='AREA')
       data.energy, data.size, data.color = energy, size, color
       obj = bpy.data.objects.new(name=name, object_data=data)
       obj.location = location
       obj.rotation_euler = tuple(math.radians(a) for a in rotation_deg)
       bpy.context.collection.objects.link(obj)
       return obj

   add_area_light("KeyLight", (4, -3, 4), (55, 0, 45), 600, 2.5, (1.0, 0.96, 0.92))
   add_area_light("FillLight", (-4, -3, 2.5), (65, 0, -45), 140, 4.0, (0.85, 0.92, 1.0))
   add_area_light("RimLight", (-2, 4, 3.5), (60, 0, -155), 320, 1.5, (0.55, 0.85, 1.0))
   ```

## Dependencies & Configuration

- **Tools**: Blender (`bpy`) for 3D lighting; FFmpeg / Remotion CSS gradients for 2D simulated lighting vignettes and glows.
- **Companion skills**: `cinematography`, `cinematic-prompt-engineering`, `cinematic-color-grading`, `blender-animation`.

## Quality Assurance Checklist

- [ ] Every scene has one clear motivated key-light direction.
- [ ] Subject separates cleanly from background via rim light or luminance contrast.
- [ ] Color temperatures across key, fill, and practicals are intentional and harmonious.
- [ ] Highlights retain detail (no blown-out clipped whites) and shadows retain texture (no crushed murky blacks).
