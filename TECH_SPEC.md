# Technical Specification

## Stack

Use:

- Vite
- React
- Three.js
- @react-three/fiber
- @react-three/drei
- canvas-confetti

Install:

```bash
npm create vite@latest dlicom-world-cup-room -- --template react
cd dlicom-world-cup-room
npm install three @react-three/fiber @react-three/drei canvas-confetti
npm run dev
```

## Deployment Target

The project must be deployable on Vercel as a static Vite app.

Build command:

```bash
npm run build
```

Output directory:

```bash
dist
```

Assets should live in:

```txt
public/assets/
```

Use public paths such as:

```js
/assets/logo.png
/assets/mascot.png
```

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
├── data/
│   └── secrets.js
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
│   │   ├── DeskArea.jsx
│   │   ├── VietnameseCorner.jsx
│   │   └── WallDecor.jsx
│   ├── objects/
│   │   ├── ProjectLogoPlane.jsx
│   │   ├── MascotBillboard.jsx
│   │   ├── Trophy.jsx
│   │   ├── Ticket.jsx
│   │   ├── Flag.jsx
│   │   ├── Fan.jsx
│   │   ├── PlasticStool.jsx
│   │   ├── Monitor.jsx
│   │   └── SimpleFurniture.jsx
│   ├── gameplay/
│   │   ├── ClickableSecret.jsx
│   │   └── HoverLabel.jsx
│   └── ui/
│       ├── HUD.jsx
│       ├── IntroModal.jsx
│       ├── SecretPopup.jsx
│       ├── HintToast.jsx
│       ├── EndingModal.jsx
│       └── LoadingScreen.jsx
├── hooks/
│   ├── useGameState.js
│   └── useCursor.js
└── utils/
    ├── confetti.js
    └── share.js
```

## Asset Config

Create `src/config/assetConfig.js`.

```js
export const ASSETS = {
  projectLogo: "/assets/logo.png",
  projectPoster: "/assets/poster.png",
  projectSticker: "/assets/sticker.png",
  mascot: "/assets/mascot.png",
};
```

If assets are missing, components should fallback gracefully.

Fallback behavior:

- Logo plane becomes a colored placeholder
- Mascot billboard becomes a simple primitive mascot or placeholder plane
- Poster becomes a simple decorative rectangle
- Sticker becomes a small colored square

## Secrets Data

Create `src/data/secrets.js`.

```js
export const SECRETS = [
  {
    id: "project-logo",
    label: "Project Logo",
    icon: "✨",
    message: "The community is in the room.",
    hint: "Look for the mark of the project on the wall.",
  },
  {
    id: "mascot",
    label: "Mascot",
    icon: "🐾",
    message: "The MVP was hiding here.",
    hint: "The mascot is shy and stays near the setup.",
  },
  {
    id: "vietnam-flag",
    label: "Vietnam Flag",
    icon: "🇻🇳",
    message: "Home crowd energy unlocked.",
    hint: "Red and yellow, watching over the room.",
  },
  {
    id: "trophy",
    label: "Trophy",
    icon: "🏆",
    message: "Every champion starts with a dream.",
    hint: "Something golden is sitting above the match night.",
  },
  {
    id: "ticket",
    label: "Final Ticket",
    icon: "🎫",
    message: "One seat. One dream. One final.",
    hint: "The final pass is hidden on the desk.",
  },
];
```

## Game State

Use React state, not Zustand, unless complexity grows.

Required state:

```js
started;
foundIds;
activeSecret;
hint;
completed;
```

Expected actions:

```js
startGame();
findSecret(secretId);
closePopup();
showHint();
resetGame();
```

## 3D Scene Requirements

Use a fixed or semi-fixed isometric camera.

Recommended camera:

```js
position: [6, 5, 7];
fov: 35;
target: [0, 1, 0];
```

Use OrbitControls carefully:

```jsx
<OrbitControls
  enablePan={false}
  enableZoom={true}
  enableRotate={true}
  minDistance={6}
  maxDistance={10}
  minPolarAngle={Math.PI / 4}
  maxPolarAngle={Math.PI / 2.4}
  minAzimuthAngle={-Math.PI / 4}
  maxAzimuthAngle={Math.PI / 4}
/>
```

The camera should not allow the user to break the room composition.

## Room Dimensions

Use a simple coordinate system:

```txt
X: left / right
Y: height
Z: front / back
```

Room size:

```txt
X: -4 to 4
Z: -4 to 4
Y: 0 to 4
```

Objects:

- Floor: centered at `[0, 0, 0]`, size `[8, 0.12, 8]`
- Back wall: position `[0, 2, -4]`, size `[8, 4, 0.12]`
- Left wall: position `[-4, 2, 0]`, size `[0.12, 4, 8]`

## Room Areas

### TV Area

Position: back center.

Include:

- TV frame
- TV screen with green football field
- TV cabinet
- Trophy
- Snacks
- Football scarf

### Desk Area

Position: right side.

Include:

- Desk
- Monitor with abstract dashboard or bracket graphics
- Keyboard
- Mouse
- PC case
- Chair
- Project sticker slot
- Ticket secret

Important: do not show “DILI FC” on the main monitor.

### Vietnamese Corner

Position: left side.

Include:

- Floor mattress
- Pillow
- Plastic stool
- Standing fan
- Window with metal bars
- Wall calendar
- Helmet
- Coffee cup or instant noodle cup

### Wall Decor

Include:

- Vietnam flag
- Project logo plane
- Project poster slot
- Football bracket board
- Small fan banners

## Clickable Secret Component

Create a reusable component:

```jsx
<ClickableSecret id="trophy">
  <Trophy />
</ClickableSecret>
```

Behavior:

- On hover: set cursor to pointer and apply visual feedback
- On click: stop event propagation and call `findSecret(id)`
- If already found: do not trigger again
- Keep the object visible after found
- Optionally show a small check mark using Drei `<Html>`

## UI Requirements

The UI is normal HTML/CSS overlay above the Canvas.

Required components:

- LoadingScreen
- IntroModal
- HUD
- HintToast
- SecretPopup
- EndingModal

HUD should show:

- Project title
- Found count
- Checklist
- Hint button
- Reset button

## Performance Requirements

Keep the scene lightweight.

Avoid:

- Heavy GLTF models
- Large textures
- Many shadow-casting lights
- Postprocessing
- Physics
- Excessive animations

Use:

- Primitive geometry
- Simple materials
- 1 ambient light
- 1 directional light
- 1 or 2 point lights
- Small optimized PNG assets

## Accessibility / UX

Add:

- Clear buttons
- Readable text
- Sufficient contrast
- Pointer cursor on clickable objects
- Hint button for stuck users
- Reset button

Mobile should be usable, but desktop is the main target.
