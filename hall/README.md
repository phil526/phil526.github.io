# Walk-in arcade hall

The 3D railway-arch arcade shown when you open the site. Source is in `src/`; `hall.js` is the built bundle the page loads.

Rebuild (needs three@0.182.0 and esbuild@0.24.0):

    npm i three@0.182.0 esbuild@0.24.0
    node build.mjs hall.js

URL switches: `?list` (old game grid), `?walkin` (force the hall), `?q=low|mid|high` (graphics tier), `?intro` (retro intro).

Props: NVIDIA SimReady Assets (huggingface.co/datasets/nvidia/simready-assets), CC BY 4.0. Simplified and re-textured for Trocadero Arcade. The wet floor sign (`cleaning_wetFloorSign_folding_a01`) and mop bucket (`bucket_mop_yellow_b01`) are in `props/hallprops.glb` (Blender decimate, one baked atlas, gltfpack meshopt).

Capture hooks for screenshots: open with `?hallcapture`, then `__hall.ready()`, `__hall.manual(true)`, `__hall.pose(x, z, yaw, pitch)`, `__hall.intro()` (first frame of the walk-in), `__hall.advance(dt, n)`.

## Haze and walk-in

- `src/haze.js`: smoky haze. Every bulb, neon and the nearest screens glow through drifting smoke, worked out per pixel at reduced resolution from the depth buffer (closed-form point-light scattering, no ray march). Strength per light is set where the lights are listed in `src/hall.js` (`addHaze`).
- The walk-in (first visit each session, about 8 s, any key skips) starts on the street steps, comes down the passage under the red neon arch and into the hall. `INTRO_Z` and `INTRO_LEN` in `src/hall.js`.

## Fast start (aim: a picture in under a second, live soon after)

- `poster/`: stills of the exact first view (door = first visit, in = already seen; landscape and portrait). The page shows one the moment it opens and fades it away once the live hall has drawn its first frame. Re-render them with `tools/poster.cjs` after any visible change to the hall, or the switch will show a jump.
- `tex/`: the brick and paver maps, pre-baked (drawing them pixel by pixel took over a second on an iPad). Re-make them with `tools/bake.cjs` (opens `?hallbake`) after changing `src/surfaces.js`. If a file is missing they are drawn in the browser as before.
- `thumbs/`: 768 px copies of the game thumbnails for the cabinet screens and side art. A new game works without one (it falls back to `/thumbs/<repo>.webp`), but add a copy: resize `/thumbs/<repo>.webp` to 768x432, WebP quality 80.
- The hall code and these maps are preloaded from the page head. Shaders are compiled before the first frame (`compileAsync`), nothing is drawn behind the loading still, and cabinets past the first ten draw their art after the doors open.
- `window.__hallT` holds start-up timings in ms (textures, scene, warm, firstFrame, tex, reveal, art).
