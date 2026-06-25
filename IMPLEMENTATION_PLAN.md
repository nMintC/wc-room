# Implementation Plan

## Goal

Build a production-ready low-poly 3D hidden-object web experience for the Dlicom World Cup contest.

The website should be deployable on Vercel and should allow project logo and mascot assets to be replaced easily.

## Final Deliverable

A Vite React website with:

- 3D room scene
- Vietnamese World Cup fan-room vibe
- 5 hidden secrets
- Project logo slot
- Mascot slot
- Intro modal
- Loading screen
- HUD progress
- Hint system
- Secret popup
- Ending modal
- Confetti completion effect
- Copy share text button
- Vercel deployment compatibility

## Phase 1: Project Setup

Tasks:

1. Create Vite React project.
2. Install dependencies:
   - three
   - @react-three/fiber
   - @react-three/drei
   - canvas-confetti

3. Create folder structure.
4. Add global CSS.
5. Add placeholder assets under `/public/assets/`.

Placeholder assets needed:

```txt
public/assets/logo.png
public/assets/mascot.png
public/assets/poster.png
public/assets/sticker.png
```

If actual images are not available, create simple placeholder files or use fallback components.

Acceptance criteria:

- App runs with `npm run dev`.
- App builds with `npm run build`.
- Empty Canvas renders without errors.

## Phase 2: Base 3D Scene

Tasks:

1. Add `<Canvas>`.
2. Add camera.
3. Add OrbitControls with limited movement.
4. Add lights.
5. Add RoomShell:
   - floor
   - back wall
   - left wall
   - baseboards

6. Add simple tile pattern or tile grid on the floor.

Acceptance criteria:

- A clean 3D room shell is visible.
- Camera angle looks isometric.
- User cannot rotate camera into a broken view.

## Phase 3: Main Room Objects

Tasks:

1. Build TVArea.
2. Build DeskArea.
3. Build VietnameseCorner.
4. Build WallDecor.

Required objects:

TV Area:

- TV frame
- Green football screen
- TV cabinet
- Small snacks
- Football scarf

Desk Area:

- Desk
- Monitor with abstract dashboard/bracket graphics
- Keyboard
- Mouse
- PC case
- Chair
- Desk lamp

Vietnamese Corner:

- Floor mattress
- Pillow
- Plastic stool
- Standing fan
- Window with metal bars
- Wall calendar
- Helmet
- Coffee cup or noodle cup

Wall Decor:

- Vietnam flag
- Project logo poster slot
- Project poster slot
- Bracket board
- Small flags/banners

Acceptance criteria:

- Room clearly feels like a Vietnamese World Cup fan room.
- The scene has enough visual detail to feel complete.
- No real brands, real football clubs, official FIFA logo, or real player faces.

## Phase 4: Asset Slots

Tasks:

1. Implement `ProjectLogoPlane`.
2. Implement `ProjectPoster`.
3. Implement `ProjectSticker`.
4. Implement `MascotBillboard`.

Requirements:

- Assets load from `/public/assets/`.
- If an asset is missing, use a fallback placeholder.
- Logo and mascot should be easy to replace without changing layout code.
- Mascot can be a 2D PNG billboard in 3D space.

Acceptance criteria:

- Replacing `/public/assets/logo.png` changes the wall logo.
- Replacing `/public/assets/mascot.png` changes the mascot.
- Missing assets do not crash the app.

## Phase 5: Hidden Secrets Gameplay

Tasks:

1. Create `SECRETS` data.
2. Create `useGameState`.
3. Create `ClickableSecret`.
4. Wrap 5 secret objects:
   - Project Logo
   - Mascot
   - Vietnam Flag
   - Trophy
   - Final Ticket

5. Add hover feedback.
6. Add click handling.
7. Add found state.

Expected behavior:

- Hovering a secret shows pointer cursor and subtle glow.
- Clicking a secret opens popup.
- Found count increases.
- Found secret cannot be counted twice.
- Found secret stays visible.
- Checklist updates.

Acceptance criteria:

- User can find all 5 secrets.
- Progress changes from 0/5 to 5/5.
- No duplicate scoring bug.

## Phase 6: UI Layer

Tasks:

1. Add LoadingScreen.
2. Add IntroModal.
3. Add HUD.
4. Add SecretPopup.
5. Add HintToast.
6. Add Reset button.

HUD should include:

- Title
- Progress
- Checklist
- Hint button
- Reset button

Intro modal should say:

Welcome to the World Cup Room.

Find 5 hidden secrets around the room.
Look carefully. Some items are small.

Start Exploring

Acceptance criteria:

- User understands what to do immediately.
- UI works above the 3D canvas.
- Hint button gives a useful hint for an unfound secret.
- Reset restarts the game.

## Phase 7: Completion / Ending

Tasks:

1. Detect when all 5 secrets are found.
2. Trigger confetti.
3. Change TV screen or room lighting slightly.
4. Show EndingModal.
5. Add Play Again button.
6. Add Copy Share Text button.

Ending text:

FULL TIME!

You found all World Cup secrets.

DLICOM VIETNAM IS READY
FOR THE WORLD CUP

🏆⚽🇻🇳

Share text:

I found all secrets in Dlicom World Cup 3D Room 🏆⚽🇻🇳
Dlicom Vietnam is ready for the World Cup!

Acceptance criteria:

- Completion feels rewarding.
- Confetti triggers once.
- Share text copies successfully.
- Play Again resets the experience.

## Phase 8: Polish

Tasks:

1. Add fan rotation animation.
2. Add monitor glow.
3. Add TV glow.
4. Add subtle floating or idle animation for mascot.
5. Add hover labels if useful.
6. Improve mobile layout.
7. Add “Best experienced on desktop” note if needed.
8. Optimize assets.
9. Test Vercel build.

Acceptance criteria:

- Website feels polished, not like a raw prototype.
- No major visual bugs on desktop.
- Basic mobile usability works.
- Vercel deployment succeeds.

## Development Rules

Important rules for the coding AI:

1. Do not import external 3D models unless explicitly requested.
2. Use primitive geometry first.
3. Keep the scene lightweight.
4. Do not hard-code “DILI FC” on the main monitor.
5. Keep project logo and mascot replaceable via asset files.
6. Do not use official FIFA logos, real club logos, or real player faces.
7. Prioritize a complete experience over excessive detail.
8. Build in milestones and test after each milestone.
9. Keep components small and understandable.
10. Ensure `npm run build` passes before considering the task done.
