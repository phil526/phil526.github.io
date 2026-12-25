# TAKE BACK

Bodycam shooter vertical slices after the three.js "Sanatorium" clip: four maps, the M4 carbine with a
magnified scope and a pistol, a fisheye bodycam lens with a colour-fringed rim, and your squad of two.

Play: https://phil526.github.io/take-back/ (also on trocaderoarcade.com).

## Maps (src/maps)
- checkpoint.js: Checkpoint 01, night or day. Guard hut, floodlights, barriers, the motor yard, and through the
  compound gate the courtyard: garages, barracks, watchtower, containers, the headquarters door.
- block.js: The Block, day or night. Dormitory yard, upper windows, east-wall breach, red-lit basement, bunker door,
  tunnel down to the bunker hall and the vault (`fade: true` dims the daylight underground).
- wards.js: The Wards, day. Green and cream corridor, teal stairwell, first floor with the fallen roof, the day room.
- hospital.js: The Hospital, night. Porch, chequered hall, moonlit ward, hole in the wall, red EXIT corridor, ambulance bay.
- common.js: looks (fog, light, exposure per map), sky, slabs, stairs, rails, window backdrops, materials.

## Code (src)
- main.js: renderer, lights, player, objectives, loop. `?debug` exposes `window.__tb` with `step(n)`;
  `?map=block&time=night&diff=hard` starts a map straight away; `?debug&god` makes you unkillable.
- kit.js: the world builder (merged boxes, colliders, ramps, lamps) and every prop. Set `w.lift = y` to stand beds,
  lockers, tables and chairs on an upper floor.
- mats.js: the weathering shader (peeling paint, plaster, brick, rust, damp, tiles, puddles), with photographed
  grime detail from textures/grunge.wall.webp (R upper paint, G lower paint) and grunge.cf.webp (R ceiling, G floor).
- post.js: depth-only ambient occlusion (AOPass), bloom and the bodycam pass (lens, fringe, grain, grade, hurt tint, face mosaic).
- actors.js: soldiers (Nightfall's rifleman rig and mocap clips, recoloured tan or black), enemy and squad AI.
- weapons.js: loads models/viewmodel.glb (carbine, pistol, gloved arms) and animates bolt, slide, magazine and hands;
  the old box-built guns stay as a fallback until it loads.
- fx.js, audio.js, input.js (keyboard/mouse, Xbox pad in Edge, touch), ui.js.

## Build and publish
    npm install
    npm run dev        # http://localhost:3100
    npm run deploy     # builds into ../ (take-back/index.html, assets/, audio/)
Difficulty: Easy, Normal, Hard, Veteran (DIFF in main.js), picked in the menu or changed live from the pause menu.

## The guns and arms (tools/make_gun.py, Blender 5.3 bpy)
    python tools/make_gun.py --look          # test renders to /tmp/tb/vm_*.png (left, right, hip, ads, handR...)
    python tools/make_gun.py --bake          # Cycles bakes base/ORM/normal at 2048 into tools/raw/gun (~4.5 min)
    sh tools/pack_gun.sh                     # gltfpack (-kv/-vtf keep the UVs) into models/viewmodel.glb, bakes to WebP
Fingerless gloves by default (GLOVES=1 for full gloves). The hip pose (weapons.js `pose`) was fitted to the clip's
frame at 13.8 s by projecting five gun points (torch, sight post, eyepiece, charging handle, objective). Hands come from MakeHuman (tools/make_people.py, mhdata.py,
copied from Nightfall). Node names the game looks up: frame, bolt, trigger, mag, pframe, pslide, ptrigger, armL,
armL_hand (has the 'open' shape key), armR, parmL, parmR.

## Tests (need the dev server on 3100)
    node tools/shot.mjs "map=wards&god" out.jpg 20 "__tb.player.pos.set(0,0,-10)"
    node tools/play.mjs hospital /tmp/out     # fake Xbox pad: shoots an enemy, walks every objective

## Art and sound
Textures: CC0 Poly Haven finishes (via npm fitout-assets). Grime detail: three Nano Banana images made in
ElevenLabs (flow 87d9Jj52zrYtrxZIAYTD), turned into tileable high-pass detail maps. Soldiers and carbine sounds copied from Nightfall.
New sounds: ElevenLabs, see public/audio/CREDITS.txt.
