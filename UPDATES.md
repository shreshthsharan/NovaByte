# NovaByte Studios — Update Summary

Four upgrades applied on top of the original project. Everything works
out of the box with placeholder/procedural fallbacks — no missing assets
will break the build.

## 1. Grain/noise overlay (new)
- `components/GrainOverlay.tsx` — new component, SVG feTurbulence filter
- `app/globals.css` — `.grain-overlay` styles + `grain-shift` keyframes,
  added to the existing `prefers-reduced-motion` block
- `app/page.tsx` — renders `<GrainOverlay />` right after `<CustomCursor />`

Subtle animated film-grain texture over the whole site, `mix-blend-mode:
overlay` so it works on both dark and bright areas. Respects reduced motion.

## 2. Self-drawing logo loading screen
- `components/LoadingScreen.tsx` — replaced the static "NB" text with an
  inline SVG monogram ("N" + "B" paths) that draws itself via
  `stroke-dasharray`/`stroke-dashoffset` animation on mount.
- Rotating rings, progress bar, and reduced-motion handling all preserved.
- No new dependencies — pure SVG/CSS technique.

## 3. Game cards — video preview on hover
- `components/GamesShowcase.tsx` — converted to a client component
  (`"use client"`), added `video` field to each game's data, layered a
  `<video muted loop playsInline preload="none">` under the existing
  gradient overlays that crossfades in on hover via opacity transition.
- `public/videos/README.md` — explains what files to add
  (blackout-protocol.mp4, starfall-drift.mp4, glyphbreaker.mp4,
  neon-foundry.mp4, echo-unit.mp4). Until added, the video element simply
  has no source and the static image stays visible — nothing breaks.

## 4. Optional 3D model in Hero (GLTF)
- `components/HeroCanvas.tsx` — added a `CoreModel` component (uses
  `useGLTF` from drei) wrapped in `Suspense` + an error boundary, behind a
  `HAS_CUSTOM_MODEL` flag (currently `false`).
- With the flag `false`, the original procedural `ReactorCore` (icosahedron
  + tori) renders exactly as before — **zero behavior change today**.
- `public/models/README.md` — explains how to source/compress a `.glb` and
  wire it in.

### To activate the 3D model later
1. Get a low-poly `.glb` (Poly Pizza / Sketchfab, CC0)
2. Compress: `npx gltf-transform optimize public/models/core.glb public/models/core.glb --texture-compress webp`
3. Place it at `public/models/core.glb`
4. In `components/HeroCanvas.tsx`, change `const HAS_CUSTOM_MODEL = false;` to `true`

If the file is missing or fails to load, the error boundary + Suspense
fallback both render the original `ReactorCore`, so this is safe to flip
even before the file exists.

---

## Run it
```bash
npm install
npm run dev
```
