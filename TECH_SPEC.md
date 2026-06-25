# TECH_SPEC.md

# Technical Specification

## Stack

Use:

- Vite
- React
- Three.js
- @react-three/fiber
- @react-three/drei
- canvas-confetti

`canvas-confetti` may remain installed but should not be used in the current visual-only submission.

## Deployment Target

The project must be deployable on Vercel as a static Vite app.

Build command:

```bash
npm run build
```

Output directory:

```txt
dist
```

## Current Scope

The current submission is visual-only.

Do not implement gameplay, HUD, click interactions, popups, intro modals, ending modals, or confetti for this deadline.

The project should deliver a polished 3D room scene that can be deployed and recorded.

## Asset Paths

Required assets:

```txt
public/models/mascot.glb
public/assets/tv-screen.jpg
public/assets/logo.png
```

Runtime paths:

```txt
/models/mascot.glb
/assets/tv-screen.jpg
/assets/logo.png
```

Optional assets:

```txt
public/assets/poster.png
public/assets/sticker.png
```

Do not use `/assets/mascot.png` for the visible mascot.

## Asset Config

Create or update `src/config/assetConfig.js`.

Recommended config:

```js
export const ASSETS = {
  projectLogo: "/assets/logo.png",
  projectPoster: "/assets/poster.png",
  projectSticker: "/assets/sticker.png",
  tvScreen: "/assets/tv-screen.jpg",
  mascotModel: "/models/mascot.glb",
};
```

Do not rely on:

```js
mascot: "/assets/mascot.png";
```

for the visible room mascot.

If this field exists for backward compatibility, it must not be used to render the mascot in the room.

## Project Structure

Recommended structure:

```txt
src/
├── main.jsx
├── App.jsx
├── styles/
│   ├── global.css
│   └── ui.css
├── config/
│   ├── assetConfig.js
│   └── gameConfig.js
├── components/
│   ├── canvas/
│   │   ├── Experience.jsx
│   │   ├── CameraRig.jsx
│   │   └── Lights.jsx
│   ├── room/
│   │   ├── RoomShell.jsx
│   │   ├── Floor.jsx
│   │   ├── Walls.jsx
│   │   ├── TVArea.jsx
│   │   ├── WallDecor.jsx
│   │   ├── CenterDetails.jsx
│   │   └── VietnameseCorner.jsx
│   ├── objects/
│   │   ├── WoodenCabinet.jsx
│   │   ├── TV.jsx
│   │   ├── WindowWithCurtains.jsx
│   │   ├── VietnamFlag.jsx
│   │   ├── StandingFan.jsx
│   │   ├── PlasticStool.jsx
│   │   ├── RugMat.jsx
│   │   ├── Trophy.jsx
│   │   ├── Football.jsx
│   │   ├── CupsAndSnacks.jsx
│   │   ├── ProjectLogoPlane.jsx
│   │   ├── MascotModel.jsx
│   │   └── SimpleFurniture.jsx
```

Existing component files may be refactored instead of renamed if safer.

## Camera and Controls

Preserve current working controls.

Required behavior:

- desktop mouse wheel zoom works
- mobile pinch zoom works
- camera does not reveal broken wall/open-side placement
- user cannot rotate into a broken view

Recommended controls:

```jsx
<OrbitControls
  enablePan={false}
  enableZoom={true}
  enableRotate={true}
  minDistance={5.5}
  maxDistance={10}
  minPolarAngle={Math.PI / 4}
  maxPolarAngle={Math.PI / 2.4}
  minAzimuthAngle={-Math.PI / 4}
  maxAzimuthAngle={Math.PI / 4}
/>
```

## Room Dimensions

The room should stay compact.

Recommended current bounds:

```txt
X: around -2.8 to 2.8
Z: around -2.6 to 2.6
Y: 0 to 3.2
```

The exact dimensions can vary if the existing layout works, but the room should not be expanded.

The room has only:

- back wall
- left wall
- open front/right side

## Wall Placement Rules

Do not place wall-mounted objects on the open side.

Wall-mounted objects include:

- TV
- window
- curtains
- Vietnam flag
- project logo panel
- poster
- jersey frames
- calendar
- bracket board
- wall light

For back wall objects:

- place them close to the back wall surface
- use thin depth
- they must look attached to the wall

For left wall objects:

- rotate them correctly
- place them close to the left wall surface
- they must not float away from the wall

## TV Requirements

The TV should use image texture support.

Expected TV texture:

```txt
/assets/tv-screen.jpg
```

Rules:

- apply the texture to the TV screen plane
- keep the image inside the TV frame
- preserve aspect ratio as much as possible
- if texture fails or is missing, fallback to green football pitch placeholder
- app must not crash if image is missing

Fallback TV screen:

- green screen
- simple white pitch markings

Do not use:

- official FIFA graphics
- real broadcast scoreboards
- real club logos
- famous player faces

## Mascot GLB Requirements

Use the GLB model.

Expected path:

```txt
/models/mascot.glb
```

Create or maintain:

```txt
src/components/objects/MascotModel.jsx
```

Use `useGLTF` from `@react-three/drei`.

Rules:

- render exactly one mascot in the room
- use the GLB model, not a PNG billboard
- remove old primitive mascot placeholders
- remove old mascot billboard/image plane
- remove any old purple sphere/body/antenna placeholder
- mascot must sit/stand naturally on the floor
- mascot must not float
- mascot must not intersect mat, stool, cabinet, wall, or football
- mascot should face the room/camera/TV naturally
- mascot should be larger than a cup but much smaller than the fan

Suggested placement:

```js
position={[1.15, 0.02, 0.85]}
rotation={[0, -0.5, 0]}
scale={0.28}
```

Adjust based on actual model size and origin.

## Mascot Material / Brightness Requirements

The GLB may appear too dark.

In `MascotModel.jsx`, safely traverse the loaded model and adjust materials if needed.

Recommended safe logic:

```js
scene.traverse((child) => {
  if (!child.isMesh) return;

  child.castShadow = true;
  child.receiveShadow = true;

  const materials = Array.isArray(child.material)
    ? child.material
    : [child.material];

  materials.forEach((mat) => {
    if (!mat) return;

    if ("metalness" in mat) mat.metalness = 0;
    if ("roughness" in mat) mat.roughness = 0.55;

    if ("color" in mat) {
      mat.color.set("#b7d8ff");
    }

    if ("emissive" in mat) {
      mat.emissive.set("#0b3cff");
    }

    if ("emissiveIntensity" in mat) {
      mat.emissiveIntensity = 0.12;
    }

    mat.needsUpdate = true;
  });
});
```

If this makes the model too blue, reduce emissive intensity or use white material color.

If the GLB already looks good, preserve its material.

Optional: add a small soft point light near the mascot if it still appears too dark.

## Mascot Fallback

If `/models/mascot.glb` fails to load, the app should not crash.

Fallback:

- render a simple primitive mascot
- sphere body
- two eyes
- small arms/legs

Do not fallback to `/assets/mascot.png`.

Do not fallback to a large billboard.

## Scene Objects to Preserve

Do not remove or break:

- compact room footprint
- beige tiled floor
- back wall
- left wall
- green door
- window with curtains
- wall calendar
- tube/wall light
- wooden TV cabinet
- TV frame
- Vietnam flag
- jersey frames
- standing fan
- central mat/chiếu
- cups/snacks on mat
- right-side plastic stool
- trophy on cabinet
- football if present
- project logo panel

## World Cup Wall Decoration Rules

Use framed wall objects instead of random panels.

Recommended:

- Vietnam flag
- project logo frame
- 2 jersey frames
- optional project/world-cup poster

Jersey frame rules:

- frame must be flush with the back wall
- use only jersey numbers
- no player names
- no club logos
- no official team badges

Recommended colors:

- number 10: light blue and white
- number 7: red with green accent

## Fan Rules

The standing fan must remain fully inside the room.

Rules:

- base must stay inside floor boundary
- cage/head must not clip through wall
- fan must face central mat/chiếu
- fan must not face the wall
- no fan part should appear outside the room from allowed camera angles

The fan should include:

- round base
- pole
- motor hub
- cage/ring
- spokes
- blades

## Object Quality Rules

Every object must be readable.

Avoid:

- random primitive clutter
- unexplained cubes
- random spheres
- floating cups
- objects overflowing the cabinet
- detached cabinet drawers
- wall objects attached to missing walls
- debug-like floor markers
- old mascot placeholder overlapping the GLB

## Performance Requirements

Keep scene lightweight.

Avoid:

- additional heavy models
- postprocessing
- physics
- excessive animations
- excessive object count

Use:

- primitive geometry
- simple materials
- one GLB mascot model
- small image textures

## Build Requirement

Before considering work complete:

```bash
npm run build
```

must pass.
