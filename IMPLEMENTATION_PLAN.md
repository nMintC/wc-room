# IMPLEMENTATION_PLAN.md

# Implementation Plan

## Goal

Build and finish a polished compact low-poly 3D room scene for the Dlicom World Cup contest.

The project should be deployable on Vercel and suitable for screenshot/video submission.

## Current Direction

The project is now visual-first.

The previous gameplay plan is paused because the contest deadline is close.

Do not continue hidden-object gameplay, HUD, intro modal, ending modal, hint system, or confetti unless explicitly requested later.

Core idea:

A small Vietnamese World Cup watch room where people gather around a chiếu/rug, drink, snack, watch football on TV, and see Dlicom/project identity through logo and mascot.

## Final Deliverable for Current Deadline

A Vite React website with:

- compact 3D room scene
- Vietnamese World Cup watch-room vibe
- TV cabinet area
- TV with football/stadium image texture or pitch fallback
- central mat/rug/chiếu
- snacks and drinks
- standing fan
- green door
- window with curtains
- wall calendar
- Vietnam flag
- jersey frames
- trophy on cabinet
- project logo panel
- GLB mascot model
- working camera controls
- Vercel-compatible build

No gameplay is required for the current submission.

## Current Status Summary

Completed or mostly completed:

- Vite React setup
- React Three Fiber canvas
- camera and OrbitControls
- desktop zoom
- mobile pinch zoom
- compact room layout
- beige tiled floor
- back wall and left wall
- TV cabinet
- TV frame
- Vietnam flag
- jersey frames
- window with curtains
- green door
- wall calendar
- standing fan
- mat/chiếu
- food/drink objects
- right-side plastic stool
- trophy
- GLB mascot import started

Known current issues:

- GLB mascot appears too dark/black.
- Old mascot placeholder object may still overlap with the GLB mascot.
- `/assets/mascot.png` should not be used anymore.
- TV screen should support `/assets/tv-screen.jpg`.
- Final build/deploy needs verification.

## Phase 1: Project Setup

Status: completed.

Requirements:

- app runs with `npm run dev`
- app builds with `npm run build`

## Phase 2: Base 3D Scene and Controls

Status: completed.

Requirements:

- Canvas renders
- camera works
- OrbitControls are limited
- desktop zoom works
- mobile pinch zoom works

## Phase 3: Compact Vietnamese Watch Room

Status: mostly completed.

Requirements:

- compact room
- back wall
- left wall
- open front/right side
- clean beige tiled floor
- no random floor markers
- no full computer desk
- Vietnamese World Cup watch-room vibe

## Phase 3.5: Controlled Visual Polish

Status: mostly completed.

Completed direction:

- jersey frames
- calendar
- wall light
- improved food area
- right-side plastic stool
- trophy
- fan placement
- visual polish

Do not add more large scene objects unless required to fix a visual problem.

## Phase 4: Final Asset Integration

Current active phase.

### Task 1: Stop using mascot PNG

Remove visible use of:

```txt
/assets/mascot.png
```

Do not render:

- mascot PNG billboard
- large flat mascot image
- old `MascotBillboard`
- old `MascotPlaceholder`
- old `PrimitiveMascot`
- old purple sphere/body placeholder
- old antenna balls
- old mascot base/stand

Exactly one mascot should be visible:

```txt
/models/mascot.glb
```

### Task 2: Use GLB mascot model

Expected file:

```txt
public/models/mascot.glb
```

Runtime path:

```txt
/models/mascot.glb
```

Create or update:

```txt
src/components/objects/MascotModel.jsx
```

Requirements:

- load GLB with `useGLTF`
- place near mat or right-side stool
- sit/stand on floor
- not float
- not intersect furniture
- face camera/TV/room center
- scale naturally
- expose position/rotation/scale props

### Task 3: Fix mascot darkness

The GLB currently appears too dark.

Fix by:

- preserving texture/material if already good
- adjusting material brightness safely
- setting metalness to 0
- reducing roughness moderately
- adding subtle emissive if needed
- adding a small local light only if needed

Do not overexpose the whole room.

### Task 4: Remove overlapping old mascot object

The old round/purple primitive mascot object must be removed completely.

It must not be used as:

- base
- stand
- body
- shadow
- support
- fallback near the GLB

Final scene should show only the GLB mascot.

### Task 5: TV screen texture

Add or keep TV texture support.

Expected file:

```txt
public/assets/tv-screen.jpg
```

Runtime path:

```txt
/assets/tv-screen.jpg
```

If present:

- display image on TV screen

If missing:

- fallback to green football pitch placeholder

The app must not crash if image is missing.

### Task 6: Preserve room

Do not break:

- room size
- floor
- walls
- TV/cabinet
- Vietnam flag
- jersey frames
- window
- door
- calendar
- fan
- mat
- food
- stool
- trophy
- logo panel
- camera controls

### Acceptance Criteria

- app builds with `npm run build`
- desktop zoom still works
- mobile pinch zoom still works
- only one mascot is visible
- mascot uses `/models/mascot.glb`
- mascot is not black/dark
- mascot is not overlapping old placeholder
- TV uses `/assets/tv-screen.jpg` if available
- TV falls back safely if image is missing
- room remains compact and polished

## Deprecated / Paused Phases

The following phases are paused for the current deadline:

- hidden-object gameplay
- clickable secrets
- HUD
- intro modal
- hint system
- ending modal
- confetti
- copy share result

Do not implement these unless explicitly requested later.

## Final QA Checklist

Before handing off:

1. Run:

```bash
npm run build
```

2. Verify:

- page loads
- no console crash
- GLB mascot appears
- mascot is not black
- old mascot placeholder is gone
- TV still displays screen
- room layout is not broken
- desktop zoom works
- mobile pinch zoom works

3. Prepare for Vercel:

- build command: `npm run build`
- output directory: `dist`

## Handoff Prompt for Next AI

You are continuing an existing Vite + React + React Three Fiber project called `Dlicom World Cup 3D Room`.

Read `PROJECT_BRIEF.md`, `TECH_SPEC.md`, and `IMPLEMENTATION_PLAN.md` first.

Current project direction:
This is now a visual-first compact Vietnamese World Cup watch room. Do not implement gameplay. Do not implement HUD, clickable secrets, intro, ending modal, hints, or confetti.

Current task:
Fix the mascot and final asset integration.

Requirements:

- Remove all visible use of `/assets/mascot.png`.
- Remove old primitive mascot placeholder and any overlapping sphere/body/antenna/base objects.
- Load `/models/mascot.glb` as the only visible mascot.
- Make the GLB mascot readable and not black by safely adjusting materials or adding a small local light.
- Place the mascot naturally near the mat or right-side stool.
- Add/keep TV screen texture support for `/assets/tv-screen.jpg`.
- If TV texture is missing, fallback to green pitch.
- Preserve room layout and camera controls.
- Run `npm run build`.

Report:

- changed files
- how old mascot was removed
- how GLB mascot is loaded
- how mascot brightness was fixed
- where mascot is placed
- how TV texture fallback works
- build result
- zoom test result
