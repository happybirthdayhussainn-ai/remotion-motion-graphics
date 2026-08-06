# AGENTS.md

## Project overview

This repository contains a Remotion project for a 26.6-second vertical kinetic typography video. The composition uses React and TypeScript and is intended for 9:16 social-video output.

## Project structure

- `src/index.ts` — Remotion entry point and composition registration.
- `src/KineticText.tsx` — Kinetic text component and word animation.
- `tsconfig.json` — Strict TypeScript configuration for Remotion and React.
- `package.json` — Project metadata, dependencies, and development commands.
- `out/` — Render destination; generated files are ignored by Git.

## Composition contract

- Composition ID: `KineticText`
- Resolution: 1080 × 1920 (9:16)
- Frame rate: 30 fps
- Duration: 798 frames (26.6 seconds)
- Background: white (`#ffffff`)
- Normal text: navy (`#1a1a2e`)
- Accent text: blue (`#378ADD`), larger and heavier

## Scene timeline

- Frames 0–90: `TIME` / `NAHI HAI?`
- Frames 91–240: `NAPKIN.AI`
- Frames 241–660: `1 GHANTA` / `2 MINUTE`
- Frames 661–797: `FOLLOW` / `for more` (frame 798 is the end-exclusive composition boundary)

## Commands

- `npm install` — Install dependencies.
- `npm run preview` — Open Remotion Studio using `src/index.ts`.
- `npm run render` — Render the composition to `out/kinetic-text.mp4`.
- `npm run typecheck` — Validate TypeScript without emitting files.

## Editing guidance

- Keep composition metadata in `src/index.ts` synchronized with this document.
- Keep animation logic deterministic by deriving motion from Remotion's current frame.
- Prefer Remotion's `spring()` and `interpolate()` helpers for animation.
- Preserve the vertical safe area by keeping text away from the top and bottom edges.
- Run `npm run typecheck` and inspect the composition in Remotion Studio after changes.
