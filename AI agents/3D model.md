# 1) Project Context

I am building an AI-powered system for a real estate application.

The goal is to automate 3D model generation from architectural images (primarily floor plans or elevations).

The system will:
- Take an image as input
- Analyze it using an AI vision model
- Convert the detected elements into structured JSON
- Use Blender (Python API) to generate a 3D model
- Export the model as a GLB file for web/app usage

This system will be part of a larger platform that includes:
- Property listings
- Client requirement forms
- Decision-making tools based on data
- 3D visualization for better user understanding

---

# 2) About Me

- I am a founder building a real estate tech product
- My background is non-IT (BIM/real estate domain knowledge)
- I understand design, plans, and spatial logic
- I need step-by-step technical guidance for implementation
- I am using:
  - VS Code
  - Claude (for AI development)
  - Blender (for 3D modeling)

My focus:
- Build a working MVP fast
- Keep the system simple and scalable
- Avoid unnecessary technical complexity

---

# 3) Rules

- Input will always be an image (floor plan or elevation)
- AI must:
  - Analyze the image
  - Extract walls, doors, and windows
  - Convert output into STRICT JSON format
- JSON will act as the single source of truth

- Blender script must:
  - Read JSON
  - Generate walls using extrusion
  - Create doors/windows using boolean cuts
  - Export final model as `.glb`

- Do NOT:
  - Add unnecessary assumptions
  - Overcomplicate geometry
  - Aim for perfect accuracy in early stage

- Always:
  - Focus on working pipeline first
  - Validate each step independently
  - Keep output lightweight and usable

---

                                                                                                                                                                                                                    # 4) Project Structure

Image → AI (Claude Vision) → JSON → Blender (Python) → GLB → Application

Folder Structure:

project/
│
├── ai/
│   └── image_to_json.py
│
├── blender/
│   └── generate_model.py
│
├── data/
│   └── sample.json
│
├── output/
│   └── model.glb
│
└── PROJECT_CONTEXT.md
