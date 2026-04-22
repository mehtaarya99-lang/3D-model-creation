"""
BuildIQ — FastAPI Server for the 3D Model Generation Agent

This server has the same endpoints as the original buildiq-pipeline server
so the React frontend does not need any changes.

Endpoints:
  GET  /health              — Check server, Blender, and API key status
  POST /analyze             — Run only the Gemini Vision step (returns JSON)
  POST /generate            — Full agent: image → JSON → GLB (returns GLB file)
  GET  /job/{job_id}/history — Get the progress log for a running/completed job

To start this server:
  cd "C:/Users/aryam/Desktop/BuildIQ/AI agents"
  python -m uvicorn server.app:app --port 8001 --reload

Then open: http://localhost:8001/health
"""

import os
import shutil
import sys
import uuid
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse

# ── Setup ──────────────────────────────────────────────────────────────────────
BASE_DIR = Path(__file__).parent.parent   # AI agents/
load_dotenv(BASE_DIR / ".env")

UPLOADS_DIR = BASE_DIR / "uploads"
DATA_DIR    = BASE_DIR / "data"
OUTPUT_DIR  = BASE_DIR / "output"

for d in (UPLOADS_DIR, DATA_DIR, OUTPUT_DIR):
    d.mkdir(exist_ok=True)

# Make sure our packages are importable
sys.path.insert(0, str(BASE_DIR))

# ── Blender detection ──────────────────────────────────────────────────────────
BLENDER_SEARCH_PATHS = [
    r"C:\Program Files\Blender Foundation\Blender 5.1\blender.exe",
    r"C:\Program Files\Blender Foundation\Blender 4.3\blender.exe",
    r"C:\Program Files\Blender Foundation\Blender 4.2\blender.exe",
    r"C:\Program Files\Blender Foundation\Blender 4.1\blender.exe",
    r"C:\Program Files\Blender Foundation\Blender\blender.exe",
]


def find_blender() -> str | None:
    # Check if user set a custom path in .env
    env_path = os.environ.get("BLENDER_PATH")
    if env_path and os.path.exists(env_path):
        return env_path
    # Check standard install locations
    for p in BLENDER_SEARCH_PATHS:
        if os.path.exists(p):
            return p
    # Check if blender is in PATH
    return shutil.which("blender")


BLENDER_EXE = find_blender()

# ── FastAPI app ────────────────────────────────────────────────────────────────
app = FastAPI(
    title="BuildIQ 3D Model Agent",
    description="Floor plan → Gemini Vision (with retry) → Blender → GLB",
    version="3.0.0",
)

# Allow requests from the React frontend (running on port 5173 or 3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["X-Job-Id", "X-Wall-Count", "X-Door-Count", "X-Window-Count", "X-GLB-Size-KB", "X-Retry-Count"],
)

# ── Helpers ────────────────────────────────────────────────────────────────────
ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".gif"}


def save_upload(file: UploadFile, job_id: str) -> Path:
    """Save an uploaded image file and return its path."""
    ext = Path(file.filename).suffix.lower() if file.filename else ".jpg"
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file type '{ext}'. Use JPG, PNG, WEBP, or GIF.",
        )
    dest = UPLOADS_DIR / f"{job_id}{ext}"
    with open(dest, "wb") as f:
        shutil.copyfileobj(file.file, f)
    return dest


# ── In-memory job history store ────────────────────────────────────────────────
# Stores the history list from completed agent runs so /job/{job_id}/history works.
# In production you would use a database, but a dict is fine for local dev.
_job_histories: dict[str, list] = {}


# ── Endpoints ──────────────────────────────────────────────────────────────────

@app.get("/health")
def health():
    """
    Check that the server is running and all dependencies are available.
    Call this first to make sure everything is set up correctly.
    """
    return {
        "status": "ok",
        "agent": "3D Model Generation Agent (LangGraph with retry)",
        "vision_model": "Llama 4 Scout via Groq (free tier, max 3 retries on bad output)",
        "blender_found": BLENDER_EXE is not None,
        "blender_path": BLENDER_EXE or "NOT FOUND — install Blender or set BLENDER_PATH in .env",
        "groq_key_set": bool(os.environ.get("GROQ_API_KEY")),
    }


@app.post("/analyze")
async def analyze(file: UploadFile = File(...)):
    """
    Run only the Gemini Vision step.
    Use this to check what the AI sees in your floor plan before generating a 3D model.

    Returns the extracted JSON with walls, doors, and windows.
    """
    job_id     = uuid.uuid4().hex
    image_path = save_upload(file, job_id)

    try:
        print(f"\n[{job_id}] /analyze — {file.filename}")

        # Import here (lazy import avoids slow startup if packages not installed yet)
        from agents.model_generation.tools import call_gemini_vision
        from agents.model_generation.prompts import SYSTEM_INSTRUCTION, USER_PROMPT
        import json

        raw_text = call_gemini_vision(
            image_path=str(image_path),
            system_instruction=SYSTEM_INSTRUCTION,
            user_prompt=USER_PROMPT,
        )

        # Strip markdown fences if present
        text = raw_text.strip()
        if text.startswith("```"):
            lines = text.split("\n")
            end_idx = -1 if lines[-1].strip() == "```" else len(lines)
            text = "\n".join(lines[1:end_idx]).strip()

        data = json.loads(text)

    except EnvironmentError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=422, detail=str(e))
    finally:
        try:
            if image_path.exists():
                image_path.unlink()
        except PermissionError:
            pass  # Windows may hold the file briefly; it will be cleaned up later

    return {
        "success":      True,
        "job_id":       job_id,
        "wall_count":   len(data.get("walls", [])),
        "door_count":   len(data.get("doors", [])),
        "window_count": len(data.get("windows", [])),
        "data":         data,
    }


@app.post("/generate")
async def generate(file: UploadFile = File(...)):
    """
    Full agent pipeline:
      1. Gemini Vision analyzes the floor plan image → JSON
         (retries up to 3 times if output is invalid)
      2. Blender generates the 3D model → GLB file

    Returns the GLB file as a binary download.
    Processing time: typically 30–90 seconds.
    """
    if not BLENDER_EXE:
        raise HTTPException(
            status_code=503,
            detail=(
                "Blender is not installed or not found. "
                "Install Blender from https://www.blender.org/download/ "
                "or set BLENDER_PATH in your .env file."
            ),
        )

    job_id     = uuid.uuid4().hex
    image_path = save_upload(file, job_id)
    glb_path   = OUTPUT_DIR / f"{job_id}.glb"

    print(f"\n[{job_id}] /generate — {file.filename}")

    try:
        from agents.model_generation.agent import run_agent

        result = run_agent(
            image_path=str(image_path),
            job_id=job_id,
            blender_exe=BLENDER_EXE,
        )

        # Save the progress log so /job/{job_id}/history can return it
        _job_histories[job_id] = result.get("history", [])

        # Check if the agent succeeded
        if not result.get("success"):
            failed_at = result.get("failed_node", "unknown")
            error     = result.get("last_error", "Unknown error")
            retries   = result.get("retry_count", 0)
            raise HTTPException(
                status_code=500,
                detail=(
                    f"Agent failed at [{failed_at}]: {error} "
                    f"(tried {retries} Gemini retry attempt(s))"
                ),
            )

        if not glb_path.exists():
            raise HTTPException(status_code=500, detail="GLB file was not created.")

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        # Clean up the uploaded image (keep GLB for download)
        if image_path.exists():
            image_path.unlink()

    return FileResponse(
        path=str(glb_path),
        media_type="model/gltf-binary",
        filename="model.glb",
        headers={
            "X-Job-Id":       job_id,
            "X-Wall-Count":   str(result.get("wall_count", 0)),
            "X-Door-Count":   str(result.get("door_count", 0)),
            "X-Window-Count": str(result.get("window_count", 0)),
            "X-GLB-Size-KB":  str(result.get("glb_size_kb", 0)),
            "X-Retry-Count":  str(result.get("retry_count", 0)),
        },
    )


@app.get("/job/{job_id}/history")
def job_history(job_id: str):
    """
    Get the progress log for a completed job.

    Returns a list of strings showing what happened at each step.
    Useful for debugging or showing progress to the user.
    """
    history = _job_histories.get(job_id)
    if history is None:
        raise HTTPException(status_code=404, detail=f"Job '{job_id}' not found.")
    return {"job_id": job_id, "history": history}


