"""
BuildIQ — FastAPI Server
Runs the LangGraph pipeline: image → Gemini Vision → JSON → Blender → GLB

Endpoints:
  GET  /health    — Check server + Blender availability
  POST /analyze   — Extract floor plan JSON only (debug)
  POST /generate  — Full pipeline, returns GLB file
"""

import json
import os
import shutil
import sys
import uuid
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse

load_dotenv()

# ---------------------------------------------------------------------------
# Paths
# ---------------------------------------------------------------------------
BASE_DIR = Path(__file__).parent
UPLOADS_DIR = BASE_DIR / "uploads"
DATA_DIR    = BASE_DIR / "data"
OUTPUT_DIR  = BASE_DIR / "output"

for d in (UPLOADS_DIR, DATA_DIR, OUTPUT_DIR):
    d.mkdir(exist_ok=True)

# Add subdirectories to path so imports resolve correctly
sys.path.insert(0, str(BASE_DIR / "ai"))
sys.path.insert(0, str(BASE_DIR))

# ---------------------------------------------------------------------------
# Blender detection
# ---------------------------------------------------------------------------
BLENDER_SEARCH_PATHS = [
    r"C:\Program Files\Blender Foundation\Blender 5.1\blender.exe",
    r"C:\Program Files\Blender Foundation\Blender 4.3\blender.exe",
    r"C:\Program Files\Blender Foundation\Blender 4.2\blender.exe",
    r"C:\Program Files\Blender Foundation\Blender 4.1\blender.exe",
    r"C:\Program Files\Blender Foundation\Blender\blender.exe",
]


def find_blender() -> str | None:
    env = os.environ.get("BLENDER_PATH")
    if env and os.path.exists(env):
        return env
    for p in BLENDER_SEARCH_PATHS:
        if os.path.exists(p):
            return p
    return shutil.which("blender")


BLENDER_EXE = find_blender()

# ---------------------------------------------------------------------------
# FastAPI app
# ---------------------------------------------------------------------------
app = FastAPI(
    title="BuildIQ 3D Pipeline",
    description="Floor plan → Gemini Vision → LangGraph → Blender → GLB",
    version="2.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------
ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".gif"}


def save_upload(file: UploadFile, job_id: str) -> Path:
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


# ---------------------------------------------------------------------------
# Endpoints
# ---------------------------------------------------------------------------

@app.get("/health")
def health():
    """Check server, Blender, and API key status."""
    return {
        "status": "ok",
        "pipeline": "LangGraph (analyze → validate → generate_3d)",
        "vision_model": "gemini-1.5-flash (free tier)",
        "blender_found": BLENDER_EXE is not None,
        "blender_path": BLENDER_EXE or "not found — install Blender or set BLENDER_PATH in .env",
        "gemini_key_set": bool(os.environ.get("GEMINI_API_KEY")),
    }


@app.post("/analyze")
async def analyze(file: UploadFile = File(...)):
    """
    Run only the AI step: extract JSON from a floor plan image.
    Useful for checking what Gemini sees before generating a 3D model.
    """
    job_id = uuid.uuid4().hex
    image_path = save_upload(file, job_id)

    try:
        print(f"\n[{job_id}] /analyze — {file.filename}")
        from image_to_json import extract_floor_plan
        data = extract_floor_plan(str(image_path))
    except EnvironmentError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except ValueError as e:
        raise HTTPException(status_code=422, detail=str(e))
    finally:
        if image_path.exists():
            image_path.unlink()

    return {
        "success": True,
        "job_id": job_id,
        "wall_count":   len(data["walls"]),
        "door_count":   len(data["doors"]),
        "window_count": len(data["windows"]),
        "data": data,
    }


@app.post("/generate")
async def generate(file: UploadFile = File(...)):
    """
    Full pipeline via LangGraph:
      1. analyze_image  — Gemini Vision → JSON
      2. validate_json  — clean and validate
      3. generate_3d    — Blender headless → GLB

    Returns the GLB file as a binary download.
    Processing time: ~30–90 seconds.
    """
    if not BLENDER_EXE:
        raise HTTPException(
            status_code=503,
            detail="Blender is not installed or not found. Set BLENDER_PATH in your .env file.",
        )

    job_id = uuid.uuid4().hex
    image_path = save_upload(file, job_id)
    json_path  = DATA_DIR   / f"{job_id}.json"
    glb_path   = OUTPUT_DIR / f"{job_id}.glb"

    print(f"\n[{job_id}] /generate — {file.filename}")
    print(f"  Running LangGraph pipeline...")

    try:
        # Import the compiled pipeline (lazy — avoids loading at startup)
        from pipeline.graph import pipeline

        initial_state = {
            "image_path":      str(image_path),
            "json_path":       str(json_path),
            "glb_path":        str(glb_path),
            "blender_exe":     BLENDER_EXE,
            "floor_plan_json": None,
            "wall_count":      0,
            "door_count":      0,
            "window_count":    0,
            "glb_size_kb":     0,
            "error":           None,
            "failed_node":     None,
        }

        final_state = pipeline.invoke(initial_state)

        # Check if any node reported an error
        if final_state.get("error"):
            node = final_state.get("failed_node", "unknown")
            raise HTTPException(
                status_code=500,
                detail=f"Pipeline failed at [{node}]: {final_state['error']}",
            )

        if not glb_path.exists():
            raise HTTPException(status_code=500, detail="GLB file was not created.")

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        # Clean up temporary files; keep the GLB for the FileResponse
        for p in (image_path, json_path):
            if p.exists():
                p.unlink()

    return FileResponse(
        path=str(glb_path),
        media_type="model/gltf-binary",
        filename="model.glb",
        headers={
            "X-Job-Id":       job_id,
            "X-Wall-Count":   str(final_state.get("wall_count", 0)),
            "X-Door-Count":   str(final_state.get("door_count", 0)),
            "X-Window-Count": str(final_state.get("window_count", 0)),
            "X-GLB-Size-KB":  str(final_state.get("glb_size_kb", 0)),
        },
    )
