---
name: manim-animation
description: >-
  Produces mathematical, algorithmic, neural-network, and scientific explainer
  animations using Manim Community Edition inside the workspace Python virtual
  environment (`videos/.venv`). Use when visualizing equations, graphs, matrix
  operations, transformer attention, code-to-math proofs, or AI research diagrams.
---

# Manim Animation

Orchestrates high-precision mathematical and technical animations with Manim Community Edition (`manim`), integrating the installed upstream `manimce-best-practices` and `manim-composer` skills with this workspace's Windows Python environment.

## When to Use

- Explaining algorithms, machine learning architectures, linear algebra, geometry, probability, or physics concepts.
- Producing AI research visualizations with animated graphs, tensors, vectors, and LaTeX formulas.
- Generating crisp transparent or dark-slate animation segments to composite into `remotion-video` or `ffmpeg-video-editing`.

## Workspace Execution Workflow

1. **Consult Companion Upstream Skills**: Read `.agents/skills/manimce-best-practices/SKILL.md` and `.agents/skills/manim-composer/SKILL.md` for scene pacing, layout spacing, and anti-overlap rules.
2. **Author Scene Script**: Save Manim scenes under `videos/manim_scenes/<scene_name>.py`.
3. **Draft Preview First (`-ql`, 480p15)**: Iterate rapidly on timing and layout before full HD render:
   ```powershell
   & "d:\My Projects\mohamed-reda\videos\.venv\Scripts\manim.exe" -ql videos/manim_scenes/attention_demo.py AttentionScene
   ```
4. **Final Production Render (`-qh` 1080p60 or `--fps 30 -r 1920,1080`)**:
   ```powershell
   & "d:\My Projects\mohamed-reda\videos\.venv\Scripts\manim.exe" -r 1920,1080 --fps 30 -o attention_1080p.mp4 videos/manim_scenes/attention_demo.py AttentionScene
   ```
5. **Transparent Overlay Export** (for Remotion/FFmpeg compositing):
   Add `-t` (`--transparent`) to export `.mov`/`.webm` with alpha channel.

## Minimal Starter Template (No LaTeX Required)

```python
from manim import *

class VectorTransformDemo(Scene):
    def construct(self):
        self.camera.background_color = "#0F172A"
        plane = NumberPlane(background_line_style={"stroke_color": "#1E293B", "stroke_width": 2})
        title = Text("Linear Transformation", font_size=42, color="#F8FAFC").to_edge(UP)
        vec = Vector([2, 1], color="#38BDF8")
        self.play(FadeIn(plane), Write(title))
        self.play(GrowArrow(vec))
        self.play(ApplyMatrix([[1, 1], [0, 1]], plane), ApplyMatrix([[1, 1], [0, 1]], vec), run_time=2)
        self.wait(1)
```

> **Note on LaTeX (`MathTex`)**: `Text()` works out-of-the-box without TeX. For `MathTex` / `Tex`, install MiKTeX (`winget install MiKTeX.MiKTeX`) if not already present.

## Dependencies & Configuration

- **Python venv**: `videos/.venv` (`manim`, `pycairo`, `manimpango`, `numpy`, `pillow`).
- **System tools**: `ffmpeg` (installed), optional MiKTeX for `MathTex`.
- **Upstream companion skills**: `manimce-best-practices`, `manim-composer` (installed from `adithya-s-k/manim_skill`).

## Quality Assurance Checklist

- [ ] No text labels overlap axes, curves, or frame boundaries (keep `>=0.4` units margin from edges).
- [ ] Every visual transformation matches narration timing (`run_time` and `self.wait()` tuned to script).
- [ ] Output resolution (`1920x1080`) and FPS (`30`) match the master timeline.
- [ ] Rendered MP4 verified with `ffprobe` before compositing.
