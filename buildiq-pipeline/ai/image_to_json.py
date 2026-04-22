"""
BuildIQ — Step 1: Floor Plan Image → Structured JSON
Uses Google Gemini free tier (gemini-1.5-flash) to extract walls, doors, and windows.

Free tier limits (as of 2025):
  - 15 requests per minute
  - 1 million tokens per day
  - No credit card required
Get your free API key at: https://aistudio.google.com/apikey
"""

import json
import os
import sys
from pathlib import Path

import google.generativeai as genai
from PIL import Image
from dotenv import load_dotenv

load_dotenv(Path(__file__).parent.parent / ".env")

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


def extract_floor_plan(image_path: str) -> dict:
    """
    Send a floor plan image to Gemini Vision and return structured JSON.

    Args:
        image_path: Path to the image file (JPG, PNG, WEBP, GIF).

    Returns:
        Parsed dict with keys: floor_plan, walls, doors, windows.

    Raises:
        FileNotFoundError: Image file does not exist.
        ValueError: Gemini returned non-JSON or JSON is missing required keys.
        EnvironmentError: GEMINI_API_KEY is not set.
    """
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        raise EnvironmentError(
            "GEMINI_API_KEY is not set. "
            "Get a free key at https://aistudio.google.com/apikey "
            "and add it to your .env file."
        )

    path = Path(image_path)
    if not path.exists():
        raise FileNotFoundError(f"Image not found: {image_path}")

    print(f"  Sending image to Gemini Vision: {path.name} ({path.stat().st_size // 1024} KB)...")

    # Configure Gemini
    genai.configure(api_key=api_key)
    model = genai.GenerativeModel(
        model_name="gemini-1.5-flash",
        system_instruction=SYSTEM_INSTRUCTION,
    )

    # Load image (Pillow handles JPG, PNG, WEBP, GIF automatically)
    image = Image.open(path)

    # Call the API
    response = model.generate_content([USER_PROMPT, image])
    raw_text = response.text.strip()

    # Strip accidental markdown fences (e.g. ```json ... ```)
    if raw_text.startswith("```"):
        lines = raw_text.split("\n")
        end_idx = -1 if lines[-1].strip() == "```" else len(lines)
        raw_text = "\n".join(lines[1:end_idx]).strip()

    # Parse JSON
    try:
        data = json.loads(raw_text)
    except json.JSONDecodeError as e:
        print("\n--- Gemini raw response (for debugging) ---")
        print(raw_text[:2000])
        print("-------------------------------------------\n")
        raise ValueError(f"Gemini did not return valid JSON: {e}")

    # Validate required keys
    required = ["floor_plan", "walls", "doors", "windows"]
    missing = [k for k in required if k not in data]
    if missing:
        raise ValueError(
            f"JSON is missing required keys: {missing}. "
            f"Keys present: {list(data.keys())}"
        )

    print(f"  Extracted: {len(data['walls'])} walls, "
          f"{len(data['doors'])} doors, {len(data['windows'])} windows")

    return data


# Standalone test
if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python image_to_json.py <path/to/floorplan.jpg>")
        sys.exit(1)

    result = extract_floor_plan(sys.argv[1])

    out = Path(sys.argv[1]).stem + "_extracted.json"
    with open(out, "w") as f:
        json.dump(result, f, indent=2)

    print(f"\n  Saved to: {out}")
    print(json.dumps(result, indent=2)[:1200])
