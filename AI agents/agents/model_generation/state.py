"""
BuildIQ — AgentState for the 3D Model Generation Agent

This is the single source of truth for all data that flows between
the nodes in the LangGraph agent. Every node reads from this dict
and returns an updated copy.

Think of it like a shared whiteboard: each node writes its results
here, and the next node reads from it.
"""

from typing import List, Optional, TypedDict


class AgentState(TypedDict):
    """
    All fields that flow through the 3D model generation agent.

    Inputs (set before the graph starts):
      image_path   — the floor plan image to analyze
      job_id       — unique ID for this job (used for file naming)
      blender_exe  — full path to blender.exe on this machine

    Everything else is filled in by the nodes as the graph runs.
    """

    # ── Inputs ────────────────────────────────────────────────────────────────
    image_path: str       # Absolute path to the uploaded floor plan image
    job_id: str           # UUID string, e.g. "a3f7c1d2e4b5..."
    blender_exe: str      # e.g. "C:/Program Files/Blender Foundation/Blender 4.3/blender.exe"

    # ── Derived paths (set by node_initialize) ────────────────────────────────
    json_path: str        # Where the intermediate JSON will be saved
    glb_path: str         # Where the final GLB model will be saved

    # ── Vision output (set by node_analyze_image + node_parse_response) ───────
    raw_gemini_response: Optional[str]   # The exact text Gemini returned (for debugging)
    floor_plan_json: Optional[dict]      # Parsed and validated JSON dict

    # ── Counts (set by node_validate_schema) ──────────────────────────────────
    wall_count: int
    door_count: int
    window_count: int

    # ── Final output (set by node_generate_3d) ────────────────────────────────
    glb_size_kb: int      # Size of the generated GLB file in kilobytes
    success: bool         # True only when the GLB file is created successfully

    # ── Retry / error tracking ────────────────────────────────────────────────
    retry_count: int           # How many Gemini retries have been done (starts at 0)
    max_retries: int           # Maximum allowed retries (always 3)
    last_error: Optional[str]  # Most recent error message
    feedback_hint: Optional[str]  # Extra instruction injected into the next Gemini prompt
    failed_node: Optional[str]    # Name of the node that caused a terminal failure

    # ── Progress log ──────────────────────────────────────────────────────────
    # Each node appends one line here. The server can expose this for progress tracking.
    history: List[str]
