---
name: video-production-orchestrator
description: >-
  Master autonomous video production agent that orchestrates the complete
  15-stage studio pipeline—from initial idea and research through scripting,
  storyboarding, shot design, asset generation, character/environment
  consistency, animation, voiceover, editing, sound design, color grading,
  subtitles, QA, and final render—selecting the optimal installed skills and
  local/cloud tools while enforcing human approval gates for paid API calls and
  final publishing. Use whenever the user asks to produce a complete video end
  to end.
---

# Video Production Orchestrator

Master coordinator for the Google Antigravity AI Video Production Studio. Routes every stage of production across installed skills, local engines (Remotion, FFmpeg, Manim, Blender, OpenCV, MoviePy, Whisper), and interchangeable cloud/local AI providers (Google Gemini, OpenAI, ElevenLabs, fal.ai, Hugging Face, ComfyUI).

## When to Use

Invoke this skill whenever producing a complete video from concept to final MP4:
- Cinematic and realistic AI videos
- Educational and technical explainer videos
- Software development tutorials
- Social media Reels, TikToks, and YouTube Shorts
- Professional documentaries
- Product advertisements
- Motion graphics and animated content
- AI research visualizations

## Mandatory Governance & Autonomy Rules

1. **Autonomous Local Execution**: Execute planning, scripting, storyboarding, Remotion/Manim/Blender/FFmpeg rendering, local Whisper transcription, OpenCV QA, and procedural audio synthesis autonomously without interrupting the user unnecessarily.
2. **Human Approval Gate #1 — Paid API Operations**: Before executing ANY billable cloud API call (OpenAI, Gemini paid tier, ElevenLabs, fal.ai, Hugging Face paid inference), present a clear **Cost & Asset Estimate** (provider, model, number of assets/seconds/characters) and wait for explicit approval. Offer local zero-cost fallbacks (Remotion, Manim, Blender, ComfyUI, local Whisper, procedural FFmpeg audio) whenever viable.
3. **Human Approval Gate #2 — Final Publishing**: NEVER upload publicly or change video visibility to `public` without explicit user sign-off on the rendered video, thumbnail, title, description, and captions.
4. **Secret Hygiene**: Never read, print, or commit raw API keys. Check only key presence (`CONFIGURED` vs `MISSING`).
5. **Retry & Recovery Cap**: When an AI generation fails QA, diagnose via `prompt-optimization` and retry at most **2 times** before escalating with concrete alternatives.

## The 15-Stage Autonomous Production Pipeline

Maintain a live project manifest in `production/<project_slug>/state.json` tracking every stage (`pending | in_progress | awaiting_approval | done | skipped | failed`) and artifact path.

| Stage | Objective | Primary Skills Activated | Output Artifact |
|-------|-----------|--------------------------|-----------------|
| **01. IDEA** | Lock creative vision, genre, audience, runtime, aspect ratio, palette, engine allocation | `video-director` | `01_directors_brief.md` |
| **02. RESEARCH** | Gather technical facts, references, visual motifs, and domain accuracy | `visual-storytelling`, `storytelling` | `01b_research_notes.md` |
| **03. SCRIPT** | Write timed 2-column AV script + clean TTS narration text | `video-scriptwriter` | `02_script.md`, `02_narration_clean.txt` |
| **04. STORYBOARD** | Break script into visual panels with framing, motion, safe zones | `storyboard-creator`, `cinematography` | `03_storyboard.json`, `03_storyboard.md` |
| **05. SHOT DESIGN** | Produce technical shot list, lenses, 180° axis, handles, cost tiers | `shot-planning`, `fal-shot-craft`, `cinematic-lighting` | `04_shot_list.csv`, `04_shot_list.json` |
| **06. ASSET GENERATION** | *(Approval-gated if paid)* Generate keyframes, B-roll, AI video clips, plates | `cinematic-prompt-engineering`, `ai-image-generation`, `ai-video-generation`, `image-to-video`, `model-routing`, `comfyui-workflow-builder`, `comfyui-api`, `prompt-optimization` | `assets/images/*`, `assets/video/*` |
| **07. CHARACTER CONSISTENCY** | Lock Character & Environment Bibles, turnaround sheets, visual reference checks | `character-consistency`, `character-sheet`, `environment-consistency` | `bibles/characters.json`, `bibles/environments.json` |
| **08. ANIMATION** | Build programmatic motion graphics, kinetic titles, 2D/3D, and math scenes | `remotion-video`, `motion-graphics`, `kinetic-typography`, `logo-animation`, `2d-animation`, `3d-animation`, `blender-animation`, `manim-animation`, `manimce-best-practices` | `videos/src/*`, `renders/anim/*` |
| **09. VOICEOVER** | *(Approval-gated if paid)* Synthesize narration, clean/normalize, lock exact durations | `ai-voiceover`, `elevenlabs-integration`, `text-to-speech`, `voice-isolator`, `dubbing` | `audio/vo/*.wav` |
| **10. VIDEO EDITING** | Conform clips to master FPS/res, assemble timeline, composite layers | `ffmpeg-video-editing`, `moviepy-video-processing`, `opencv-video-processing`, `video-compositing` | `renders/rough_cut.mp4` |
| **11. SOUND DESIGN** | Spot & layer music, ambience, foley, SFX; mix with sidechain ducking & loudness target | `audio-design`, `sound-effects`, `music`, `audio-mixing` | `audio/final_master.wav` |
| **12. COLOR GRADING** | Match shots, apply cohesive Rec.709 filmic look/LUT and subtle grain | `cinematic-color-grading` | `renders/graded_cut.mp4` |
| **13. SUBTITLES** | Transcribe locally with Whisper, generate SRT/VTT/ASS or Remotion captions | `whisper-transcription`, `subtitle-generation`, `remotion-captions` | `subtitles/captions.srt`, `captions.json` |
| **14. QUALITY ASSURANCE** | Run FFprobe integrity, A/V sync, loudness, black/freeze checks, contact sheet, continuity audit | `video-quality-assurance`, `scene-continuity` | `qa/qa_report.md`, `qa/contact_sheet.png` |
| **15. FINAL RENDER** | Optimize H.264/HEVC delivery, export social aspect variants, design thumbnail & publish kit | `video-optimization`, `thumbnail-design`, `social-media-video-export`, `youtube-publishing`, `reels-creator` | `out/final_1080p.mp4`, `out/thumbnail.png`, `publish/youtube_package.md` |

## Dynamic Pipeline Routing by Video Type

Skip unnecessary stages cleanly (mark `skipped` in `state.json`):
- **Motion Graphics / SaaS Explainer / Dev Tutorial**: Focus on Stages 01–04 → 08 (`remotion-video`, `motion-graphics`, `kinetic-typography`) → 09/11 → 13–15. Skip Stage 07 unless a recurring host/mascot appears.
- **Math / AI Research Visualization**: Pair `manim-animation` (Stage 08) with `remotion-video` titles/captions and `ffmpeg-video-editing` mastering.
- **Cinematic AI Short / Product Ad**: Execute ALL 15 stages, enforcing Stage 07 (`character-consistency`, `environment-consistency`) and keyframe-first `image-to-video` before full motion generation.
- **3D Product Commercial**: Route Stage 08 primarily through `blender-animation` + `3d-animation` + `cinematic-lighting` → Stage 10–15 compositing and mastering.
- **Reels / TikTok / YouTube Shorts**: Lock `1080x1920` (9:16) from Stage 01, enforce aggressive 3-second hook, word-level burned captions (`subtitle-generation` / `remotion-captions`), and `-16 LUFS` mobile mastering (`social-media-video-export`).

## Production State Manifest Template (`production/<slug>/state.json`)

```json
{
  "project": "example-video",
  "category": "explainer",
  "spec": { "width": 1920, "height": 1080, "fps": 30, "duration_sec": 30, "lufs_target": -14 },
  "approvals": { "paid_api_approved": false, "publishing_approved": false },
  "stages": {
    "01_idea": { "status": "done", "artifact": "01_directors_brief.md" },
    "02_research": { "status": "skipped", "artifact": null },
    "03_script": { "status": "in_progress", "artifact": "02_script.md" }
  },
  "outputs": {
    "master_mp4": null,
    "thumbnail_png": null,
    "subtitles_srt": null,
    "qa_report": null
  }
}
```

## Dependencies & Configuration

- **Workspace Remotion Studio**: `d:\My Projects\mohamed-reda\videos` (`npm run dev` / `npx remotion render`).
- **Python Video Environment**: `d:\My Projects\mohamed-reda\videos\.venv\Scripts\python.exe`.
- **Core System Tools**: `ffmpeg`, `ffprobe`, `node`, `npm`, `python`, `uv`, `git`, `blender` (when installed).
- **Documentation References**: `docs/VIDEO_PRODUCTION_WORKFLOW.md`, `docs/SKILLS_INVENTORY.md`, `docs/API_CONFIGURATION.md`, `docs/TROUBLESHOOTING.md`.

## Quality Assurance Checklist

- [ ] `state.json` tracks every active and skipped stage with concrete artifact paths.
- [ ] Paid API operations received explicit human approval prior to execution.
- [ ] All clips conform to unified resolution, FPS, pixel format (`yuv420p`), and `48 kHz` audio.
- [ ] Stage 14 (`video-quality-assurance`) passed `ffprobe`, loudness, black/freeze, and visual inspection.
- [ ] Final delivery includes MP4 path, project source files, QA metrics, and (if requested) thumbnail + publishing kit.
