---
name: environment-consistency
description: >-
  Maintains coherent spatial geography, architectural layout, props, weather,
  time-of-day, and ambient color palette across all shots set in the same
  location using Environment Bibles, establishing plates, and spatial maps. Use
  when generating multi-angle scenes within shared locations or virtual sets.
---

# Environment Consistency

Ensures every camera angle within a scene feels like it was shot in the same physical room, street, or virtual world—preventing disappearing props, shifting wall colors, or jumping sunlight direction.

## When to Use

- Any multi-shot scene taking place in one recurring location (studio desk, lab, city street, sci-fi cockpit, branded 3D stage).
- Combining AI-generated shots with Blender 3D sets or Remotion graphic backdrops.

## Environment Lock Workflow

1. **Author the Environment Bible (`production/bibles/environments.json`)**:
   - Assign a stable ID (`ENV_01`).
   - Lock architectural anchors (walls, floor material, window placement, ceiling height), hero props and their fixed positions (left/right/center), weather, time of day, and key-light compass direction.
2. **Generate Wide Master Establishing Plate First**:
   - Create one wide 24mm establishing still (`ENV_01_master.png`) that defines the full room/world layout.
   - Optionally generate reverse-angle and side-angle reference plates conditioned on `ENV_01_master.png`.
3. **Condition Every Shot on the Master Plate**:
   - Reference `ENV_01_master.png` in image-to-image / video reference inputs and inject the verbatim `immutable_location_anchor` text.
   - Keep practical lights and window light direction consistent with the 180-degree camera axis (`shot-planning`).
4. **Match Grading & Atmosphere**: Apply the same subtle LUT/color grade (`cinematic-color-grading`) and atmospheric texture (haze, grain) across all shots in the same `ENV_##`.

## Environment Bible JSON Template

```json
{
  "environment_id": "ENV_01",
  "name": "Minimalist Engineering Studio",
  "immutable_location_anchor": "modern dimly lit engineering studio with matte-charcoal acoustic slat back wall, brushed walnut desk in foreground, dual 34-inch curved monitors displaying subtle cyan telemetry graphs, single warm 2700K brass desk lamp positioned camera-right, tall rain-streaked window camera-left casting cool 6500K dusk light",
  "spatial_anchors": {
    "camera_left": "rain-streaked industrial window (cool dusk key)",
    "center": "walnut desk with dual curved monitors",
    "camera_right": "warm brass desk lamp + potted ficus",
    "background": "charcoal vertical acoustic wood slats with soft depth blur"
  },
  "lighting_spec": {
    "time_of_day": "blue-hour dusk",
    "key_temp_k": 6500,
    "practical_temp_k": 2700
  },
  "reference_plates": [
    "production/assets/environments/ENV_01_wide.png"
  ]
}
```

## Dependencies & Configuration

- **Companion skills**: `cinematic-lighting`, `scene-continuity`, `shot-planning`, `blender-animation`, `ai-image-generation`.

## Quality Assurance Checklist

- [ ] Every recurring location has a locked `ENV_##` entry and wide establishing master plate.
- [ ] Light direction (window/sun/practicals) stays physically consistent across reverse angles.
- [ ] Hero background props do not teleport, change color, or disappear between cuts.
- [ ] All shots in the same environment share matching color temperature and black-point levels.
