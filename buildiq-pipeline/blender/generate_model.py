"""
BuildIQ — Step 2: Structured JSON → 3D Model → GLB
Runs inside Blender's Python environment (bpy). Do NOT run with regular Python.

Usage (from terminal):
  blender.exe --background --python generate_model.py -- --json data/output.json --output output/model.glb
"""

import sys
import os
import json
import math


def parse_args():
    """Parse --json and --output from arguments after the '--' separator."""
    args = sys.argv
    try:
        sep = args.index("--")
        script_args = args[sep + 1:]
    except ValueError:
        script_args = []

    json_path = None
    output_path = None

    for i, arg in enumerate(script_args):
        if arg == "--json" and i + 1 < len(script_args):
            json_path = script_args[i + 1]
        elif arg == "--output" and i + 1 < len(script_args):
            output_path = script_args[i + 1]

    if not json_path:
        print("ERROR: --json argument is required")
        sys.exit(1)
    if not output_path:
        print("ERROR: --output argument is required")
        sys.exit(1)

    return json_path, output_path


def load_json(json_path):
    """Load and validate the floor plan JSON file."""
    if not os.path.exists(json_path):
        print(f"ERROR: JSON file not found: {json_path}")
        sys.exit(1)
    with open(json_path, "r") as f:
        data = json.load(f)
    for key in ("walls", "doors", "windows"):
        if key not in data:
            print(f"ERROR: JSON is missing required key: '{key}'")
            sys.exit(1)
    return data


def clear_scene(bpy):
    """Remove the default cube, camera, and light."""
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete()


def create_wall(bpy, wall):
    """
    Create a box mesh representing a single wall.

    Args:
        wall: dict with id, start, end, thickness, height
    """
    sx, sy = wall["start"]["x"], wall["start"]["y"]
    ex, ey = wall["end"]["x"],   wall["end"]["y"]

    dx = ex - sx
    dy = ey - sy
    length = math.sqrt(dx * dx + dy * dy)

    if length < 0.01:
        print(f"  Skipping wall {wall['id']}: length too small ({length:.3f}m)")
        return None

    cx = (sx + ex) / 2.0
    cy = (sy + ey) / 2.0
    angle = math.atan2(dy, dx)

    thickness = wall.get("thickness", 0.2)
    height = wall.get("height", 3.0)

    # Add a unit cube and scale it to wall dimensions
    bpy.ops.mesh.primitive_cube_add(location=(cx, cy, height / 2.0))
    obj = bpy.context.active_object
    obj.name = wall["id"]

    # Scale: X = length, Y = thickness, Z = height
    # Cube default size is 2×2×2 (unit cube), so divide target by 2
    obj.scale = (length / 2.0, thickness / 2.0, height / 2.0)

    # Rotate around Z axis to align with wall direction
    obj.rotation_euler[2] = angle

    # Apply the scale and rotation so booleans work correctly
    bpy.ops.object.transform_apply(scale=True, rotation=True, location=False)

    return obj


def cut_opening(bpy, wall_obj, opening, wall):
    """
    Cut a door or window opening into a wall using a boolean difference.

    Args:
        wall_obj: The Blender wall mesh object.
        opening:  dict with position_along_wall, width, height, sill_height.
        wall:     Original wall dict (for direction vector).
    """
    sx, sy = wall["start"]["x"], wall["start"]["y"]
    ex, ey = wall["end"]["x"],   wall["end"]["y"]

    dx = ex - sx
    dy = ey - sy
    length = math.sqrt(dx * dx + dy * dy)

    if length < 0.01:
        return

    # Unit vector along the wall
    ux = dx / length
    uy = dy / length

    pos = opening["position_along_wall"]
    width = opening["width"]
    height = opening["height"]
    sill_height = opening.get("sill_height", 0.0)
    thickness = wall.get("thickness", 0.2)

    # Center of the opening along the wall
    center_x = sx + ux * (pos + width / 2.0)
    center_y = sy + uy * (pos + width / 2.0)
    center_z = sill_height + height / 2.0

    angle = math.atan2(dy, dx)

    # Cutter is slightly thicker than the wall to ensure clean boolean cut
    cutter_depth = thickness + 0.1

    bpy.ops.mesh.primitive_cube_add(location=(center_x, center_y, center_z))
    cutter = bpy.context.active_object
    cutter.name = f"cutter_{opening['id']}"
    cutter.scale = (width / 2.0, cutter_depth / 2.0, height / 2.0)
    cutter.rotation_euler[2] = angle
    bpy.ops.object.transform_apply(scale=True, rotation=True, location=False)

    # Apply boolean DIFFERENCE to the wall
    bpy.context.view_layer.objects.active = wall_obj
    mod = wall_obj.modifiers.new(name=f"bool_{opening['id']}", type="BOOLEAN")
    mod.operation = "DIFFERENCE"
    mod.solver = "EXACT"
    mod.object = cutter

    bpy.ops.object.modifier_apply(modifier=mod.name)

    # Remove the cutter object
    bpy.data.objects.remove(cutter, do_unlink=True)


def export_glb(bpy, output_path):
    """Export the entire scene as a compressed GLB file."""
    # Ensure the output directory exists
    os.makedirs(os.path.dirname(os.path.abspath(output_path)), exist_ok=True)

    bpy.ops.export_scene.gltf(
        filepath=output_path,
        export_format="GLB",
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
        export_apply=True,
        export_materials="NONE",
        export_cameras=False,
        export_lights=False,
    )

    size_kb = os.path.getsize(output_path) // 1024
    print(f"  Exported: {output_path} ({size_kb} KB)")


def main():
    # Import bpy here so the file can be syntax-checked outside Blender
    import bpy

    json_path, output_path = parse_args()

    print(f"\nBuildIQ — Generating 3D model")
    print(f"  JSON:   {json_path}")
    print(f"  Output: {output_path}")
    print("-" * 50)

    data = load_json(json_path)
    walls_data = data["walls"]
    doors_data = data["doors"]
    windows_data = data["windows"]

    print(f"  Input: {len(walls_data)} walls, {len(doors_data)} doors, {len(windows_data)} windows")

    # --- Build scene ---
    clear_scene(bpy)

    # Build a lookup: wall_id → (wall_object, wall_dict)
    wall_objects = {}
    print("  Building walls...")
    for wall in walls_data:
        obj = create_wall(bpy, wall)
        if obj:
            wall_objects[wall["id"]] = (obj, wall)

    # --- Cut door openings ---
    print("  Cutting door openings...")
    for door in doors_data:
        wid = door.get("wall_id")
        if wid not in wall_objects:
            print(f"    Warning: door {door['id']} references unknown wall '{wid}' — skipping")
            continue
        wall_obj, wall_dict = wall_objects[wid]
        cut_opening(bpy, wall_obj, door, wall_dict)

    # --- Cut window openings ---
    print("  Cutting window openings...")
    for window in windows_data:
        wid = window.get("wall_id")
        if wid not in wall_objects:
            print(f"    Warning: window {window['id']} references unknown wall '{wid}' — skipping")
            continue
        wall_obj, wall_dict = wall_objects[wid]
        cut_opening(bpy, wall_obj, window, wall_dict)

    # --- Export ---
    print("  Exporting GLB...")
    export_glb(bpy, output_path)

    print("\n  Done.")


main()
