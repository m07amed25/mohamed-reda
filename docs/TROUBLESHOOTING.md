# AI Video Production Studio — Troubleshooting Guide (Windows 11)

Common issues and verified resolutions for this Windows 11 video production environment.

## 1. Python Virtual Environment (`videos/.venv`)

- **Symptom**: `ModuleNotFoundError: No module named 'moviepy'` (or `cv2`, `manim`, `faster_whisper`, `elevenlabs`).
- **Cause**: Global Python (`Python312\python.exe`) was invoked instead of the isolated studio virtual environment.
- **Fix**: Always invoke tools through `videos/.venv`:
  ```powershell
  & "d:\My Projects\mohamed-reda\videos\.venv\Scripts\python.exe" your_script.py
  # Or activate in PowerShell:
  & "d:\My Projects\mohamed-reda\videos\.venv\Scripts\Activate.ps1"
  ```

## 2. MoviePy 2.x Import Errors

- **Symptom**: `ModuleNotFoundError: No module named 'moviepy.editor'`.
- **Cause**: MoviePy 2.x removed the `moviepy.editor` submodule and renamed `set_*` methods to `with_*`.
- **Fix**: Import directly from `moviepy`:
  ```python
  from moviepy import VideoFileClip, ImageClip, AudioFileClip, CompositeVideoClip
  ```

## 3. Remotion Studio / Render Issues

- **Symptom**: `npx remotion studio` says `Already running at http://localhost:3000`.
- **Fix**: Either open `http://localhost:3000` directly, or start on a specific port with `npx remotion studio --port=3100 --force-new`.
- **Symptom**: First `npx remotion render` pauses for 1–3 minutes.
- **Cause**: Remotion downloads its bundled headless Chrome for Testing binary on the very first render (cached afterwards). Let it complete; do not force `--browser-executable` unless explicitly requested.
- **Symptom**: Broken asset path in Remotion component.
- **Fix**: Put media inside `videos/public/` and reference it via `staticFile("filename.mp3")`.

## 4. FFmpeg Windows Path Escaping

- **Symptom**: `subtitles` or `lut3d` filter fails with `Unable to parse option value` on Windows paths like `D:\My Projects\...`.
- **Fix**: Use relative paths from the current working directory (`subtitles='captions.srt'`) or escape drive colons and use forward slashes (`subtitles='D\:/My Projects/mohamed-reda/captions.srt'`).
- **Symptom**: Rendered MP4 plays in VLC but shows black screen in Windows Media Player / Chrome / WhatsApp / QuickTime.
- **Fix**: Always specify `-pix_fmt yuv420p -movflags +faststart` when encoding H.264 (`libx264`).

## 5. Blender CLI Not Recognized in Current Terminal

- **Symptom**: `blender` not found immediately after `winget install BlenderFoundation.Blender`.
- **Cause**: Windows refreshes PATH only in new shells, or Blender installs under `C:\Program Files\Blender Foundation\Blender <version>\blender.exe` without automatically adding itself to user PATH.
- **Fix**: Call the full path directly without modifying system PATH unnecessarily:
  ```powershell
  & "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" --version
  ```

## 6. Manim `MathTex` / LaTeX Errors

- **Symptom**: `FileNotFoundError: latex` when rendering a Manim `MathTex` or `Tex` object.
- **Cause**: Manim's `Text()` works out-of-the-box via Pango/Cairo, while `MathTex()` requires a TeX distribution (MiKTeX).
- **Fix**: Use `Text()` for standard typography, or install MiKTeX (`winget install MiKTeX.MiKTeX`) when mathematical LaTeX typesetting is required.

## 7. Winget / Chocolatey Permission Errors

- **Symptom**: `choco install` fails with access denied to `C:\ProgramData\chocolatey`.
- **Fix**: Do not retry Chocolatey without elevation. Prefer user-scoped `winget`, `uv` Python venvs (`videos/.venv`), or `npm` local packages; only request an elevated Administrator PowerShell prompt when a system-wide installer strictly requires UAC approval.

## 8. PowerShell Profile Warning in Non-Interactive Shells

- **Symptom**: `Set-PSReadLineOption : The predictive suggestion feature cannot be enabled...` appears at the top of command outputs.
- **Cause**: Harmless warning from `Microsoft.PowerShell_profile.ps1` line 20 when stdout is redirected by automation. Commands still execute normally with exit code `0`.

## 9. Missing AI Provider API Keys

- **Symptom**: Cloud generation script raises `KeyError` or `401 Unauthorized`.
- **Fix**: Check configured keys safely using the validation command in `docs/API_CONFIGURATION.md` and populate the required key in `.env` (never commit `.env`).
