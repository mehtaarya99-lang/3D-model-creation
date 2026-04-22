"""
BuildIQ — Shared Vision Client (Google Gemini 2.0 Flash)

Free tier: 15 requests/min, 1500 requests/day — no billing required.
Get your free key at: https://aistudio.google.com → "Get API key"
Add to your .env file:  GOOGLE_API_KEY=your_key_here
"""

import os
import time
from pathlib import Path

from google import genai
from dotenv import load_dotenv

_ENV_PATH = Path(__file__).parent.parent / ".env"
load_dotenv(_ENV_PATH)

MODEL_NAME = "models/gemini-flash-latest"

# Free tier: 15 RPM — wait 5 seconds between calls to stay safe
_MIN_SECONDS_BETWEEN_CALLS = 5.0
_last_call_time: float = 0.0


def get_vision_client() -> genai.Client:
    """
    Create and return a configured Gemini client.

    Raises:
        EnvironmentError: If GOOGLE_API_KEY is not set in the .env file.
    """
    api_key = os.environ.get("GOOGLE_API_KEY")
    if not api_key:
        raise EnvironmentError(
            "GOOGLE_API_KEY is not set.\n"
            "1. Go to https://aistudio.google.com\n"
            "2. Sign in with your Google account (free, no billing)\n"
            "3. Click 'Get API key' → 'Create API key'\n"
            "4. Add it to your .env file:  GOOGLE_API_KEY=your_key_here"
        )
    return genai.Client(api_key=api_key)


def rate_limit_wait() -> None:
    """Sleep enough to stay under the free-tier rate limit (15 req/min)."""
    global _last_call_time
    now = time.time()
    elapsed = now - _last_call_time
    wait = _MIN_SECONDS_BETWEEN_CALLS - elapsed
    if wait > 0:
        time.sleep(wait)
    _last_call_time = time.time()
