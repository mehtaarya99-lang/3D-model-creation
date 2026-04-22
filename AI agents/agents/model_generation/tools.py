"""
BuildIQ — Tools for the 3D Model Generation Agent

1. call_gemini_vision()  — sends an image to Google Gemini 2.0 Flash, gets JSON back
2. run_blender()         — runs Blender in headless mode to generate a GLB
"""

import subprocess
import sys
import time
from pathlib import Path

from google import genai
from google.genai import types
from google.genai.errors import ServerError

# ── Path setup ────────────────────────────────────────────────────────────────
_AGENTS_DIR    = Path(__file__).parent.parent.parent   # AI agents/
_PIPELINE_DIR  = _AGENTS_DIR.parent / "buildiq-pipeline"
BLENDER_SCRIPT = _PIPELINE_DIR / "blender" / "generate_model.py"

sys.path.insert(0, str(_AGENTS_DIR))
from shared.gemini_client import MODEL_NAME, get_vision_client, rate_limit_wait

_MIME_TYPES = {
    ".jpg":  "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png":  "image/png",
    ".webp": "image/webp",
    ".gif":  "image/gif",
}


# ── Tool 1: Vision (Google Gemini 2.0 Flash) ──────────────────────────────────

def call_gemini_vision(image_path: str, system_instruction: str, user_prompt: str) -> str:
    """
    Send a floor plan image to Google Gemini 2.0 Flash and return raw text.

    Args:
        image_path:         Absolute path to the image (JPG, PNG, WEBP)
        system_instruction: System prompt defining the model's behavior
        user_prompt:        User message (main request, optionally with retry hint)

    Returns:
        Raw text from the model (should be JSON, may need cleaning)
    """
    path = Path(image_path)
    if not path.exists():
        raise FileNotFoundError(f"Image not found: {image_path}")

    print(f"  [Gemini] Sending image: {path.name} ({path.stat().st_size // 1024} KB)...")

    # Rate limit guard
    rate_limit_wait()

    # Create Gemini client
    client = get_vision_client()

    # Read image bytes
    image_bytes = path.read_bytes()
    mime_type   = _MIME_TYPES.get(path.suffix.lower(), "image/jpeg")

    # Retry up to 3 times on 503 server overload
    last_err = None
    for attempt in range(3):
        try:
            response = client.models.generate_content(
                model=MODEL_NAME,
                contents=[
                    types.Part.from_bytes(data=image_bytes, mime_type=mime_type),
                    user_prompt,
                ],
                config=types.GenerateContentConfig(
                    system_instruction=system_instruction,
                    temperature=0.1,
                ),
            )
            raw_text = response.text.strip()
            print(f"  [Gemini] Response received ({len(raw_text)} characters)")
            return raw_text
        except ServerError as e:
            last_err = e
            wait = 15 * (attempt + 1)
            print(f"  [Gemini] Server overloaded (attempt {attempt+1}/3), retrying in {wait}s...")
            time.sleep(wait)

    raise last_err


# ── Tool 2: Blender ────────────────────────────────────────────────────────────

def run_blender(
    blender_exe: str,
    json_path: str,
    glb_path: str,
    timeout: int = 120,
) -> tuple[bool, str]:
    """
    Run Blender in headless mode to generate a GLB from JSON.

    Returns:
        (True, "")             — success
        (False, error_message) — failure
    """
    blender = Path(blender_exe)
    if not blender.exists():
        return False, (
            f"Blender not found at: {blender_exe}\n"
            "Install Blender from https://www.blender.org/download/ "
            "or set BLENDER_PATH in your .env file."
        )

    if not BLENDER_SCRIPT.exists():
        return False, (
            f"Blender script not found at: {BLENDER_SCRIPT}\n"
            "Make sure the buildiq-pipeline folder is next to the AI agents folder."
        )

    cmd = [
        str(blender_exe),
        "--background",
        "--python", str(BLENDER_SCRIPT),
        "--",
        "--json", str(json_path),
        "--output", str(glb_path),
    ]

    print(f"  [Blender] Running headless model generation...")

    try:
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)
    except subprocess.TimeoutExpired:
        return False, f"Blender timed out after {timeout} seconds."

    if result.returncode != 0:
        stderr_tail = result.stderr[-2000:] if result.stderr else "(no stderr)"
        print(f"  [Blender] Failed (exit {result.returncode}):\n{stderr_tail}")
        return False, f"Blender exited with code {result.returncode}."

    if not Path(glb_path).exists():
        return False, "Blender finished but no GLB file was created."

    size_kb = Path(glb_path).stat().st_size // 1024
    print(f"  [Blender] GLB ready: {Path(glb_path).name} ({size_kb} KB)")
    return True, ""
