# NIGHTFALL
A Three.js bodycam FPS in Shinjuku, Tokyo, 2097. Follow the winding route through the night market and under the elevated railway to the guarded entrance, or take the marked service alley on the left into reception. Four additional drones patrol the outdoor approach. Your buyer wants the K-09 microchip. Cross Research 02 to reach the lift. Climb through Fabrication, Cryogenics, Robotics and Neural Link to the 05F Server Vault. Each floor has cybernetic guards and two patrol drones. Use E, A/Cross on controller or the touch prompt to ride each one-way lift and collect the chip in the vault. Each ride restores up to 30 health and fully recharges your weapon.

Use a recent WebGL 2 browser with hardware acceleration. Play at https://www.trocaderoarcade.com/nightfall/. For development use Node 22.12+, `npm ci`, then `npm run dev`. Run `npm run build` to regenerate dist.

WASD moves. Shift sprints. Mouse or arrows look. Hold left click or Space to fire, right click to focus, R to recharge, V to wipe rain off the bodycam lens, P or Escape to pause. Camera shake and sensitivity are adjustable under Settings.

## Story (prelude)
Neo Tokyo, 2099. A techno bounty hunter is hired by an unknown benefactor to take the K-09 chip from the Sanei Labs vault. A fresh Deploy plays the contract cutscene (`story.js`, painted stills in `story/`; A / Enter / click for the next line, B / Esc / Skip to skip). The 05F vault is empty ("too quiet"); taking the chip seals the vault with a red alarm, then the ending plays: the ambush, the benefactor's betrayal, the kill, his body taken for his gene, and fifty years later he wakes in a military lab. The menu then reads Prelude complete.

## Look
The street is a thunderstorm at night. Apartment blocks use a world-space facade shader (brick, stone and tile fronts with window grids, lit rooms, sills and rain stains, `facade.js`) with fire escapes, AC units and drainpipes. The road has mirror puddles with rain ripples and rough wet tarmac between them. Neon signs are drawn as bent glass tubes, with picture signs on the upper floors. Rubble, newspapers, cones, caution tape, barriers, a wrecked saloon, burning barrels and steaming manholes dress the route (`debris.js`). Lightning strikes over the street with a sky flash and thunder (`storm.js`). Rain beads on the bodycam lens refract the picture and run down the glass (`lens.js`). The post pass adds distance blur, shallow focus when aiming, wide neon bloom and haze. The KIRI-07 is a modern carbine with a red-dot sight, gloved hands and a mission watch (`rifle.js`).

## Street people
Neo Tokyo's pavements are busy with ordinary people and cyber humans going about their business (`people.js`). Twelve people are built in Blender by `tools/make_people.py` from the MakeHuman base body (CC0 assets from makehumancommunity/mpfb2) with real proportions, painted faces, hair, layered clothes, baked shading and, for the cyber humans, chrome limbs, face plates, visors, fibre-optic hair and glowing implants. They walk with umbrellas, phones and bags, stand about phoning, smoking, leaning, chatting or looking up at the signs, and a vendor cooks at the noodle stall. Walkers step round obstacles, the player and each other. Gunfire sends everyone running and dropping their umbrellas. Rebuild the cast with `/tmp/bvenv/bin/python tools/make_people.py` (bpy 5.x, mpfb2 data at /tmp/ext/mpfb2), then pack `tools/raw/people.glb` into `models/people.glb` with `gltfpack -cc -kn -km -af 15 -at 12 -ar 10`.

## Controllers
Connect a standard Gamepad API controller and press a button with the game in focus. Use the D-pad or left stick to navigate, left/right to adjust sliders, A/Cross to select and B/Circle to go back. Menu/Options starts, pauses or resumes. Move with the left stick, hold L3 to sprint and look with the right stick. LT/L2 focuses, RT/R2 fires and X/Square recharges. Stick sensitivity is under Settings. Disconnecting the active controller pauses the game. Some browsers require a click for sound or fullscreen.

## Threat pulse
Use Q, LB/L1 or tap Pulse. The scan reaches 28 metres on the current floor, tags live guards and drones through cover for seven seconds from activation, and is available every eleven seconds. Moving the reticle toward a contact selects it. Red brackets mean the enemy can attack, amber means it is obstructed or out of range. The white brackets mark the analysed target. The readout shows remaining hit points, damage per shot, distance and time to fire if the enemy keeps a clear shot. On larger screens the radar shows guards as squares and drones as circles. A lift ride resets the scanner.

## Bullet time
Press B, tap Bullet Time or press RB/R1 to slow the world to 25% speed for four seconds. The meter recharges over the following eight seconds. Lifts reset both abilities. Movement, aiming, your weapon and the scanner stay at normal speed. Enemy shots travel through the level, so you can sidestep or take cover. Recharging the Kiri now takes 0.96 seconds.

## Cover and flanking
Toggle crouch with C, B/Circle on a controller, or Low on touch. Hold Z or X to lean left or right, then release to tuck back in. On controller use the left or right D-pad button, and on touch use the curved arrows. Press the same side again to return. Crouch slows movement. Leaning raises your view over low cover and exposes you to fire. Move closer to an edge to get around a tall panel.

Guards share sightings, look for low cover, and move around obstacles to reach firing positions on your sides. Watch the other aisle when a guard disappears behind the desks.

## Sound
Gunshots are the recorded weapon takes from The Dons of London: the KIRI-07 uses the SW9 carbine shots with a street or room tail, guards fire the pistol and drones the Skorpion, with distant versions past 16 metres. Rain, thunder, the driving synth score (a build-up that plays once, then a full-energy loop), the drones' rattling loop, metal clanks, bullet pings and crash landings were made in ElevenLabs. Rain is loud on the street and muffled inside the lab; the score has its own Music volume slider in Settings. Files are in `public/audio` (copied to `../audio` by the build, sources in `CREDITS.txt`) and the mixing is in `sound.js`.
