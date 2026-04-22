@echo off
title BuildIQ — Test Blender Step
echo.
echo ============================================================
echo   BuildIQ — Testing Blender Step (JSON → GLB)
echo ============================================================
echo.

cd /d "%~dp0"

REM Try to find Blender automatically
set BLENDER=
if exist "C:\Program Files\Blender Foundation\Blender 5.1\blender.exe" (
    set BLENDER=C:\Program Files\Blender Foundation\Blender 5.1\blender.exe
) else if exist "C:\Program Files\Blender Foundation\Blender 4.3\blender.exe" (
    set BLENDER=C:\Program Files\Blender Foundation\Blender 4.3\blender.exe
) else if exist "C:\Program Files\Blender Foundation\Blender 4.2\blender.exe" (
    set BLENDER=C:\Program Files\Blender Foundation\Blender 4.2\blender.exe
)

if "%BLENDER%"=="" (
    echo ERROR: Blender not found.
    echo Edit this file and set the BLENDER variable to your Blender path.
    pause
    exit /b 1
)

echo Using Blender: %BLENDER%
echo Input JSON:    data\sample.json
echo Output GLB:    output\test_model.glb
echo.
echo This will take ~10-30 seconds...
echo.

"%BLENDER%" --background --python blender\generate_model.py -- --json data\sample.json --output output\test_model.glb

echo.
if exist "output\test_model.glb" (
    echo SUCCESS! GLB created: output\test_model.glb
    echo.
    echo Next step: Drag output\test_model.glb into your browser at:
    echo   https://gltf-viewer.donmccurdy.com/
    echo   to verify the 3D model looks correct.
) else (
    echo ERROR: GLB file was not created. Check the output above for errors.
)

echo.
pause
