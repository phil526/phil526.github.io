# Walk-in arcade hall

The 3D railway-arch arcade shown when you open the site. Source is in `src/`; `hall.js` is the built bundle the page loads.

Rebuild (needs three@0.182.0 and esbuild@0.24.0):

    npm i three@0.182.0 esbuild@0.24.0
    node build.mjs hall.js

URL switches: `?list` (old game grid), `?walkin` (force the hall), `?q=low|mid|high` (graphics tier), `?intro` (retro intro).

Props: NVIDIA SimReady Assets (huggingface.co/datasets/nvidia/simready-assets), CC BY 4.0. Simplified and re-textured for Trocadero Arcade. The wet floor sign (`cleaning_wetFloorSign_folding_a01`) and mop bucket (`bucket_mop_yellow_b01`) are in `props/hallprops.glb` (Blender decimate, one baked atlas, gltfpack meshopt).

Capture hooks for screenshots: open with `?hallcapture`, then `__hall.ready()`, `__hall.manual(true)`, `__hall.pose(x, z, yaw, pitch)`, `__hall.advance(dt, n)`.
