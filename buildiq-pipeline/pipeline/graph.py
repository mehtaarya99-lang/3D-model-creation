"""
BuildIQ — LangGraph Pipeline
Defines a StateGraph where each step of the floor-plan-to-GLB pipeline
is a separate node. This makes it trivial to add new agents later
(quality checker, material applier, multi-view analyzer, etc.)

Current graph:
  analyze_image → validate_json → generate_3d → END

Future agents (just add nodes and edges):
  - retry_analysis     : re-run Gemini if JSON looks wrong
  - apply_materials    : add colors/textures via another AI call
  - quality_check      : verify GLB loads correctly
  - multi_view_agent   : combine multiple floor plan images
  - notify_agent       : send webhook when complete
"""

import json
import os
import subprocess
import sys
from pathlib import Path
from typing import Optional, TypedDict

from langgraph.graph import END, StateGraph

# Resolve paths relative to this file's location (pipeline/)
PIPELINE_DIR = Path(__file__).parent
BASE_DIR = PIPELINE_DIR.parent
AI_DIR = BASE_DIR / "ai"
BLENDER_SCRIPT = BASE_DIR / "blender" / "generate_model.py"

# Add the ai/ directory to Python path so we can import image_to_json
sys.path.insert(0, str(AI_DIR))


# ---------------------------------------------------------------------------
# Pipeline State
# Every node reads from and writes to this shared state dict.
# ---------------------------------------------------------------------------
class PipelineState(TypedDict):
    """Shared state passed between all pipeline nodes."""

    # Inputs (set before graph starts)
    image_path: str       # Absolute path to the uploaded floor plan image
    json_path: str        # Where to save the extracted JSON
    glb_path: str         # Where to save the final GLB file
    blender_exe: str      # Path to blender.exe

    # Outputs (filled in by nodes)
    floor_plan_json: Optional[dict]   # Extracted by analyze_image
    wall_count: int
    door_count: int
    window_count: int
    glb_size_kb: int                  # Filled after generate_3d

    # Error tracking
    error: Optional[str]
    failed_node: Optional[str]


# ---------------------------------------------------------------------------
# Node 1: analyze_image
# Calls Gemini Vision and extracts structured JSON from the floor plan image.
# Future: swap this node for a local LLaVA model, or add a retry node after.
# ---------------------------------------------------------------------------
def analyze_image(state: PipelineState) -> PipelineState:
    print("[Node 1/3] Analyzing floor plan with Gemini Vision...")

    try:
        from image_to_json import extract_floor_plan
        data = extract_floor_plan(state["image_path"])

        # Save JSON to disk so the Blender node can read it
        with open(state["json_path"], "w") as f:
            json.dump(data, f, indent=2)

        return {
            **state,
            "floor_plan_json": data,
            "wall_count": len(data["walls"]),
            "door_count": len(data["doors"]),
            "window_count": len(data["windows"]),
            "error": None,
            "failed_node": None,
        }

    except Exception as e:
        return {**state, "error": str(e), "failed_node": "analyze_image"}


# ---------------------------------------------------------------------------
# Node 2: validate_json
# Checks the extracted JSON and fills in any missing defaults.
# Future: add a correction agent here that re-prompts Gemini with feedback.
# ---------------------------------------------------------------------------
def validate_json(state: PipelineState) -> PipelineState:
    if state.get("error"):
        return state  # Pass through if a previous node already failed

    print("[Node 2/3] Validating extracted JSON...")

    data = state["floor_plan_json"]

    # Ensure all walls have required fields (fill defaults if missing)
    for wall in data.get("walls", []):
        wall.setdefault("thickness", 0.2)
        wall.setdefault("height", data.get("floor_plan", {}).get("wall_height", 3.0))

    # Ensure all doors and windows have sill_height
    for door in data.get("doors", []):
        door.setdefault("sill_height", 0.0)

    for window in data.get("windows", []):
        window.setdefault("sill_height", 0.9)

    # Remove doors/windows that reference non-existent walls (prevents Blender crash)
    wall_ids = {w["id"] for w in data.get("walls", [])}

    valid_doors = [d for d in data.get("doors", []) if d.get("wall_id") in wall_ids]
    invalid_doors = len(data.get("doors", [])) - len(valid_doors)
    if invalid_doors:
        print(f"  Warning: removed {invalid_doors} door(s) with unknown wall references")

    valid_windows = [w for w in data.get("windows", []) if w.get("wall_id") in wall_ids]
    invalid_windows = len(data.get("windows", [])) - len(valid_windows)
    if invalid_windows:
        print(f"  Warning: removed {invalid_windows} window(s) with unknown wall references")

    data["doors"] = valid_doors
    data["windows"] = valid_windows

    # Write the cleaned JSON back to disk
    with open(state["json_path"], "w") as f:
        json.dump(data, f, indent=2)

    print(f"  Validation passed: {len(data['walls'])} walls, "
          f"{len(valid_doors)} doors, {len(valid_windows)} windows")

    return {
        **state,
        "floor_plan_json": data,
        "door_count": len(valid_doors),
        "window_count": len(valid_windows),
    }


# ---------------------------------------------------------------------------
# Node 3: generate_3d
# Runs Blender in headless mode to build the 3D model and export GLB.
# Future: add a parallel "apply_materials" node, or a "optimize_glb" node after.
# ---------------------------------------------------------------------------
def generate_3d(state: PipelineState) -> PipelineState:
    if state.get("error"):
        return state  # Pass through if a previous node already failed

    print("[Node 3/3] Generating 3D model in Blender...")

    blender_exe = state.get("blender_exe")
    if not blender_exe or not Path(blender_exe).exists():
        return {
            **state,
            "error": (
                "Blender not found. Install Blender and set BLENDER_PATH in your .env file, "
                "or verify the path in run_server.bat."
            ),
            "failed_node": "generate_3d",
        }

    cmd = [
        blender_exe,
        "--background",
        "--python", str(BLENDER_SCRIPT),
        "--",
        "--json", state["json_path"],
        "--output", state["glb_path"],
    ]

    try:
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
    except subprocess.TimeoutExpired:
        return {
            **state,
            "error": "Blender timed out after 120 seconds. Floor plan may be too complex.",
            "failed_node": "generate_3d",
        }

    if result.returncode != 0:
        print("--- Blender stderr ---")
        print(result.stderr[-2000:])
        return {
            **state,
            "error": f"Blender failed (exit code {result.returncode}). Check server logs.",
            "failed_node": "generate_3d",
        }

    glb = Path(state["glb_path"])
    if not glb.exists():
        return {
            **state,
            "error": "Blender exited successfully but no GLB file was created.",
            "failed_node": "generate_3d",
        }

    size_kb = glb.stat().st_size // 1024
    print(f"  GLB ready: {glb.name} ({size_kb} KB)")

    return {**state, "glb_size_kb": size_kb, "error": None}


# ---------------------------------------------------------------------------
# Routing: stop the graph early if any node set an error
# ---------------------------------------------------------------------------
def route_after_analyze(state: PipelineState) -> str:
    return "error" if state.get("error") else "validate_json"


def route_after_validate(state: PipelineState) -> str:
    return "error" if state.get("error") else "generate_3d"


# ---------------------------------------------------------------------------
# Build the graph
# ---------------------------------------------------------------------------
def build_pipeline() -> StateGraph:
    """
    Construct and compile the LangGraph pipeline.

    Returns a compiled graph ready to invoke with .invoke(state).

    To add a new agent in the future:
      1. Write a new node function (same signature: state → state)
      2. graph.add_node("your_node", your_function)
      3. graph.add_edge("generate_3d", "your_node")
      4. graph.add_edge("your_node", END)
    """
    graph = StateGraph(PipelineState)

    # Register nodes
    graph.add_node("analyze_image", analyze_image)
    graph.add_node("validate_json", validate_json)
    graph.add_node("generate_3d", generate_3d)

    # Entry point
    graph.set_entry_point("analyze_image")

    # Edges with error routing
    graph.add_conditional_edges(
        "analyze_image",
        route_after_analyze,
        {"validate_json": "validate_json", "error": END},
    )
    graph.add_conditional_edges(
        "validate_json",
        route_after_validate,
        {"generate_3d": "generate_3d", "error": END},
    )
    graph.add_edge("generate_3d", END)

    return graph.compile()


# Singleton — compiled once at import, reused for all requests
pipeline = build_pipeline()
