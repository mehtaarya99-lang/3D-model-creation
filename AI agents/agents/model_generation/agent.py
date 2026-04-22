"""
BuildIQ — 3D Model Generation Agent

This file wires all the nodes together into a LangGraph agent
and exposes a single clean function: run_agent()

How to use:
    from agents.model_generation.agent import run_agent

    result = run_agent(
        image_path="C:/path/to/floorplan.jpg",
        job_id="abc123",
        blender_exe="C:/Program Files/Blender Foundation/Blender 4.3/blender.exe",
    )

    if result["success"]:
        print(f"GLB saved to: {result['glb_path']}")
    else:
        print(f"Failed: {result['last_error']}")
        print(f"Progress log: {result['history']}")

Agent flow:
    initialize → analyze_image → parse_response
                      ↑               ↓
                      |       [OK] validate_schema
                      |               ↓
                      |       [OK] generate_3d → handle_success → END
                      |               ↓
                      +-- retry_decision ←── [FAIL: parse or validate]
                               ↓ (> max_retries)
                          handle_error → END
"""

import uuid

from langgraph.graph import END, StateGraph

from .nodes import (
    node_analyze_image,
    node_generate_3d,
    node_handle_error,
    node_handle_success,
    node_initialize,
    node_parse_response,
    node_retry_decision,
    node_validate_schema,
    route_after_generate,
    route_after_parse,
    route_after_retry,
    route_after_validate,
)
from .state import AgentState


def build_agent():
    """
    Construct and compile the LangGraph agent.

    Returns a compiled graph that can be called with .invoke(state).

    To add a new step in the future (e.g. "apply materials"):
      1. Write a new node function in nodes.py
      2. graph.add_node("apply_materials", node_apply_materials)
      3. Replace the edge from generate_3d → handle_success with:
         graph.add_edge("generate_3d", "apply_materials")
         graph.add_edge("apply_materials", "handle_success")
    """
    graph = StateGraph(AgentState)

    # ── Register all nodes ───────────────────────────────────────────────────
    graph.add_node("initialize",      node_initialize)
    graph.add_node("analyze_image",   node_analyze_image)
    graph.add_node("parse_response",  node_parse_response)
    graph.add_node("validate_schema", node_validate_schema)
    graph.add_node("retry_decision",  node_retry_decision)
    graph.add_node("generate_3d",     node_generate_3d)
    graph.add_node("handle_success",  node_handle_success)
    graph.add_node("handle_error",    node_handle_error)

    # ── Entry point ──────────────────────────────────────────────────────────
    graph.set_entry_point("initialize")

    # ── Fixed edges (always go to the next node) ─────────────────────────────
    graph.add_edge("initialize",     "analyze_image")
    graph.add_edge("analyze_image",  "parse_response")
    graph.add_edge("handle_success", END)
    graph.add_edge("handle_error",   END)

    # ── Conditional edges (routing depends on node outcome) ──────────────────
    graph.add_conditional_edges(
        "parse_response",
        route_after_parse,
        {
            "validate_schema": "validate_schema",
            "retry_decision":  "retry_decision",
            "handle_error":    "handle_error",
        },
    )

    graph.add_conditional_edges(
        "validate_schema",
        route_after_validate,
        {
            "generate_3d":    "generate_3d",
            "retry_decision": "retry_decision",
        },
    )

    graph.add_conditional_edges(
        "retry_decision",
        route_after_retry,
        {
            "analyze_image": "analyze_image",
            "handle_error":  "handle_error",
        },
    )

    graph.add_conditional_edges(
        "generate_3d",
        route_after_generate,
        {
            "handle_success": "handle_success",
            "handle_error":   "handle_error",
        },
    )

    return graph.compile()


# ── Compiled agent singleton ──────────────────────────────────────────────────
# Built once at import time, reused for every request.
_agent = build_agent()


def run_agent(image_path: str, job_id: str, blender_exe: str) -> AgentState:
    """
    Run the 3D model generation agent on a floor plan image.

    This is the main entry point. Call this from the FastAPI server
    or from any other part of the system.

    Args:
        image_path:  Absolute path to the floor plan image (JPG, PNG, WEBP)
        job_id:      Unique ID for this job. Used for naming intermediate files.
                     Generate one with: import uuid; job_id = uuid.uuid4().hex
        blender_exe: Absolute path to blender.exe on this machine.

    Returns:
        The final AgentState dict. Key fields to check:
          result["success"]    — True if GLB was created
          result["glb_path"]   — where the GLB file is
          result["last_error"] — what went wrong (if success is False)
          result["history"]    — list of log lines showing what happened
          result["retry_count"]— how many Gemini retries were needed

    Example:
        result = run_agent("C:/uploads/plan.jpg", "abc123", "C:/Blender/blender.exe")
        if result["success"]:
            # send result["glb_path"] to the frontend
            pass
    """
    initial_state: AgentState = {
        # Required inputs
        "image_path":           image_path,
        "job_id":               job_id,
        "blender_exe":          blender_exe,

        # Paths are set by node_initialize — leave empty here
        "json_path":            "",
        "glb_path":             "",

        # Vision output — filled in by nodes
        "raw_gemini_response":  None,
        "floor_plan_json":      None,

        # Counts — filled in by node_validate_schema
        "wall_count":           0,
        "door_count":           0,
        "window_count":         0,

        # Output — filled in by node_generate_3d
        "glb_size_kb":          0,
        "success":              False,

        # Retry tracking — initialized by node_initialize
        "retry_count":          0,
        "max_retries":          3,
        "last_error":           None,
        "feedback_hint":        None,
        "failed_node":          None,

        # Progress log
        "history":              [],
    }

    return _agent.invoke(initial_state)
