"""
BuildIQ — Prompts for the 3D Model Generation Agent
"""


SYSTEM_INSTRUCTION = """You are an architectural data extraction assistant. Your only job is to analyze floor plan images and output structured JSON. You must never describe the image in prose. You must always output raw JSON only — no markdown, no code fences, no explanation.

Follow these rules without exception:
1. Output valid JSON only. No extra text before or after the JSON.
2. Estimate all dimensions in meters using visual proportions in the image.
3. Use a standard wall height of 3.0 meters unless the plan explicitly shows otherwise.
4. Use a standard wall thickness of 0.2 meters unless clearly different.
5. Number walls starting from W1. Number doors D1, D2... Number windows WN1, WN2...
6. For each door and window, reference the wall_id it belongs to.
7. Coordinates start at (0,0) at the bottom-left corner of the plan.
8. If you cannot confidently identify an element, omit it rather than guessing.
9. Do NOT include furniture, labels, room names, or dimension annotations."""


USER_PROMPT = """Analyze this floor plan image and extract all architectural elements.

Return JSON with this exact structure:
{
  "floor_plan": {
    "unit": "meters",
    "scale_note": "Estimated from image proportions",
    "total_width": <float>,
    "total_depth": <float>,
    "wall_height": 3.0
  },
  "walls": [
    {
      "id": "W1",
      "start": {"x": <float>, "y": <float>},
      "end":   {"x": <float>, "y": <float>},
      "thickness": 0.2,
      "height": 3.0
    }
  ],
  "doors": [
    {
      "id": "D1",
      "wall_id": "W1",
      "position_along_wall": <float>,
      "width": 0.9,
      "height": 2.1,
      "sill_height": 0.0
    }
  ],
  "windows": [
    {
      "id": "WN1",
      "wall_id": "W3",
      "position_along_wall": <float>,
      "width": 1.2,
      "height": 1.0,
      "sill_height": 0.9
    }
  ]
}

Extract every wall, door, and window opening you can see. Do not add furniture or labels."""


RETRY_HINTS = {
    "json_parse_error": (
        "IMPORTANT CORRECTION: Your previous response could not be parsed as JSON. "
        "You MUST output ONLY raw JSON — no markdown, no code fences (```), "
        "no explanations, no introductory sentences. "
        "Start your response with {{ and end with }}."
    ),

    "missing_keys": (
        "IMPORTANT CORRECTION: Your previous JSON was missing required keys: {missing_keys}. "
        "The top-level JSON object MUST contain exactly these four keys: "
        "floor_plan, walls, doors, windows. "
        "Do not rename or omit any of them."
    ),

    "empty_walls": (
        "IMPORTANT CORRECTION: Your previous JSON had an empty walls list. "
        "Every floor plan has walls — they are the lines that form rooms and boundaries. "
        "Extract at least the outer boundary walls of the building. "
        "If you are unsure about exact measurements, estimate from proportions."
    ),

    "bad_wall_refs": (
        "IMPORTANT CORRECTION: Your previous JSON had doors or windows referencing "
        "wall IDs that do not exist in the walls list. "
        "Every door and window must reference a wall_id that appears in your walls array. "
        "Check your wall IDs carefully before referencing them."
    ),
}


def build_retry_prompt(hint_key: str, missing_keys: list = None) -> str:
    hint = RETRY_HINTS.get(hint_key, "")
    if hint_key == "missing_keys" and missing_keys:
        hint = hint.format(missing_keys=", ".join(missing_keys))
    return f"{hint}\n\n{USER_PROMPT}"
