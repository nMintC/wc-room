# PROJECT_BRIEF.md

# Dlicom World Cup 3D Room

## Project Overview

Dlicom World Cup 3D Room is a low-poly 3D visual web experience for a Dlicom Vietnam World Cup contest.

The project is no longer focused on hidden-object gameplay because the deadline is close. The current goal is to deliver a polished, charming, compact Vietnamese World Cup watch room that can be deployed on Vercel and recorded/submitted as a visual interactive web scene.

The experience should feel like a small Vietnamese home room prepared for World Cup night: TV on, snacks on the mat, fan running, football decorations on the wall, Vietnam flag, Dlicom logo, and a 3D mascot model placed naturally inside the room.

## Current Direction

The direction has changed from:

- large gaming room
- hidden-object gameplay
- 5 secrets
- mascot PNG billboard

to:

- compact Vietnamese World Cup watch room
- visual-first 3D room
- no gameplay for this submission
- GLB mascot model
- TV screen image texture
- polished scene suitable for screenshot/video submission

## Final Submission Goal

The final project should be:

- a Vite + React + React Three Fiber web scene
- visually polished
- low-poly / stylized
- compact and readable
- deployable on Vercel
- suitable for recording a short demo video or screenshot

No gameplay is required for the current deadline.

## Visual Concept

A small Vietnamese room where people would gather around a chiếu/rug to watch World Cup.

The room should include:

- warm yellow/cream walls
- beige tiled floor
- back wall and left wall only
- open front/right viewing side
- wooden TV cabinet
- TV showing a football stadium or field image
- central chiếu/rug with snacks and drinks
- standing electric fan
- green door
- window with curtains
- wall calendar
- Vietnam flag
- football jersey frames
- trophy on cabinet
- Dlicom/project logo frame
- GLB mascot model placed naturally near the mat or stool

## Current Important Assets

The mascot should use a GLB model.

Expected mascot model path:

```txt
public/models/mascot.glb
```

Runtime path:

```txt
/models/mascot.glb
```

Do not use `/assets/mascot.png` for the visible room mascot.

The TV can use an image texture.

Expected TV screen image path:

```txt
public/assets/tv-screen.jpg
```

Runtime path:

```txt
/assets/tv-screen.jpg
```

If the TV image is missing, fallback to the green football pitch placeholder.

## Room Layout

The room should remain compact.

Recommended room size:

```txt
Width: around 5.6 to 6.0 units
Depth: around 5.0 to 5.5 units
Height: around 3.2 units
```

The room has only two walls:

- back wall
- left wall

The front/right side is open for camera viewing.

Do not place wall-mounted objects on the open side.

Anything that is mounted on a wall must be attached only to the back wall or the left wall.

## Core Objects

### Architecture

- Clean beige tiled floor
- Back wall
- Left wall
- Baseboards
- Green door on left wall
- Window with curtains on back wall
- Visible wall light / tube light

### Vietnamese Home Details

- Central chiếu/rug/mat
- Plastic stool or plastic chair
- Standing electric fan with cage, spokes, blades, pole, and base
- Wall calendar
- Cups/cans
- Snack pack
- Plate/bowl with readable snack pieces

### World Cup Details

- TV showing football field/stadium
- Vietnam flag
- Football jersey frames
- Trophy
- Football
- Red/yellow scarf or small supporter detail

### Dlicom / Project Details

- Project logo frame or wall panel
- GLB mascot model
- Optional poster/sticker frame

## Mascot Direction

Use the GLB model as the mascot.

Do not render:

- old primitive mascot placeholder
- old purple sphere/body placeholder
- old antenna balls
- old mascot billboard
- `/assets/mascot.png` as a large floor image

Only one mascot should be visible in the room.

The mascot should:

- sit/stand naturally on the floor near the mat or right-side stool
- not float
- not intersect furniture
- be larger than a cup but much smaller than the fan
- face roughly toward the camera, TV, or room center
- be bright enough to read as blue/cyan, not black

If the model is too dark, adjust material brightness, emissive intensity, or add a small local light.

## TV Direction

The TV screen should use `/assets/tv-screen.jpg` if available.

The image should show a football stadium or field vibe.

Rules:

- no official FIFA logo
- no real club logos
- no famous player faces
- no broadcast scoreboard
- no copyrighted branding

Fallback:

If `/assets/tv-screen.jpg` is missing, keep the green football pitch placeholder.

## Wall Decoration Direction

The wall should feel intentional and football-related.

Use:

- Vietnam flag
- 2 jersey frames
- optional project logo/poster frame
- optional bracket/poster panel only if it reads clearly

Jersey frames:

- use number-only jerseys
- no player names
- no real club logos
- no official team badges

Recommended jersey colors:

- number 10: light blue / white inspired colors
- number 7: red / green inspired colors

## Current Scope

Do not implement gameplay for this submission.

Do not implement:

- hidden-object gameplay
- clickable secrets
- HUD
- intro modal
- ending modal
- confetti
- hint system
- state management for found items

Focus only on the polished room.

## Important Visual Rules

- Wall objects must be flush with real walls.
- No object should hang in open air where there is no wall.
- Cabinet objects must sit on the cabinet surface.
- Cabinet drawers must be attached to the cabinet body.
- Fan must stay fully inside the floor boundary.
- Fan must face the central mat/chiếu.
- Floor clutter must be meaningful and readable.
- Do not add random cubes or spheres just to fill space.
- Use fewer, clearer objects.
- Keep the room compact.

## Restrictions

Do not use:

- official FIFA logo
- real football club logos
- real player names
- real player faces
- real alcohol brand logos
- copyrighted branding
- heavy 3D models except the provided mascot GLB
- physics
- character movement
- complex camera
- new gameplay systems
