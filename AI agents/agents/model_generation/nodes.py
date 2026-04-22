"""
BuildIQ — Nodes for the 3D Model Generation Agent

Each function here is one "step" in the LangGraph agent.

How nodes work:
  - Input:  the current AgentState (a dict with all fields)
  - Output: an updated AgentState (always use {**state, "field": new_value})
  - NEVER modify the state dict in place — always return a new copy

The 8 nodes in order:
  1. node_initialize      — set up file paths and defaults
  2. node_analyze_image   — call Gemini Vision, get raw text
  3. node_parse_response  — try to parse that text as JSON
  4. node_validate_schema — check JSON has the right structure
  5. node_retry_decision  — decide whether to retry or give up
  6. node_generate_3d     — run Blender to make the GLB
  7. node_handle_success  — mark job as done successfully
  8. node_handle_error    — mark job as failed

The 4 routing functions decide which node to go to next:
  route_after_parse
  route_after_validate
  route_after_retry
  route_after_generate
"""

import json
from pathlib import Path

from .prompts import SYSTEM_INSTRUCTION, USER_PROMPT, build_retry_prompt
from .state import AgentState
from .tools import call_gemini_vision, run_blender


# ── Node 1: Initialize ─────────────────────────────────────────────────────────

def node_initialize(state: AgentState) -> AgentState:
    """
    Set up file paths for this job and initialize all defaults.

    This runs first, before any Gemini or Blender calls.
    It uses the job_id to create unique file names so multiple
    jobs don't overwrite each other.
    """
    job_id = state["job_id"]

    # Work out where files go (next to the AI agents folder)
    base_dir = Path(__file__).parent.parent.parent  # AI agents/
    data_dir   = base_dir / "data"
    output_dir = base_dir / "output"

    # Create the folders if they don't exist yet
    data_dir.mkdir(exist_ok=True)
    output_dir.mkdir(exist_ok=True)

    json_path = str(data_dir   / f"{job_id}.json")
    glb_path  = str(output_dir / f"{job_id}.glb")

    # Clean up any leftover files from a previous failed run with this ID
    for p in (Path(json_path), Path(glb_path)):
        if p.exists():
            p.unlink()

    print(f"\n[Agent] Job {job_id} started")
    print(f"[Agent] Image: {state['image_path']}")

    return {
        **state,
        "json_path":            json_path,
        "glb_path":             glb_path,
        "raw_gemini_response":  None,
        "floor_plan_json":      None,
        "wall_count":           0,
        "door_count":           0,
        "window_count":         0,
        "glb_size_kb":          0,
        "success":              False,
        "retry_count":          0,
        "max_retries":          3,
        "last_error":           None,
        "feedback_hint":        None,
        "failed_node":          None,
        "history":              [f"Job {job_id} initialized"],
    }


# ── Node 2: Analyze Image ──────────────────────────────────────────────────────

def node_analyze_image(state: AgentState) -> AgentState:
    """
    Send the floor plan image to Gemini Vision and get raw text back.

    On retry attempts, a feedback_hint is added to the prompt so Gemini
    knows what went wrong and can correct its output.

    This node does NOT parse the response — that is node_parse_response's job.
    """
    retry_count = state["retry_count"]

    if retry_count == 0:
        print(f"\n[Node 2] Analyzing floor plan with Gemini Vision...")
        user_prompt = USER_PROMPT
    else:
        print(f"\n[Node 2] Retry {retry_count}/{state['max_retries']} — re-analyzing with feedback...")
        # Use the feedback hint built by node_retry_decision to correct Gemini
        user_prompt = state.get("feedback_hint") or USER_PROMPT

    try:
        raw_text = call_gemini_vision(
            image_path=state["image_path"],
            system_instruction=SYSTEM_INSTRUCTION,
            user_prompt=user_prompt,
        )
        history = state["history"] + [f"Gemini called (attempt {retry_count + 1})"]
        return {
            **state,
            "raw_gemini_response": raw_text,
            "last_error":          None,   # Clear any previous error — Gemini call succeeded
            "history":             history,
        }

    except Exception as e:
        # The Gemini API itself failed (network error, quota, bad key, etc.)
        # This is a terminal error — we don't retry API failures, only bad responses.
        history = state["history"] + [f"Gemini API error: {e}"]
        return {
            **state,
            "raw_gemini_response": None,
            "last_error":          str(e),
            "failed_node":         "analyze_image",
            "history":             history,
        }


# ── Node 3: Parse Response ─────────────────────────────────────────────────────

def node_parse_response(state: AgentState) -> AgentState:
    """
    Try to parse Gemini's raw text response as JSON.

    Gemini sometimes wraps JSON in markdown code fences (``` json ... ```)
    even when told not to. We strip those before parsing.

    Sets floor_plan_json on success, or last_error on failure.
    """
    # If analyze_image already failed (API error), pass through
    if state.get("failed_node") == "analyze_image":
        return state

    raw_text = state.get("raw_gemini_response") or ""

    print(f"\n[Node 3] Parsing Gemini response...")

    # Strip accidental markdown fences (e.g. ```json ... ```)
    text = raw_text.strip()
    if text.startswith("```"):
        lines = text.split("\n")
        end_idx = -1 if lines[-1].strip() == "```" else len(lines)
        text = "\n".join(lines[1:end_idx]).strip()

    # Try to parse as JSON
    try:
        data = json.loads(text)
        print(f"  JSON parsed successfully")
        history = state["history"] + ["JSON parsed successfully"]
        return {
            **state,
            "floor_plan_json": data,
            "last_error":      None,
            "history":         history,
        }

    except json.JSONDecodeError as e:
        error_msg = f"JSON parse failed: {e}"
        print(f"  {error_msg}")
        print(f"  Gemini said (first 500 chars): {raw_text[:500]}")
        history = state["history"] + [error_msg]
        return {
            **state,
            "floor_plan_json": None,
            "last_error":      error_msg,
            "history":         history,
        }


# ── Node 4: Validate Schema ────────────────────────────────────────────────────

def node_validate_schema(state: AgentState) -> AgentState:
    """
    Check that the parsed JSON has the right structure for Blender.

    Steps:
    1. Check all 4 required top-level keys exist
    2. Check walls list is not empty
    3. Fill in default values for missing fields (thickness, height, sill_height)
    4. Remove doors/windows that reference walls that don't exist

    On success: writes the cleaned JSON to disk (json_path).
    On failure: sets last_error so the retry loop can kick in.
    """
    print(f"\n[Node 4] Validating JSON schema...")

    data = state.get("floor_plan_json", {})

    # ── Check 1: Required top-level keys ─────────────────────────────────────
    required_keys = ["floor_plan", "walls", "doors", "windows"]
    missing = [k for k in required_keys if k not in data]
    if missing:
        error_msg = f"JSON missing required keys: {missing}"
        print(f"  {error_msg}")
        history = state["history"] + [error_msg]
        return {
            **state,
            "floor_plan_json": None,   # Clear so retry_decision knows to retry
            "last_error":      error_msg,
            "history":         history,
        }

    # ── Check 2: Walls list must not be empty ─────────────────────────────────
    if not data.get("walls"):
        error_msg = "JSON has an empty walls list — no geometry to generate"
        print(f"  {error_msg}")
        history = state["history"] + [error_msg]
        return {
            **state,
            "floor_plan_json": None,
            "last_error":      error_msg,
            "history":         history,
        }

    # ── Fill defaults ─────────────────────────────────────────────────────────
    default_height = data.get("floor_plan", {}).get("wall_height", 3.0)

    for wall in data["walls"]:
        wall.setdefault("thickness", 0.2)
        wall.setdefault("height", default_height)

    for door in data.get("doors", []):
        door.setdefault("sill_height", 0.0)

    for window in data.get("windows", []):
        window.setdefault("sill_height", 0.9)

    # ── Remove orphaned doors/windows ─────────────────────────────────────────
    wall_ids = {w["id"] for w in data["walls"]}

    valid_doors = [d for d in data.get("doors", []) if d.get("wall_id") in wall_ids]
    removed_doors = len(data.get("doors", [])) - len(valid_doors)
    if removed_doors:
        print(f"  Warning: removed {removed_doors} door(s) with invalid wall references")

    valid_windows = [w for w in data.get("windows", []) if w.get("wall_id") in wall_ids]
    removed_windows = len(data.get("windows", [])) - len(valid_windows)
    if removed_windows:
        print(f"  Warning: removed {removed_windows} window(s) with invalid wall references")

    data["doors"]   = valid_doors
    data["windows"] = valid_windows

    # ── Write cleaned JSON to disk ────────────────────────────────────────────
    with open(state["json_path"], "w") as f:
        json.dump(data, f, indent=2)

    wall_count   = len(data["walls"])
    door_count   = len(valid_doors)
    window_count = len(valid_windows)

    print(f"  Validation passed: {wall_count} walls, {door_count} doors, {window_count} windows")
    history = state["history"] + [
        f"Validation passed: {wall_count} walls, {door_count} doors, {window_count} windows"
    ]

    return {
        **state,
        "floor_plan_json": data,
        "wall_count":      wall_count,
        "door_count":      door_count,
        "window_count":    window_count,
        "last_error":      None,
        "history":         history,
    }


# ── Node 5: Retry Decision ─────────────────────────────────────────────────────

def node_retry_decision(state: AgentState) -> AgentState:
    """
    Decide what feedback to give Gemini on the next attempt.

    This node:
    1. Increments the retry counter
    2. Looks at last_error to figure out what went wrong
    3. Builds a feedback_hint — a specific correction message for Gemini

    The routing function route_after_retry then decides whether to
    go back to analyze_image (if retries remain) or give up.

    This node does NOT call Gemini — it only prepares the next prompt.
    """
    new_retry_count = state["retry_count"] + 1
    last_error = state.get("last_error", "")

    print(f"\n[Node 5] Retry decision — attempt {new_retry_count}/{state['max_retries']}")
    print(f"  Last error: {last_error}")

    # Build a feedback hint based on the type of error
    if "parse failed" in last_error or "not valid JSON" in last_error:
        hint_key = "json_parse_error"
        missing_keys = None
    elif "missing required keys" in last_error:
        hint_key = "missing_keys"
        # Extract the key names from the error message if possible
        try:
            # The error message contains the list, e.g. "['walls', 'doors']"
            start = last_error.index("[")
            end   = last_error.index("]") + 1
            missing_keys = eval(last_error[start:end])   # safe: only list of strings
        except Exception:
            missing_keys = ["walls", "doors", "windows"]
    elif "empty walls" in last_error:
        hint_key = "empty_walls"
        missing_keys = None
    else:
        # Generic fallback: treat it as a JSON parse error
        hint_key = "json_parse_error"
        missing_keys = None

    feedback_hint = build_retry_prompt(hint_key, missing_keys=missing_keys)

    history = state["history"] + [
        f"Retry {new_retry_count}/{state['max_retries']}: {last_error[:80]}"
    ]

    return {
        **state,
        "retry_count":  new_retry_count,
        "feedback_hint": feedback_hint,
        "history":      history,
    }


# ── Node 6: Generate 3D ────────────────────────────────────────────────────────

def node_generate_3d(state: AgentState) -> AgentState:
    """
    Run Blender in headless mode to generate the GLB file from JSON.

    This is the longest-running step (typically 15-60 seconds).
    Blender failures are NOT retried — if Blender fails, it usually means
    the JSON geometry is degenerate (e.g. zero-length walls) and re-analyzing
    the image won't fix it.
    """
    print(f"\n[Node 6] Generating 3D model in Blender...")

    success, error_msg = run_blender(
        blender_exe=state["blender_exe"],
        json_path=state["json_path"],
        glb_path=state["glb_path"],
    )

    if not success:
        history = state["history"] + [f"Blender failed: {error_msg[:80]}"]
        return {
            **state,
            "last_error":  error_msg,
            "failed_node": "generate_3d",
            "history":     history,
        }

    glb_size_kb = Path(state["glb_path"]).stat().st_size // 1024
    history = state["history"] + [f"GLB generated: {glb_size_kb} KB"]

    return {
        **state,
        "glb_size_kb": glb_size_kb,
        "last_error":  None,
        "history":     history,
    }


# ── Node 7: Handle Success ─────────────────────────────────────────────────────

def node_handle_success(state: AgentState) -> AgentState:
    """Mark the job as successfully completed."""
    print(f"\n[Agent] SUCCESS — GLB ready: {state['glb_path']} ({state['glb_size_kb']} KB)")
    history = state["history"] + [
        f"SUCCESS: {state['wall_count']} walls, {state['door_count']} doors, "
        f"{state['window_count']} windows → {state['glb_size_kb']} KB GLB"
    ]
    return {**state, "success": True, "history": history}


# ── Node 8: Handle Error ───────────────────────────────────────────────────────

def node_handle_error(state: AgentState) -> AgentState:
    """Mark the job as failed and log the final error."""
    failed_at = state.get("failed_node", "unknown")
    error     = state.get("last_error", "Unknown error")
    retry_count = state["retry_count"]

    print(f"\n[Agent] FAILED at [{failed_at}]: {error}")
    if retry_count > 0:
        print(f"[Agent] Tried {retry_count} time(s) with feedback corrections")

    history = state["history"] + [f"FAILED at [{failed_at}]: {error[:120]}"]

    return {**state, "success": False, "failed_node": failed_at, "history": history}


# ── Routing functions ──────────────────────────────────────────────────────────
# These are called by LangGraph after each node to decide where to go next.
# They return a string key that maps to the next node name.

def route_after_parse(state: AgentState) -> str:
    """After parsing: go to validate if OK, else retry."""
    # If analyze_image had an API error (not a parse error), go straight to handle_error
    if state.get("failed_node") == "analyze_image":
        return "handle_error"
    # If parse succeeded, validate the schema
    if state.get("floor_plan_json") is not None:
        return "validate_schema"
    # Parse failed — try again
    return "retry_decision"


def route_after_validate(state: AgentState) -> str:
    """After validation: go to Blender if OK, else retry."""
    if state.get("last_error"):
        return "retry_decision"
    return "generate_3d"


def route_after_retry(state: AgentState) -> str:
    """After retry decision: go back to Gemini if retries remain, else give up."""
    if state["retry_count"] <= state["max_retries"]:
        return "analyze_image"
    return "handle_error"


def route_after_generate(state: AgentState) -> str:
    """After Blender: success or failure."""
    if state.get("last_error"):
        return "handle_error"
    return "handle_success"
