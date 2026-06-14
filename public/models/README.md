# Hero 3D model

Place a Draco-compressed .glb file here named: core.glb

Recommended sources (CC0 / CC-BY, attribute if required):
- Poly Pizza (poly.pizza) — search "sci-fi orb", "crystal", "drone"
- Sketchfab (sketchfab.com) — filter by Downloadable + CC0

After downloading, compress it:
  npx gltf-transform optimize public/models/core.glb public/models/core.glb --texture-compress webp

Then update components/HeroCanvas.tsx to load it via useGLTF("/models/core.glb")
(see CoreModel component below — currently commented out / not yet wired in,
the procedural ReactorCore is active as a working fallback).
