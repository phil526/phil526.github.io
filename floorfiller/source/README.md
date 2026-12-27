# Floorfiller

A London club DJ simulator: two players, a mixer and a crowd that reacts to how well you mix. Three nights: a quiet Tuesday in a small upstairs room, a packed main room, and a sunset festival main stage. Tribal house and UK garage.

- `npm install`, then `npm run dev` to work on it, `npm run build` to publish into `../` (the arcade serves `floorfiller/index.html`).
- All 12 records are original and synthesised in the browser (Web Worker render, AudioWorklet decks): `src/audio/`.
- Rooms are ChatGPT photo plates relit live in a shader (`src/room.js`); the 3D booth is `src/booth.js`.
- Crowd: MakeHuman (CC0) bodies built in Blender with `tools/make_clubbers.py` (uses `tools/make_people.py`), drawn with GPU skinning and instancing (`src/crowd.js`).
- 3D crowd (v0.6): 16 clubbers from ChatGPT four-view sheets, made 3D with Higgsfield multiview (Hunyuan 3D v3.1), welded, decimated to 4k triangles and colour re-baked, then rigged onto a fitted MakeHuman skeleton by `tools/tripo_clubber.py --rebake` and packed by `tools/pack_tp.py` into `public/crowd/tp.bin` + `tp/*.jpg` (cast list `tools/tripo_cast.json`, batch `tools/build_tp.sh`, `ONLY_NEW=1` skips bodies already rigged). Free Tripo (TripoSG) was tried first but fused fingers to the hips. The game shows only these bodies; `?tp=0` brings back the old MakeHuman crowd, `?tp=mix` shows both.
- Props: headphones and cup from NVIDIA SimReady Assets (huggingface.co/datasets/nvidia/simready-assets), CC BY 4.0. Simplified and re-textured for FLOORFILLER (`public/models/booth_props.glb`).
- Test hooks: `?capture` stops the draw loop (`__ff.advance(dt, n)` steps it), `?unlock` opens every night, `?q=low` forces the light setting.
