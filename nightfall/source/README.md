# NIGHTFALL
A Three.js bodycam FPS in Neo Tokyo, 2099. Follow the winding route through the night market and under the elevated railway to Sanei Labs, or take the marked service alley on the left into reception. Take the lift into the building: Fabrication, Cryogenics, Robotics and Neural Link, then the 05F Server Vault and the K-09 microchip. Each floor is a long white research hall with glass laboratories, desks, combat androids in glass cabinets, camera turrets, drones and squads of soldiers. At the far end the lift goes up one floor and the stairs skip a floor. Each climb restores up to 30 health and refills the weapons and grenades.

Use a recent WebGL 2 browser with hardware acceleration. Play at https://www.trocaderoarcade.com/nightfall/. For development use Node 22.12+, `npm ci`, then `npm run dev`. Run `npm run build` to regenerate dist.

WASD moves, Shift sprints, F dashes, Space jumps (again in the air for a boost), C crouches or slides at a run, Z / X lean. Mouse or arrows look. Left click fires, right click looks down the sight, and holding fire there charges a heavy shot. 1 / 2 or the wheel swaps the KIRI-09 rifle and the ONI-6 hand cannon. G throws a frag grenade, H a shock grenade, T turns the cloak on and off (no limit for now). Q pulse, B bullet time, R recharge, E lift or chip, V wipes the lens, P or Escape pauses.

## Story (prelude)
Neo Tokyo, 2099. A techno bounty hunter is hired by an unknown benefactor to take the K-09 chip from the Sanei Labs vault. The first Deploy plays the intro film (`story.js`), whose last frame gives way to the street as the hunter cocks his rifle. A / Enter / Esc skips it. The 05F vault is empty ("too quiet"); taking the chip seals the vault with a red alarm, then the ending plays: the ambush, the benefactor's betrayal, the kill, his body taken for his gene, and fifty years later he wakes in a military lab. The menu then reads Prelude complete.

## Look
The street is a thunderstorm at night. Apartment blocks use a world-space facade shader (brick, stone and tile fronts with window grids, lit rooms, sills and rain stains, `facade.js`) with fire escapes, AC units and drainpipes. The road has mirror puddles with rain ripples and rough wet tarmac between them. Neon signs are drawn as bent glass tubes, with picture signs on the upper floors. Rubble, newspapers, cones, caution tape, barriers, a wrecked saloon, burning barrels and steaming manholes dress the route (`debris.js`). Lightning strikes over the street with a sky flash and thunder (`storm.js`). Rain beads on the bodycam lens refract the picture and run down the glass (`lens.js`). The post pass adds distance blur, shallow focus when aiming, wide neon bloom and haze. 

## Weapons and arms
`tools/make_viewmodel.py` builds the KIRI-09 rifle, the ONI-6 hand cannon and both armoured arms in Blender (bpy 5.x; hands from the CC0 MakeHuman body), poses the hands and bakes colour, occlusion/roughness/metal and normal maps. `tools/pack_viewmodel.sh` packs them into `models/`. Run `--bake` first (about five minutes). `viewmodel.js` loads them and adds the holographic sight, round counters, coil, drum and wrist display. `tracks.js` holds the reload, cocking and throwing keyframes, and `motion.js` the hip and aim positions. `arsenal.js` has the weapon numbers and the cloak. Impacts and electric failures are in `sparks.js`, grenades in `grenades.js`, the hexagon shield in `shield.js`.

## The building
`labs.js` builds the halls, `glass.js` the panes that smash, `machines.js` the cabinets and camera turrets, `troops.js` the soldiers and combat androids. `battle.js` runs each fight and `squad.js` the soldiers: they keep behind cover, hold back while androids are standing and use them as a screen, flank, and the first to see the player wakes nearby cabinets. `drive.js` is the running, dashing, sliding and jumping.

## Street people
Neo Tokyo's pavements are busy with ordinary people and cyber humans going about their business (`people.js`). Twelve people are built in Blender by `tools/make_people.py` from the MakeHuman base body (CC0 assets from makehumancommunity/mpfb2) with real proportions, painted faces, hair, layered clothes, baked shading and, for the cyber humans, chrome limbs, face plates, visors, fibre-optic hair and glowing implants. They walk with umbrellas, phones and bags, stand about phoning, smoking, leaning, chatting or looking up at the signs, and a vendor cooks at the noodle stall. Walkers step round obstacles, the player and each other. Gunfire sends everyone running and dropping their umbrellas. Rebuild the cast with `/tmp/bvenv/bin/python tools/make_people.py` (bpy 5.x, mpfb2 data at /tmp/ext/mpfb2), then pack `tools/raw/people.glb` into `models/people.glb` with `gltfpack -cc -kn -km -af 15 -at 12 -ar 10`.

## Controllers
Connect a standard Gamepad API controller and press a button with the game in focus. Use the D-pad or left stick to navigate, left/right to adjust sliders, A/Cross to select and B/Circle to go back. Menu/Options starts, pauses or resumes. Left stick moves, click L3 to sprint, LB dashes, A jumps, B crouches or slides. Right stick looks, LT aims, RT fires (hold with LT to charge), Y swaps weapon, X recharges. D-pad left throws a frag, right a shock grenade, down toggles the cloak, up sends a pulse, and LT with D-pad left / right leans. RB is bullet time. Stick sensitivity is under Settings. Disconnecting the active controller pauses the game. Some browsers require a click for sound or fullscreen.

## Threat pulse
Use Q, D-pad up or tap Pulse. The scan reaches 28 metres on the current floor, tags live guards and drones through cover for seven seconds from activation, and is available every eleven seconds. Moving the reticle toward a contact selects it. Red brackets mean the enemy can attack, amber means it is obstructed or out of range. The white brackets mark the analysed target. The readout shows remaining hit points, damage per shot, distance and time to fire if the enemy keeps a clear shot. On larger screens the radar shows guards as squares and drones as circles. A lift ride resets the scanner.

## Bullet time
Press B, tap Bullet Time or press RB/R1 to slow the world to 25% speed for four seconds. The meter recharges over the following eight seconds. Lifts reset both abilities. Movement, aiming, your weapon and the scanner stay at normal speed. Enemy shots travel through the level, so you can sidestep or take cover. 

## Cover and flanking
Toggle crouch with C, B/Circle on a controller, or Low on touch. Hold Z or X to lean left or right, then release to tuck back in. On controller hold LT and use the left or right D-pad button, and on touch use the curved arrows. Press the same side again to return. Crouch slows movement. Leaning raises your view over low cover and exposes you to fire. Move closer to an edge to get around a tall panel.

Guards share sightings, look for low cover, and move around obstacles to reach firing positions on your sides. Watch the other aisle when a guard disappears behind the desks.

## Tests
With `npm run dev` running, `CHROMIUM_PATH=/path/to/chromium node controller-test.mjs` presses every controller button. `?debug` adds `window.__nf` for stepping and staging scenes.

## Sound
Gunshots are the recorded weapon takes from The Dons of London: the KIRI-09 uses the SW9 carbine shots with a street or room tail, guards fire the pistol and drones the Skorpion, with distant versions past 16 metres. Rain, thunder, the driving synth score (a build-up that plays once, then a full-energy loop), the drones' rattling loop, metal clanks and crash landings, and the metallic hit and death sounds (bullets clanging off armour with sparks, robots' servos failing as they collapse, drones shorting out as they drop) were made in ElevenLabs. Rain is loud on the street and muffled inside the lab; the score has its own Music volume slider in Settings. Files are in `public/audio` (copied to `../audio` by the build, sources in `CREDITS.txt`) and the mixing is in `sound.js`.
