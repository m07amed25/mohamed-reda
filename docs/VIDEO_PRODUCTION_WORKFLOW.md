# AI Video Production Workflow Guide

This guide describes the end-to-end operational workflow of the autonomous AI Video Production Studio configured in this workspace.

## 1. Master Pipeline Overview

```mermaid
flowchart LR
    A["01. IDEA\nvideo-director"] --> B["02. RESEARCH\nvisual-storytelling"]
    B --> C["03. SCRIPT\nvideo-scriptwriter"]
    C --> D["04. STORYBOARD\nstoryboard-creator"]
    D --> E["05. SHOT DESIGN\nshot-planning"]
    E --> F["06. ASSET GEN\n(Approval Gate)"]
    F --> G["07. CONSISTENCY\ncharacter/env bibles"]
    G --> H["08. ANIMATION\nRemotion/Manim/Blender"]
    H --> I["09. VOICEOVER\n(Approval Gate)"]
    I --> J["10. VIDEO EDITING\nFFmpeg/MoviePy/OpenCV"]
    J --> K["11. SOUND DESIGN\naudio-design & mixing"]
    K --> L["12. COLOR GRADING\ncinematic-color-grading"]
    L --> M["13. SUBTITLES\nWhisper & SRT/Captions"]
    M --> N["14. QA GATE\nFFprobe & Contact Sheet"]
    N --> O["15. FINAL RENDER\nOptimize & Publish Kit"]
```

## 2. How to Invoke the Studio

Start any video request by referencing `video-production-orchestrator` (or simply describing the video you want — Antigravity automatically discovers `.agents/skills/video-production-orchestrator/SKILL.md`):

- **Full autonomous production**:
  > *"Use `video-production-orchestrator` to create a 60-second technical explainer about how WebSockets work, 1920x1080 30fps, using Remotion and Manim with zero paid APIs."*
- **Vertical social Reel/Short**:
  > *"Use `video-production-orchestrator` to build a 30-second 9:16 YouTube Short showcasing my portfolio projects with kinetic typography, animated captions, and procedural sound design."*
- **Cinematic AI short (with cost approval)**:
  > *"Use `video-production-orchestrator` to plan a 45-second cinematic product ad. Present the script, storyboard, and paid API cost estimate before generating any cloud assets."*

## 3. Production Directory Convention

Every project organized by the orchestrator stores artifacts deterministically:

```text
production/<project-slug>/
├── state.json                 # Live 15-stage progress tracker
├── 01_directors_brief.md      # Creative vision, palette, spec, engine map
├── 02_script.md               # Two-column timed AV script
├── 02_narration_clean.txt     # TTS-ready plain narration
├── 03_storyboard.json         # Panel timing, framing, transitions
├── 04_shot_list.csv           # Shot IDs, lenses, handles, cost tiers
├── bibles/
│   ├── characters.json        # Immutable CHAR_## anchors + voice IDs
│   └── environments.json      # Immutable ENV_## anchors + lighting
├── assets/
│   ├── images/                # Keyframes, character sheets, plates
│   └── video/                 # Raw AI/3D/capture clips + metadata JSON
├── audio/
│   ├── vo/                    # Normalized voiceover stems
│   ├── music/                 # Score / procedural beds
│   ├── sfx/                   # Spot impacts, whooshes, ambience
│   └── final_master.wav       # Loudness-normalized stereo mix
├── subtitles/
│   ├── captions.srt           # Broadcast-formatted captions
│   └── captions.json          # Word-level Whisper timestamps
├── qa/
│   ├── qa_report.md           # FFprobe, loudness, sync, black/freeze report
│   └── contact_sheet.png      # 6-frame visual inspection grid
└── publish/
    └── youtube_package.md     # Titles, description, chapters, tags
```

Programmatic React compositions live in `videos/src/` and final rendered MP4s are saved in `videos/out/`.

## 4. Human-in-the-Loop Safety Gates

1. **Gate 1 — Paid API Approval**: Before any paid cloud generation (`GEMINI_API_KEY`, `OPENAI_API_KEY`, `ELEVENLABS_API_KEY`, `FAL_KEY`, paid Hugging Face), the orchestrator itemizes exact counts (images, clip seconds, TTS characters) and waits for approval. Local rendering (`Remotion`, `FFmpeg`, `Manim`, `Blender`, `OpenCV`, `MoviePy`, local `Whisper`, procedural audio) runs immediately at **$0 cost**.
2. **Gate 2 — Publishing Approval**: Publishing kits (`youtube-publishing`, `social-media-video-export`) generate metadata, thumbnails, and compliant exports locally and always wait for human confirmation before uploading or changing video visibility to `public`.

## 5. Quality Verification Standards

Every finished render must pass `video-quality-assurance`:
- **Video**: H.264 (`libx264`), `yuv420p`, exact target resolution and FPS, Rec.709 color metadata, `-movflags +faststart`.
- **Audio**: Stereo `48 kHz`, AAC `192–256 kbps`, `-14 LUFS` (landscape/YouTube) or `-16 LUFS` (vertical/mobile), true peak `<= -1.0 dBTP`.
- **Sync & Continuity**: `|video_duration - audio_duration| <= 0.15s`, zero unintended black or frozen frames, visual contact sheet inspected.
