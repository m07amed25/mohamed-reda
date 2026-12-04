---
name: visual-storytelling
description: >-
  Applies visual narrative design—show-don't-tell framing, visual metaphors,
  pacing rhythm, contrast, color psychology, and motif callbacks—to make videos
  emotionally resonant and immediately understandable even on mute. Use when
  refining storyboards, designing explainer metaphors, or elevating flat scripts
  into compelling visual sequences.
---

# Visual Storytelling

Ensures the visuals carry the story independently of narration, using visual hierarchy, metaphor, contrast, and rhythmic pacing to sustain viewer attention.

## When to Use

- Designing conceptual visual metaphors for technical explainers, developer tutorials, or AI research visualizations.
- Auditing a storyboard or rough cut with the **Mute Test** (does the viewer still follow the core narrative with sound off?).
- Establishing emotional arcs via color progression, framing tightness, and cutting cadence.

## Visual Storytelling Principles & Workflow

1. **Run the Mute Test**: Review every beat assuming the viewer has audio muted (especially critical for Reels/Shorts/LinkedIn). Replace talking-head or walls-of-text frames with concrete visual transformations.
2. **Design Visual Metaphors for Abstract Concepts**:
   - Latency / throughput → glowing highway lanes / water pipes / pulsing packets
   - Neural attention → weighted light beams connecting tokens in 3D space
   - State / diffing → side-by-side blueprint morphing
3. **Control Pacing & Rhythm**:
   - **Tension / Urgency**: Faster cuts (1.5–2.5s), tighter framing, higher contrast.
   - **Clarity / Awe / Insight**: Longer holds (4–7s), wider framing, breathing space around key elements.
4. **Apply Color Psychology & Arc Progression**:
   - Problem state: cooler/desaturated or tense amber-red tension.
   - Turning point / Insight: clean accent illumination (cyan/emerald/gold).
   - Resolution: balanced high-clarity palette matching brand identity.
5. **Plant & Pay Off Visual Motifs**: Introduce a recurring visual element (icon, grid pulse, camera motion, or object) in the opening 5 seconds and return to it transformed at the climax/outro.

## Visual Beat Audit Table Template

```markdown
| Beat | Concept to Communicate | Literal (Weak) | Visual Metaphor / Action (Strong) | Mute-Test Pass? |
|------|------------------------|----------------|-----------------------------------|-----------------|
| 01   | Slow build pipeline    | Bullet list saying "Slow builds" | Progress bar stalling at 42% while clock hands spin fast | Yes |
| 02   | Parallel workers       | Text: "Runs in parallel" | Single stream splits into 4 synchronized light lanes completing in 1/4 width | Yes |
```

## Dependencies & Configuration

- **Companion skills**: `storytelling` (installed from `fal-ai-community/skills`), `video-director`, `storyboard-creator`, `cinematography`, `cinematic-color-grading`.

## Quality Assurance Checklist

- [ ] Every key scene passes the Mute Test (core meaning is clear without audio).
- [ ] Abstract technical claims are paired with concrete visual metaphors or live demonstrations.
- [ ] Maximum one focal point competes for the viewer's eye in any single frame.
- [ ] Cutting rhythm intentionally varies between fast hooks and clear comprehension holds.
- [ ] Opening visual motif pays off cleanly in the conclusion.
