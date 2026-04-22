"""
Opens the generated floor plan GLB inside Blender's viewport.
Run via: blender.exe --python view_model.py
"""

import bpy
import os

GLB_PATH = r"C:\Users\aryam\Desktop\BuildIQ\buildiq-pipeline\output\floorplan.glb"

# Clear default scene
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete()
for mesh in bpy.data.meshes:
    bpy.data.meshes.remove(mesh)

# Import the GLB
bpy.ops.import_scene.gltf(filepath=GLB_PATH)

# Select all imported objects
bpy.ops.object.select_all(action='SELECT')

# Frame everything in the viewport
for area in bpy.context.screen.areas:
    if area.type == 'VIEW_3D':
        with bpy.context.temp_override(area=area):
            bpy.ops.view3d.view_all()
            bpy.ops.view3d.view_axis(type='TOP', align_active=False)
        break

print("Model loaded. You can now explore it in Blender.")
