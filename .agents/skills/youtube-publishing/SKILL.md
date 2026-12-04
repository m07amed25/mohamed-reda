---
name: youtube-publishing
description: >-
  Prepares complete YouTube publishing packages—SEO-optimized titles,
  descriptions, chapter timestamps, tags, pinned comments, end-screen timing,
  caption uploads (.srt/.vtt), and YouTube Data API v3 upload workflows with
  mandatory human approval before any public upload or visibility change. Use
  when preparing a finished video for YouTube release.
---

# YouTube Publishing

Assembles a complete, high-retention YouTube release kit and enforces a strict **human-in-the-loop publishing approval gate** before uploading or switching visibility from `private`/`unlisted` to `public`.

## When to Use

- Packaging a completed, QA-verified video for YouTube upload (long-form or Shorts).
- Generating titles, descriptions, timestamps/chapters, tags, hashtags, pinned comment, and SRT/VTT upload assets.
- Preparing an automated upload payload via YouTube Data API v3 (only executed after explicit user approval and OAuth credential setup).

## Publishing Package Workflow

1. **Verify Upstream Deliverables First**:
   - QA-passed MP4 (`video-quality-assurance`)
   - High-CTR `1280x720` thumbnail (`thumbnail-design`)
   - Proofread `.srt` / `.vtt` closed captions (`subtitle-generation`)
2. **Generate Release Metadata (`production/publish/youtube_package.md`)**:
   - **3 Title Options** (`<= 60 chars` so mobile doesn't truncate, clear value + curiosity, complements thumbnail).
   - **Description**: First 2 lines (above "Show more") carry the core hook + primary link; followed by summary, **Chapters** (starting at `00:00`, >=3 chapters, >=10s each), resources/links, and 3 targeted hashtags.
   - **Tags & Category**: 8–15 focused keyword phrases (no spam stuffing).
   - **End-Screen Cue**: Verify final 10–20s leave visual space for YouTube Subscribe + Next Video cards.
3. **Mandatory Human Approval Gate**:
   - Present the complete package (video file path, thumbnail preview, title, description, tags, visibility setting).
   - **NEVER** publish or upload to a public channel without explicit user confirmation. Default automated uploads to `privacyStatus: "private"` first so the user can review inside YouTube Studio.

## Release Package Template

```markdown
# YouTube Publishing Package: <Project Name>

## Files Ready for Upload
- **Video**: `videos/out/<final>.mp4`
- **Thumbnail**: `videos/out/<thumbnail>.png` (1280x720)
- **Captions**: `videos/out/<captions>.srt`

## Title Options (<= 60 chars)
1. <Primary high-CTR title>
2. <Alternative curiosity-driven title>
3. <Search-optimized descriptive title>

## Description
<Lines 1-2: Hook + primary link>

### Chapters
00:00 Intro
00:35 Core Architecture
03:10 Live Demo
05:40 Key Takeaways

### Resources
- GitHub / Docs: <URL>

#AIVideo #Remotion #DeveloperTools

## Tags
ai video production, remotion tutorial, ffmpeg automation, ...

## Visibility & Approval
- **Proposed Initial Status**: `private` (for review in YouTube Studio before setting `public`)
- **Human Approval**: [ ] Pending
```

## Dependencies & Configuration

- **Optional API**: YouTube Data API v3 (`google-api-python-client`, `google-auth-oauthlib`, OAuth `client_secrets.json` — NOT configured by default; manual YouTube Studio upload works immediately using the generated package).
- **Companion skills**: `thumbnail-design`, `subtitle-generation`, `video-quality-assurance`, `social-media-video-export`.

## Quality Assurance Checklist

- [ ] Video, thumbnail (`1280x720`, `<2MB`), and `.srt` captions all exist and passed QA.
- [ ] Primary title is `<= 60 characters` and does not verbatim-repeat thumbnail text.
- [ ] Chapters begin at `00:00` with accurate timestamps matching the final rendered MP4.
- [ ] Explicit human approval requested before any upload or public release.
