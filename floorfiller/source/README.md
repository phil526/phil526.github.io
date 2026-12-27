# Floorfiller

A London club DJ simulator: two players, a mixer and a crowd that reacts to how well you mix. Three nights: a quiet Tuesday in a small upstairs room, a packed main room, and a sunset festival main stage. Tribal house and UK garage.

- `npm install`, then `npm run dev` to work on it, `npm run build` to publish into `../` (the arcade serves `floorfiller/index.html`).
- All 12 records are original and synthesised in the browser (Web Worker render, AudioWorklet decks): `src/audio/`.
- Rooms are ChatGPT photo plates relit live in a shader (`src/room.js`); the 3D booth is `src/booth.js`.
- Crowd: MakeHuman (CC0) bodies built in Blender with `tools/make_clubbers.py` (uses `tools/make_people.py`), drawn with GPU skinning and instancing (`src/crowd.js`).
- Test hooks: `?capture` stops the draw loop (`__ff.advance(dt, n)` steps it), `?unlock` opens every night, `?q=low` forces the light setting.
