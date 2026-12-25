# TAKE BACK

Bodycam shooter vertical slices after the three.js "Sanatorium" clip: four maps, the M4 carbine with a
magnified scope and a pistol, a fisheye bodycam lens with a colour-fringed rim, and your squad of two.

Play: https://phil526.github.io/take-back/ (also on trocaderoarcade.com).

## Maps (src/maps)
- checkpoint.js: Checkpoint 01, night or day. Guard hut, floodlights, barriers, the motor yard.
- block.js: The Block, day or night. Dormitory yard, upper windows, east-wall breach, red-lit basement, bunker door.
- wards.js: The Wards, day. Green and cream corridor, teal stairwell, first floor with the fallen roof.
- hospital.js: The Hospital, night. Porch, chequered hall, moonlit ward, hole in the wall, red EXIT corridor.
- common.js: looks (fog, light, exposure per map), sky, slabs, stairs, rails, window backdrops, materials.

## Code (src)
- main.js: renderer, lights, player, objectives, loop. `?debug` exposes `window.__tb` with `step(n)`;
  `?map=block&time=night&diff=hard` starts a map straight away; `?debug&god` makes you unkillable.
- kit.js: the world builder (merged boxes, colliders, ramps, lamps) and every prop.
- mats.js: the weathering shader (peeling paint, plaster, brick, rust, damp, tiles, puddles).
- post.js: bloom and the bodycam pass (lens, fringe, grain, grade, hurt tint, face mosaic).
- actors.js: soldiers (Nightfall's rifleman rig and mocap clips, recoloured tan or black), enemy and squad AI.
- weapons.js, fx.js, audio.js, input.js (keyboard/mouse, Xbox pad in Edge, touch), ui.js.

## Build and publish
    npm install
    npm run dev        # http://localhost:3100
    npm run deploy     # builds into ../ (take-back/index.html, assets/, audio/)

## Tests (need the dev server on 3100)
    node tools/shot.mjs "map=wards&god" out.jpg 20 "__tb.player.pos.set(0,0,-10)"
    node tools/play.mjs hospital /tmp/out     # fake Xbox pad: shoots an enemy, walks every objective

## Art and sound
Textures: CC0 Poly Haven finishes (via npm fitout-assets). Soldiers and carbine sounds copied from Nightfall.
New sounds: ElevenLabs, see public/audio/CREDITS.txt.
