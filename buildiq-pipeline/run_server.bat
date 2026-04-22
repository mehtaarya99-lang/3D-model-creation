@echo off
title BuildIQ 3D Pipeline Server
echo.
echo ============================================================
echo   BuildIQ 3D Pipeline Server
echo ============================================================
echo.

REM Move to the pipeline directory
cd /d "%~dp0"

REM Check if .env exists
if not exist ".env" (
    echo ERROR: .env file not found.
    echo Please create it by copying .env.example and adding your API key.
    echo.
    pause
    exit /b 1
)

REM Optional: override Blender path if auto-detection fails
REM set BLENDER_PATH=C:\Program Files\Blender Foundation\Blender 5.1\blender.exe

echo Starting server on http://localhost:8000
echo Press Ctrl+C to stop.
echo.

python -m uvicorn server:app --host 0.0.0.0 --port 8000 --reload

pause
