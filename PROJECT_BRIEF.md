# Dlicom World Cup 3D Room

## Project Overview

Dlicom World Cup 3D Room is an interactive low-poly 3D hidden-object website built for a community World Cup contest.

The experience is a cozy Vietnamese football fan room during World Cup season. Users explore the room, inspect objects, and find a small number of hidden secrets related to Dlicom, football, Vietnam, and the World Cup.

This is not a full game with complex mechanics. It should feel like a polished interactive web toy: simple, charming, memorable, and easy to share.

## Core Concept

A user enters a 3D room that looks like a Vietnamese fan’s bedroom/gaming room during World Cup night.

The room should include:

- Vietnamese room details
- World Cup football decorations
- A desk/gaming setup
- A TV showing a football match
- A few project branding slots for Dlicom logo, mascot, poster, and stickers
- 3 to 5 hidden secrets users can find by clicking objects

The room should feel warm, fun, community-driven, and slightly playful.

## Visual Direction

Style:

- Low-poly 3D
- Cozy isometric room
- Stylized but clean
- Warm Vietnamese night vibe
- Playful World Cup fan cave
- Not photorealistic
- Not overly complex

The room should look handcrafted with primitive 3D geometry, not imported full 3D models.

Use simple shapes:

- Boxes
- Planes
- Cylinders
- Spheres
- Rounded boxes if available
- Simple billboard images for logo and mascot assets

## Vietnamese Room Vibe

The room should include recognizable Vietnamese details:

- Beige tiled floor
- Compact bedroom layout
- Plastic stool
- Standing fan
- Wall fan or electric fan
- Floor mattress or small bed
- Window with metal bars
- Wall calendar
- Helmet near the desk or door
- Iced coffee cup
- Instant noodle cup
- Snack bags
- Warm yellow room light

These details are important because the room should clearly feel like Vietnam, not a generic gaming room.

## World Cup Vibe

The room should include football and World Cup-inspired details:

- TV showing a green football field
- Football scarf
- Match bracket board
- Red/yellow fan decorations
- Mini flags
- Football
- Golden trophy
- Final match ticket
- Jersey or football poster

Do not use official FIFA logos, real club logos, real player faces, or copyrighted football branding.

## Dlicom / Project Branding

The project needs reserved places where real Dlicom assets can be added later.

Important: do not hard-code “DILI FC” on the main monitor.

Instead, create replaceable asset slots:

- Project logo poster on the wall
- Project sticker on the PC case or desk
- Mascot image as a billboard object
- Optional project banner near the TV cabinet

Assets should be loaded from `/public/assets/`.

Example expected assets:

- `/assets/logo.png`
- `/assets/mascot.png`
- `/assets/poster.png`
- `/assets/sticker.png`

If the actual assets do not exist yet, use simple placeholder planes or fallback colors.

## Gameplay

The user must find 3 to 5 hidden secrets.

Recommended final number: 5 secrets.

Secrets:

1. Project Logo
2. Mascot
3. Vietnam Flag
4. World Cup Trophy
5. Final Match Ticket

Each secret should be visible in the room but not too obvious. This should feel like a simple hidden-object experience, not a hard puzzle.

When a user hovers over an interactive object:

- Cursor changes to pointer
- Object gets a subtle glow or scale effect

When a user clicks a correct secret:

- Mark it as found
- Show a short popup message
- Update progress
- Keep the object visible
- Optionally show a small check mark near the object

When all secrets are found:

- Trigger confetti
- Brighten the TV screen
- Show an ending modal

## Ending Message

Ending modal should say:

FULL TIME!

You found all World Cup secrets.

DLICOM VIETNAM IS READY
FOR THE WORLD CUP

🏆⚽🇻🇳

Include buttons:

- Play Again
- Copy Share Text

## Share Text

The share text can be:

I found all secrets in Dlicom World Cup 3D Room 🏆⚽🇻🇳
Dlicom Vietnam is ready for the World Cup!

## User Experience Requirements

The website should include:

- Loading screen
- Intro modal
- 3D room scene
- HUD showing progress
- Hint button
- Reset button
- Secret popup
- Completion modal
- Copy share result button

The experience should be desktop-first but usable on mobile.

Add a small note if needed:

Best experienced on desktop.

## Important Constraints

Do not build:

- Full 3D model import pipeline
- Physics
- Character movement
- Complex free camera
- Multiplayer
- Inventory system
- Long quest system

Do build:

- Polished low-poly 3D room
- 3 to 5 hidden clickable secrets
- Replaceable logo and mascot slots
- Clean UI overlay
- Good hover/click feedback
- Vercel-friendly static deployment
