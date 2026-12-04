# AI Video Production Studio — Skills Inventory

Complete registry of all installed upstream skills, custom studio skills, pre-existing official Antigravity plugin skills, and rejected/removed skills audited during setup.

**Summary Totals (All Validated):**
- **Workspace Root Skills (`.agents/skills/`)**: 57 valid skills (20 vetted upstream + 37 custom studio skills, covering 41/41 requested canonical skills + orchestrator)
- **Remotion Project Skills (`videos/.agents/skills/`)**: 14 official Remotion v4.0.548 skills
- **Pre-Existing Global Video/AI Plugin Skills (`~/.gemini/config/plugins/gemini-api/`)**: 5 official Google Gemini API skills
- **Total Active Video Production Ecosystem**: **76 validated skills** (zero missing `SKILL.md`, zero malformed frontmatter)

---

## 1. Installed Upstream Skills (Official & Vetted Repositories)

### A. Official Remotion Skills (`remotion-dev/skills` — v4.0.548)
Installed via `npx create-video@latest --yes --blank --skills videos` into `videos/.agents/skills/`.

| Skill | Version | Location | Purpose |
|-------|---------|----------|---------|
| `remotion-best-practices` | `4.0.548` | `videos/.agents/skills/remotion-best-practices/` | Core Remotion architecture, timing, performance |
| `remotion-captions` | `4.0.548` | `videos/.agents/skills/remotion-captions/` | Word-level synced captions |
| `remotion-create` | `4.0.548` | `videos/.agents/skills/remotion-create/` | Creating new Remotion projects & compositions |
| `remotion-docs` | `4.0.548` | `videos/.agents/skills/remotion-docs/` | Official Remotion docs lookup |
| `remotion-elements` | `4.0.548` | `videos/.agents/skills/remotion-elements/` | Reusable visual elements |
| `remotion-interactivity` | `4.0.548` | `videos/.agents/skills/remotion-interactivity/` | Editable Studio props & interactive parameters |
| `remotion-license` | `4.0.548` | `videos/.agents/skills/remotion-license/` | Remotion licensing guidance |
| `remotion-maps` | `4.0.548` | `videos/.agents/skills/remotion-maps/` | Animated maps in Remotion |
| `remotion-markup` | `4.0.548` | `videos/.agents/skills/remotion-markup/` | Multi-scene React video markup & timelines |
| `remotion-multimedia` | `4.0.548` | `videos/.agents/skills/remotion-multimedia/` | Audio/video duration, dimensions, embedding |
| `remotion-render` | `4.0.548` | `videos/.agents/skills/remotion-render/` | MP4, still, transparent, and OpenTimelineIO exports |
| `remotion-saas` | `4.0.548` | `videos/.agents/skills/remotion-saas/` | Embedding Remotion Player & server rendering |
| `remotion-studio` | `4.0.548` | `videos/.agents/skills/remotion-studio/` | Launching and previewing Remotion Studio |
| `remotion-upgrade` | `4.0.548` | `videos/.agents/skills/remotion-upgrade/` | Upgrading Remotion versions |

### B. Official ElevenLabs Skills (`elevenlabs/skills`)
Installed via `npx skills add elevenlabs/skills --skill ... -y` into `.agents/skills/`.

| Skill | Origin | Location | Role in Studio |
|-------|--------|----------|----------------|
| `text-to-speech` | `github.com/elevenlabs/skills` | `.agents/skills/text-to-speech/` | Narration & voiceover synthesis (90+ languages) |
| `sound-effects` | `github.com/elevenlabs/skills` | `.agents/skills/sound-effects/` | Cinematic impacts, whooshes, ambience, UI foley (#32) |
| `music` | `github.com/elevenlabs/skills` | `.agents/skills/music/` | Instrumental scores & background beds |
| `speech-to-text` | `github.com/elevenlabs/skills` | `.agents/skills/speech-to-text/` | ElevenLabs Scribe transcription |
| `voice-isolator` | `github.com/elevenlabs/skills` | `.agents/skills/voice-isolator/` | Vocal isolation & dialogue denoising |
| `dubbing` | `github.com/elevenlabs/skills` | `.agents/skills/dubbing/` | Multilingual video dubbing preserving voice |

### C. fal.ai Community Video Skills (`fal-ai-community/skills`, MIT, 291★)
Installed via `npx skills add fal-ai-community/skills --skill ... -y` into `.agents/skills/`.

| Skill | Origin | Location | Role in Studio |
|-------|--------|----------|----------------|
| `cinematography` | `github.com/fal-ai-community/skills` | `.agents/skills/cinematography/` | Camera framing, lenses, film language (#5) |
| `video-compositing` | `github.com/fal-ai-community/skills` | `.agents/skills/video-compositing/` | Multi-layer visual compositing (#26) |
| `storytelling` | `github.com/fal-ai-community/skills` | `.agents/skills/storytelling/` | Narrative structure & beats |
| `character-sheet` | `github.com/fal-ai-community/skills` | `.agents/skills/character-sheet/` | Multi-angle character turnaround sheets |
| `fal-shot-craft` | `github.com/fal-ai-community/skills` | `.agents/skills/fal-shot-craft/` | Shot composition & camera crafting |
| `fal-video-generation` | `github.com/fal-ai-community/skills` | `.agents/skills/fal-video-generation/` | Kling / Wan / Veo / LTX hosted video generation |
| `fal-motion-graphics` | `github.com/fal-ai-community/skills` | `.agents/skills/fal-motion-graphics/` | AI-assisted motion graphic elements |
| `reels-creator` | `github.com/fal-ai-community/skills` | `.agents/skills/reels-creator/` | Vertical Reels / Shorts production patterns |
| `model-routing` | `github.com/fal-ai-community/skills` | `.agents/skills/model-routing/` | Cost/quality model selection routing |

### D. Manim, Blender, and ComfyUI Vetted Community Skills
Installed via `npx skills add` into `.agents/skills/`.

| Skill | Origin | License / Stars | Location | Notes |
|-------|--------|-----------------|----------|-------|
| `manimce-best-practices` | `github.com/adithya-s-k/manim_skill` | MIT / 1,398★ | `.agents/skills/manimce-best-practices/` | Manim CE scene layout & best practices |
| `manim-composer` | `github.com/adithya-s-k/manim_skill` | MIT / 1,398★ | `.agents/skills/manim-composer/` | Multi-scene Manim composition |
| `blender-animation` | `github.com/roble3/cc-blender-skill` | MIT / 207★ | `.agents/skills/blender-animation/` | Keyframing, curves, camera animation (#20) |
| `comfyui-workflow-builder` | `github.com/mckruz/comfyui-expert` | MIT / 95★ | `.agents/skills/comfyui-workflow-builder/` | Local ComfyUI node workflow authoring (note: review eval scripts before executing untrusted workflows) |
| `comfyui-api` | `github.com/mckruz/comfyui-expert` | MIT / 95★ | `.agents/skills/comfyui-api/` | Local ComfyUI REST API client (use only against trusted local `127.0.0.1:8188`) |

### E. Pre-Existing Global Google Gemini API Plugin (`~/.gemini/config/plugins/gemini-api/`)
Already installed in Antigravity global plugins:
- `gemini-api-cli`, `gemini-api-dev`, `gemini-omni-flash-api` (generative video editing, text-to-video, image-to-video, first/last frame transitions), `gemini-live-api-dev`, `genie-4-live-world`.

---

## 2. Custom Studio Skills Authored (`.agents/skills/`)

Created to cover every remaining canonical capability with Windows 11 paths, `videos/.venv` integration, reusable templates, approval gates, and QA checklists.

| # | Skill | Category | Location |
|---|-------|----------|----------|
| 0 | `video-production-orchestrator` | **Master Agent** | `.agents/skills/video-production-orchestrator/SKILL.md` |
| 1 | `video-director` | Direction & Pre-production | `.agents/skills/video-director/SKILL.md` |
| 2 | `video-scriptwriter` | Direction & Pre-production | `.agents/skills/video-scriptwriter/SKILL.md` |
| 3 | `storyboard-creator` | Direction & Pre-production | `.agents/skills/storyboard-creator/SKILL.md` |
| 4 | `cinematic-prompt-engineering` | Direction & Pre-production | `.agents/skills/cinematic-prompt-engineering/SKILL.md` |
| 6 | `shot-planning` | Direction & Pre-production | `.agents/skills/shot-planning/SKILL.md` |
| 7 | `visual-storytelling` | Direction & Pre-production | `.agents/skills/visual-storytelling/SKILL.md` |
| 8 | `ai-image-generation` | AI Generation | `.agents/skills/ai-image-generation/SKILL.md` |
| 9 | `ai-video-generation` | AI Generation | `.agents/skills/ai-video-generation/SKILL.md` |
| 10 | `image-to-video` | AI Generation | `.agents/skills/image-to-video/SKILL.md` |
| 11 | `character-consistency` | AI Generation | `.agents/skills/character-consistency/SKILL.md` |
| 12 | `environment-consistency` | AI Generation | `.agents/skills/environment-consistency/SKILL.md` |
| 13 | `cinematic-lighting` | AI Generation | `.agents/skills/cinematic-lighting/SKILL.md` |
| 14 | `prompt-optimization` | AI Generation | `.agents/skills/prompt-optimization/SKILL.md` |
| 15 | `motion-graphics` | Animation | `.agents/skills/motion-graphics/SKILL.md` |
| 16 | `2d-animation` | Animation | `.agents/skills/2d-animation/SKILL.md` |
| 17 | `3d-animation` | Animation | `.agents/skills/3d-animation/SKILL.md` |
| 18 | `kinetic-typography` | Animation | `.agents/skills/kinetic-typography/SKILL.md` |
| 19 | `logo-animation` | Animation | `.agents/skills/logo-animation/SKILL.md` |
| 21 | `manim-animation` | Animation | `.agents/skills/manim-animation/SKILL.md` |
| 22 | `ffmpeg-video-editing` | Video Engineering | `.agents/skills/ffmpeg-video-editing/SKILL.md` |
| 23 | `remotion-video` | Video Engineering | `.agents/skills/remotion-video/SKILL.md` |
| 24 | `moviepy-video-processing` | Video Engineering | `.agents/skills/moviepy-video-processing/SKILL.md` |
| 25 | `opencv-video-processing` | Video Engineering | `.agents/skills/opencv-video-processing/SKILL.md` |
| 27 | `cinematic-color-grading` | Video Engineering | `.agents/skills/cinematic-color-grading/SKILL.md` |
| 28 | `ai-voiceover` | Audio | `.agents/skills/ai-voiceover/SKILL.md` |
| 29 | `elevenlabs-integration` | Audio | `.agents/skills/elevenlabs-integration/SKILL.md` |
| 30 | `whisper-transcription` | Audio | `.agents/skills/whisper-transcription/SKILL.md` |
| 31 | `audio-design` | Audio | `.agents/skills/audio-design/SKILL.md` |
| 33 | `audio-mixing` | Audio | `.agents/skills/audio-mixing/SKILL.md` |
| 34 | `subtitle-generation` | Audio | `.agents/skills/subtitle-generation/SKILL.md` |
| 35 | `video-quality-assurance` | Quality & Publishing | `.agents/skills/video-quality-assurance/SKILL.md` |
| 36 | `scene-continuity` | Quality & Publishing | `.agents/skills/scene-continuity/SKILL.md` |
| 37 | `video-optimization` | Quality & Publishing | `.agents/skills/video-optimization/SKILL.md` |
| 38 | `thumbnail-design` | Quality & Publishing | `.agents/skills/thumbnail-design/SKILL.md` |
| 39 | `social-media-video-export` | Quality & Publishing | `.agents/skills/social-media-video-export/SKILL.md` |
| 40 | `youtube-publishing` | Quality & Publishing | `.agents/skills/youtube-publishing/SKILL.md` |

---

## 3. Rejected / Removed Skills (Security & Compatibility Audit)

| Candidate | Reason Rejected / Removed | Resolution |
|-----------|---------------------------|------------|
| `theplasmak/faster-whisper` | Declared `platforms: ["linux", "macos", "wsl2"]` with bash `./setup.sh` scripts (incompatible with native Windows 11) and flagged `HIGH RISK` by both Gen Agent Trust Hub and Snyk | Removed immediately; replaced with native Windows 11 `whisper-transcription` skill backed by `videos/.venv` |
| `101-skills/superpowers`, `magentosh/superpowers`, `skills-shell/superpowers` | Unverified duplicate aggregator mirrors of third-party skills | Skipped during discovery; only official & primary-author MIT repos installed |
