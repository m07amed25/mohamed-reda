---
name: thumbnail-design
description: >-
  Designs high-CTR video thumbnails (1280x720 / 1920x1080) with bold focal
  composition, <=4-word visual hooks, high-contrast color separation, mobile
  squint-test readability, and automated rendering via Remotion `<Still>` or
  Python Pillow/AI keyframes. Use when creating YouTube, course, or social
  video cover images.
---

# Thumbnail Design

Engineers scroll-stopping thumbnails built for mobile feeds (where thumbnails appear ~160px wide), combining a single focal hero subject, clear emotional/curiosity gap, and crisp <=4-word display typography.

## When to Use

- Designing thumbnails for YouTube long-form videos, tutorials, documentaries, or cover frames for Reels/Shorts.
- Exporting clean `1280x720` (<=2 MB PNG/JPG) thumbnails programmatically using Remotion `<Still>` or Python `Pillow`.

## High-CTR Composition Rules

1. **The 3-Element Limit**: One Hero Focal Point (face/product/diagram) + One Short Text Hook (2–4 words max, NEVER repeat the full video title verbatim) + One Clean High-Contrast Background.
2. **Mobile Squint Test**: Downscale preview to `320x180` (`Pillow` resize) — if the focal subject and text aren't instantly readable in 0.5 seconds, simplify and increase contrast/font size.
3. **Avoid Bottom-Right Corner**: YouTube stamps the duration badge (`12:34`) in the bottom-right corner — keep key text and faces out of that zone.
4. **Color & Luminance Separation**: Separate foreground subject from background with a bright rim glow, subtle drop shadow, or complementary color contrast (e.g., dark slate backdrop + electric cyan/amber highlight).
5. **Render via Remotion `<Still>` or Pillow**:
   ```powershell
   # Export a crisp 1280x720 PNG thumbnail from Remotion (inside videos/)
   npx remotion still ThumbnailComp out/thumbnail.png --width=1280 --height=720
   ```

## Dependencies & Configuration

- **Tools**: Remotion (`videos/`), Python `videos/.venv` (`pillow`, `opencv-python`), optional `ai-image-generation` (approval-gated for photorealistic hero imagery).
- **Companion skills**: `youtube-publishing`, `kinetic-typography`, `remotion-video`.

## Quality Assurance Checklist

- [ ] Dimensions are `1280x720` (16:9), file size `< 2 MB` (JPG/PNG).
- [ ] Maximum 3 visual elements and `<= 4` bold words on canvas.
- [ ] Passes the `320x180` mobile squint test for instant legibility.
- [ ] Bottom-right duration timestamp zone is completely clear of critical text/details.
- [ ] Thumbnail text complements rather than duplicates the video title.
