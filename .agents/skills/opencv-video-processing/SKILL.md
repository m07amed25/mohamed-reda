---
name: opencv-video-processing
description: >-
  Performs frame-level computer vision, video analysis, smart auto-cropping,
  face/subject tracking for 9:16 reframing, scene-cut detection, blur/exposure
  QA metrics, procedural shader/particle rendering, and Pillow/NumPy image
  compositing inside `videos/.venv`. Use for automated visual analysis, smart
  reframing, masking, or custom per-frame visual effects.
---

# OpenCV Video Processing

Frame-accurate computer vision, image analysis, automated reframing, and procedural pixel processing using OpenCV (`cv2`), NumPy, and Pillow inside `videos/.venv`.

## When to Use

- **Smart 16:9 → 9:16 Reframing**: Detect faces/saliency across frames to pan the vertical crop smoothly around the active speaker or focal point.
- **Automated Quality Inspection**: Measure per-frame sharpness (Laplacian variance), brightness/clipping histograms, black-frame detection, and frozen-frame detection (`video-quality-assurance`).
- **Scene Cut Detection**: Compute histogram/frame diffs to detect cuts or extract keyframes for contact sheets.
- **Custom Frame Generation & Compositing**: Generate procedural noise, depth bokeh, masks, HUD trackers, or annotated computer-vision demos.

## Reusable QA & Frame-Analysis Script Pattern

```python
import cv2
import numpy as np

def inspect_video_frames(video_path: str, sample_every: int = 15) -> dict:
    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        raise RuntimeError(f"Cannot open video: {video_path}")
    sharpness, brightness, black_frames = [], [], 0
    idx = 0
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        if idx % sample_every == 0:
            gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
            sharpness.append(float(cv2.Laplacian(gray, cv2.CV_64F).var()))
            mean_luma = float(np.mean(gray))
            brightness.append(mean_luma)
            if mean_luma < 5.0:
                black_frames += 1
        idx += 1
    cap.release()
    return {
        "total_frames": idx,
        "sampled": len(sharpness),
        "avg_sharpness": round(float(np.mean(sharpness)) if sharpness else 0.0, 2),
        "avg_brightness": round(float(np.mean(brightness)) if brightness else 0.0, 2),
        "black_frame_samples": black_frames,
    }
```

## Important OpenCV Export Note

OpenCV's `cv2.VideoWriter` strips audio and often produces suboptimal MP4 codecs on Windows. For final delivery, either pipe raw BGR frames directly into `ffmpeg` stdin or re-encode with `ffmpeg -c:v libx264 -pix_fmt yuv420p` and mux audio cleanly.

## Dependencies & Configuration

- **Python venv**: `videos/.venv` (`opencv-python`, `numpy`, `pillow`).
- **System tools**: `ffmpeg`, `ffprobe`.
- **Companion skills**: `video-quality-assurance`, `ffmpeg-video-editing`, `social-media-video-export`, `video-compositing`.

## Quality Assurance Checklist

- [ ] Always remember OpenCV uses `BGR` channel order while Pillow/Remotion use `RGB` (convert with `cv2.cvtColor`).
- [ ] `cap.release()` is always called to prevent Windows file locks.
- [ ] Final MP4 delivery is encoded via FFmpeg (`libx264`, `yuv420p`) rather than raw OpenCV `mp4v`.
- [ ] Automated QA metrics flag unexpected black frames, frozen frames, or severe blur.
