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
- house.js: The Main House (Chapter 1 only, hidden from Free play), night or day. Entrance hall, offices, gallery,
  then the top floor and the trap room: chair with cut ropes, food tray, camera on a tripod, a work light aimed at the
  chair, four breakable window panes (`map.panes`). FLOORS / ROOMS / TRAP export the layout.
- common.js: looks (fog, light, exposure per map), sky, slabs, stairs, rails, window backdrops, materials.

## Code (src)
- main.js: renderer, lights, player, objectives, loop. `?debug` exposes `window.__tb` with `step(n)`;
  `?map=block&time=night&diff=hard` starts a map straight away; `?debug&god` makes you unkillable.
- kit.js: the world builder (merged boxes, colliders, ramps, lamps) and every prop. Set `w.lift = y` to stand beds,
  lockers, tables and chairs on an upper floor.
- mats.js: the weathering shader (peeling paint, plaster, brick, rust, damp, tiles, puddles), with photographed
  grime detail from textures/grunge.wall.webp (R upper paint, G lower paint) and grunge.cf.webp (R ceiling, G floor).
- post.js: depth-only ambient occlusion (AOPass), bloom and the bodycam pass (lens, fringe, grain, grade, hurt tint, face mosaic).
- actors.js: soldiers (Nightfall's rifleman rig and mocap clips) repainted in the shader, in linear light: black
  multicam-style kit for the squad, desert three-colour camo for the enemy (each team needs its own
  customProgramCacheKey or three reuses one shader for both). Enemy AI picks cover (cover.js), walks there on the
  grid (nav.js), hides and peeks, some flank (G.onFlank fires a squad call). Squad AI follows the trail, takes the
  nearest cover in a firefight, changes magazines.
- gear.js: kit bolted on to the bodies (squad: NVGs, IR strobe that blinks in night vision, radio and whip antenna,
  pouches; enemy: shemagh, chest rig, radio), placed against the body measured in its rest pose.
- cover.js / nav.js: cover points from the world boxes (low cover shoot-over, tall cover lean) and a 0.5 m walk grid
  with string-pulled paths. throwables.js: frag (G / RB) and flashbang (X / LB), bounce, blast, stun, white-out.
- Night vision: N / D-pad up (post.js `nv` uniform plus an IR lamp on the camera). Squad comms: G.comms(who, what)
  in main.js, voice files cm-*.mp3, never two at once, chapter lines hold them off.
- weapons.js: loads models/viewmodel.glb (7.62 battle rifle with 1-6x scope, .45 race pistol, gloved arms) and animates bolt, slide, magazine and hands;
  the old box-built guns stay as a fallback until it loads.
- chapter.js: Chapter 1 (Philip's story). Briefing card, the checkpoint opening (searchlight or day contact, siren),
  the house, the trap scene (our own gunship, makeHeli), the hospital trolley scene and the end card. Squad: Officer
  Matthews (player), Carl Richards, Rick Owens. Voice lines via `A.say('vo-...')` with subtitles (`line()`).
  Hooks from main.js: onStart, objective, done, trap. Actors take a `script(dt, s)` that replaces their AI in scenes.
- breach.js: doors, glass and supply. kit.autoDoors() hangs a door (one leaf up to 1.5 m, a pair up to 3.4 m) in
  every floor-level hole World.wall cut (`w.doorways`; a hole with `open: true` is left empty). Shut doors are thin
  solid boxes flagged `door` (nav ignores them via `w.noDoors`; soldiers push them open within ~1 m). E / pad X /
  USE opens or closes; V / right stick / KICK kicks (metal 2 kicks, timber 1; the last one slams it open and stuns
  anyone close behind). Every window is glazed (`glass: 'none'` for an empty frame); shootGlass() breaks every pane
  along a round's path (player and enemy rounds), blast() for grenades; fx.shatter() drops shards that lie on the
  floor. Ammo crates: placed near the spawn, each objective and each enemy group, refill reserves and grenades.
- Revive: at 0 health with a team mate alive (not in a scene) you go down (main.js goDown) instead of dying; the
  nearest team mate paths over (actors.js reviveMind), kneels for 4 s and you get up with 45 health. 30 s to bleed
  out, 8 s less each time; hits while down shorten it.
- Melee (V / right stick): kicks the door in front, else a rifle-butt strike within 2 m (160 damage), else breaks glass.
- kit.dressFacades(): plinth, gutter, downpipe, air conditioners, meter boxes, vents and cables on outside walls.
- Round 4 effects. post.js Bodycam uniforms: ko (half conscious: swimming, radial smear, double vision, tunnel,
  drained colour), lid (eyelids closing top and bottom), shock (blast ring), dirt/glare (lens smudges that catch
  bright light, red halation), haze (inside a smoke screen), ghost + GrabPass (flashbang after-image: a frozen copy of
  the picture). main.js drives them each frame from P.deaf, P.ghost, being down, low health or G.scn.ko/lid/heart/
  breath/glare in story scenes. audio.js daze(k) closes a low-pass on the world mix, body(heart, breath) plays the
  in-head loops; muffle(true) holds it for story scenes. G.slowT gives slow motion.
- throwables.js: frag (fireball, dust ring, debris chunks, lingering lit smoke, deafness), flashbang (after-image),
  smoke grenade (B / D-pad left / SMOKE; 2 per map, crates refill): 13 s of output, 32 s in all; Lambert billboards so
  lamps and the torch light it; blocks(a, b) is checked in actors.sees so it blinds both sides; hazeAt() for the camera.
- chapter.js trap: helicopter side-on with an open red-lit door, door gunner and rotary gun (H.aim), burning-city sky
  card at night, rotor wash shake and ceiling dust, windows blow inward (fx.shatter n/speed), plaster chunks and dust
  clouds, slow-motion hit, then eyelids and blur; hospital uses lid/ko instead of black fades.
- fx.js, audio.js (every sound is a recording, see public/audio/CREDITS.txt), input.js (keyboard/mouse, Xbox pad in Edge, touch), ui.js.

## Build and publish
    npm install
    npm run dev        # http://localhost:3100
    npm run deploy     # builds into ../ (take-back/index.html, assets/, audio/)
Difficulty: Easy, Normal, Hard, Veteran (DIFF in main.js), picked in the menu or changed live from the pause menu.

## The guns and arms (tools/make_gun.py, Blender 5.3 bpy)
Round 2 (26 Dec): rifle() is now our own SCAR-H / HK417-family battle rifle (the old M4 is kept as rifle_m4()),
pistol() a long-slide .45 with compensator, a hollow slide nose whose side windows show the gold barrel, weapon light and red dot (old one: pistol_poly()); the hip pose (pTilt) turns it inward so that flank shows. Scope axis y = .062,
eyepiece lens z = -.0076 (r .0168), objective z = -.2505; pistol dot window centre y = .0565.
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
    node tools/chapter.mjs night              # plays Chapter 1 from the menu to the end card, screenshots to /tmp/ch2

## Art and sound
Textures: CC0 Poly Haven finishes (via npm fitout-assets). Grime detail: three Nano Banana images made in
ElevenLabs (flow 87d9Jj52zrYtrxZIAYTD), turned into tileable high-pass detail maps. Soldiers and carbine sounds copied from Nightfall.
New sounds: ElevenLabs, see public/audio/CREDITS.txt.
Props: NVIDIA SimReady Assets (huggingface.co/datasets/nvidia/simready-assets), CC BY 4.0. Simplified and re-textured for TAKE BACK
(models/nvidia_props.glb, placed with src/simready.js; the credit is also on the end card).

### Round 4b: textures and simpler controls (26 Dec 2026)
- `mats.js` surfaces now use each finish's ORM map (AO in crevices, roughness break-up), plus plaster hairline cracks, aged/cracked tiles with grimy edges, scuffed and dusty floors, road repair patches, cracks, sealant lines and oil stains, and leak tide-marks on ceilings. The house carpet and gallery runner use the burlap weave.
- Controls: touch went from 13 buttons to 8. RELOAD turns into OPEN/CLOSE at a door; one grenade button (tap throws, hold changes type, label shows the chosen one); LIGHT (tap torch, hold night vision). Pad: RB throws the chosen grenade, LB or D-pad left/right changes it. Settings and Controls are one Options page.
- Fixed in `input.js`: a pad button checked twice in a frame lost its second action, so D-pad night vision / light and B crouch never fired.

### Chapters 2 and 3 (26 Dec 2026)
The story continues from Chapter 1 (arc "Burned": OVERWATCH sold the team; Halberd Group, a private military
company, does the dirty work; Matthews is branded a traitor and his bodycam card is the proof).
- storykit.js: shared story pieces. Halberd's stencilled crates and mark, the Vrana Brigade's crow tag, the
  surveillance board in the trap room, rain (`makeRain`), `powerCut`, `spawn`, `follower` (an unkillable civilian
  who walks your trail), `later` (a delay on the game clock), `searchlight` (a sweeping spot that locks on when it
  has had you in its light; smoke and walls break it).
- ch2.js, Chapter 2 "Critical Condition": Part A on wards.js at night (`time: 'night'`): wake-up scene with Dr Varga,
  pistol only, kit in the records room (vest, NV, torch), power cut, Halberd fast-rope in, militia and Halberd fight
  each other (`G.factionWar`), rifle off a dead contractor, the safe (0419), east stairs. Part B on hospital.js:
  escort Varga down the back corridor, the helicopter's searchlight over the bay. Part C on maps/road.js (hidden):
  on rails in the back of the ambulance (`G.rail`), trucks are `G.targets` (kill the driver, the shooters, or wreck it).
- Chapter 2 doubled (26 Dec): five parts, each its own restart point. wards -> maps/basement.js (hidden; pharmacy,
  plant rooms, generator hall: `map.gen.on()` brings the tube lights back, then a hold against waves, the morgue
  where Varga hides, the service lift) -> hospital (more Halberd in the corridor and bay, then the gatehouse and a
  gate hold; Varga brings the ambulance to the gate) -> road (9 trucks over ~2 minutes; a roadblock rams the
  ambulance off the road) -> maps/docks.js (hidden; rain, the crash at the dock gate, container yard under the
  crane's searchlight, warehouse, then hold the jetty against waves and the helicopter while Varga starts the boat).
  All of Chapter 2 was re-voiced with ChatGPT on 27 Dec (tools/voice-lines-ch2.md); the ElevenLabs takes are in public/audio/elevenlabs-ch2/.
  Lamps with power 0 no longer take a slot in the light pool (main.js updateLights).
- ch3.js + maps/city.js (hidden), Chapter 3 "Dark Network": the news screen, rooftops under two searchlights, the
  night market with a Halberd drone (shootable, `G.targets`), the dead metro (NV), the safe house: Nadia Kerr cracks
  the card while you hold the door for 90 seconds. Checkpoints (`opts.cp`): market, metro, safe house.
- ch4.js + maps/hollow.js (hidden), Chapter 4 "Hollow Ground" (27 Dec): the dry river under the old bridge, the
  washed-out gap under the perimeter wire, the motor pool (two floodlight masts you can shoot out, `map.masts` as
  `G.targets`; a sniper on the water tower), the comms block (server room hold, 90 s from both doors, the files on
  screen at 40 s), the alarm and OVERWATCH, Richards' and Owens' dog tags from their lockers (`G.items` 'tags'), the
  launcher from the armoury, then the airstrip at dawn: RAVEN (makeHeli) circles with a searchlight and a door gun,
  hangs still to fire every 13 s, takes 380 per rocket hit (3 rockets), falls onto the fuel bowser. Spare rockets at
  the hangar door. Varga's car comes through the gate. Checkpoints: pool, comms, burn (after the upload), strip.
- The launcher (ch4.js `launcher`): once carried, `G.launcher` is set and the frag button fires it (main.js hook next
  to the grenade code). The tube rises into view, the rocket steers a little towards the helicopter when it's within
  ~20° of it, and anything else it hits goes off like a frag.
- ch5.js + maps/airfield.js (hidden), Chapter 5 "Take Back the Line": the field and the culvert under the
  embankment, airport security (`faction: 'guard'`, navy, no gear, scripted: they patrol, shout and run for the alarm;
  a melee hit knocks them out, a bullet kills them and both are counted on the last card), Hangar Three (a cargo
  plane and the fake team's film set; `faction: 'imposter'` wears TB-07's black kit), their bodycam (`G.items`
  'fakecam'), the control tower (switchback stairwell, flights with a thin underside so the one above leaves
  headroom), the cab's 75 s on-air hold with the footage on every console screen, Voss on the roof (900 hp), then
  Colonel Hale's reveal and the ARREST / END IT choice, each with its own epilogue and the credits card.
  Checkpoints: hangar, tower, cab, roof. A `reach` objective with `ys: true` also needs the player within 1.6 m of
  its `y` (the tower cab and roof sit over the same x/z as the ground floor).
- `fence()` in kit.js takes a base height as its last argument (the airfield fence stands on its embankment).
- Colonel Hale is `faction: 'colonel'` (olive service green, maroon beret and badge in gear.js). `makeRain` (storykit) now
  varies streak length, keeps drops off the lens and adds splash flecks round your feet (Chapters 2, 3 and 5).
- Rockets that hit the helicopter or burst in the air use ch4.js `airburst` (no ground dust or debris left in the sky).
- `flood()` glows only show from in front of the lamp. Ch5's epilogue lines play over painted stills (ch5.js `still`).
- Loadout rules a map can set: `loadout: 'pistol' | 'none'`, `ammo`, `kit`, `nv: false`, `torch: false`, `hp`.
  No revive after Chapter 1 (`chapter.noRevive`); squad radio chatter is off after Chapter 1.
- Factions (actors.js skin + gear.js): `brigade` (desert camo, default enemy), `halberd` (charcoal, NV and plates),
  `doctor` (teal scrubs, cap, mask), `civ` (plain dark clothes), `guard` (airport security, navy), `imposter`
  (an enemy in TB-07's own black kit).
- Chapter 1 now ties in: OVERWATCH speaks in the house and in the trap, Halberd crates in the courtyard, the crow on
  the walls, the board of photographs of your team in the trap room, the helicopter repainted matte charcoal with
  Halberd's mark and tail number, the surgeon is Varga, and the end card offers Chapter 2.
- Theatre Two (theatre.js, `buildTheatre` + `TH`): Chapter 2 opens in a clean operating theatre at the south end
  of the wards (z 6 to 15.6) with Varga and three theatre staff, before the ragged, sandbagged military corridor.
  Inside it the exposure drops (x.62) and the bloom is held low, or the white walls turn to milk.
- Theatre staff and Varga use the Nightfall doctor models (actors.js `STAFF`: voss = Varga, ishii, okoro, tanaka;
  CC0 MakeHuman, same rig as the soldiers; `staffReady()` loads them lazily, `STAFF_ALIAS` maps missing clips).
  `soldier.talk > 0` moves the mouth morph; they blink.
- loot.js: on maps with `map.loot` (Chapters 2 and 3) dead enemies carry 1-2 magazines and maybe a frag; walk over
  a body to take them. With only the pistol, look down at a body (or have no door in reach) and press E / pad X /
  touch TAKE to take his rifle.
- Tests: /tmp/tb3/run.mjs drives a chapter (`__tb.chapter.begin('easy','night',n)` then the story card's button).

## Sealed maps, route marker, smarter enemies (26 Dec)
- **No way out of the level**: `World.solid` now accepts its corners in any order (one stair-rail collider had been
  inverted and did nothing, which let you step off the teal stairs). Invisible walls close the stair-top gap, the
  gap at the end of the ward corridor, the day room's north door, the hospital corridor's side doors, the road past
  the back gate, the docks fence ends and (Chapter 2 only) the way back to the hospital lobby. Checked by flooding
  every walkable spot from the spawn with the player's own collision (`/tmp/tb4/leak.mjs` in the session; easy to
  recreate: BFS over `world.collide` + `world.ground`).
- **Route marker** (`src/routes.js`, `updateMarker` in main.js): every objective has a walking route baked the same
  way (flood from where the last objective ends, pulled straight where a body-wide line is clear). The diamond sits
  on the next corner, the distance is what is left along the route, it is held at the screen edge with an arrow
  when off to the side or behind, and gold chevrons on the floor trace the next 17 m for 9 s after a new objective
  (and again if you stand about for 12 s without getting closer). Objectives with no baked route (moving targets)
  use a short path from the soldiers' nav grid. Re-bake after moving walls or objectives.
- **Enemies** (actors.js, cover.js): every wall end and door frame now gives corner cover; when nothing built will
  do, `corner()` finds a spot on the fly that hides them (crouched behind something waist-high, or round a corner
  with a lean spot). They run for cover when hit or when your gun is on them in the open, duck back when aimed at
  while peeking, reload behind cover (about 26-31 rounds), ask the others for covering fire when they move, run from
  a frag that lands near them, and call out (contact, moving, flanking, reloading, man down, grenade, lost him) as a
  caption at the lower left with a shout. The bare back corridor in Chapter 2 got barricades to fight from.

## Developer mode

Menu > **Developer**, pause > **Developer**, or the **`** key while playing. `src/dev.js` holds the switches
(saved in `localStorage['tb.dev']`, separate from game saves); `devFrame()` in `main.js` applies them each frame.

- Player: god mode, infinite ammo, infinite grenades, one-shot kills, move speed 0.5–3×.
- Enemies: AI on / frozen, shooting on / off, accuracy 0–2×, damage 0–3×, labels over their heads (what each is doing).
- World and camera: game speed 0.25–2×, bodycam lens, grain, bloom 0–2×, route trail always on, frame-rate readout.
- Actions in game: refill, kill all hostiles, skip the current objective.
- Jump to any part: Ch1 checkpoint / house, Ch2 wards / basement / hospital / road / docks, Ch3 city.
- A "DEV · n" tag shows on the HUD while any switch is changed; Reset puts everything back.

## Loadout, inventory and touch aim

- **Loadout** (`src/loadout.js`): a screen before every level (not cut-scene maps). Rifle build (standard / extended
  mags / armour-piercing), pistol build (standard / extended / hollow point), armour (light / plate carrier / heavy,
  changes move speed and damage taken via `G.armour`), grenade mix (as issued / assault / breacher / cover, shares the
  level's own grenade count). Builds change `SPECS` at Deploy. A level that takes kit away (`map.loadout`) shows the
  row as locked with the reason. Saved in `localStorage['tb.loadout']`. `?debug&nolo` skips the screen for test scripts.
- **Inventory**: Pause > Inventory, or the I key. Equip either gun, pick the ready grenade, torch on/off, health and
  armour, and the story items you carry (`G.items` gets `kit` and `card` in Chapter 2).
- Gun pictures in `ui/` are side renders of `viewmodel.glb` with the arms hidden (`/tmp`-style script: clone `W.c.g` /
  `W.p.g`, orthographic camera from +X, `G.T` is exposed under `?debug`).
- **Touch AIM** is a toggle: one tap raises the sights, the next lowers them (`I.aimLatch`, cleared on a new map,
  death or the menu).

## Blood, gore and deaths (26 Dec)

Options > Blood and gore: Full / Blood only (no limbs off) / Off. Developer > "Limbs off on every kill".

- **actors.js `hit()`**: per-bone capsules (head, two torso pieces, upper/lower arms and legs). Returns `{ t, head,
  bone, pt }`; `pt` is the blood point a little inside the capsule. Severed parts are skipped.
- **gore.js** (`G.gore`): `hit()` throws the entry puff (out in front of the cloth, where the shooter sees it), the
  exit spray and cloud, blow-back, spatter and wall runs (`visRay()` skips invisible collision boxes, or blood hangs
  in the air), the wound soak and lens blood. `kill()` picks the death: head (drops at once: back, slumped forward
  or turned aside), legs (leg taken out sideways, falls to that side), fallfwd (die1/die3 clip first), twist (spun by
  a shoulder hit), drop, blown (frag). Every fall gets a lean so he goes over rather than sits. A running man carries
  his speed. `sever()` clones the mesh for the flying limb (the rest of the clone collapses to the JOINT, not the
  pelvis, or the limb stretches into a spike), torn caps both sides, spurts. Pools start at the stump or wound.
- **ragdoll.js**: verlet, 21 points, sticks, push-apart braces, soft knee/elbow hinges that add no energy (a hard
  hinge threw bodies metres), neck/head/shoulder cones. Bodies collide with other bodies as capsules (`CAPS`).
  Ground friction slows a slide at a steady rate; heavy damping after 1.1 s; sleeps when still. At most 7 move.
- **blood.js**: `Spray` (one Points cloud + streak lines), spatter atlas, pool shader (lobed noisy edge, near-black
  centre, capped sky sheen and capped light glints so a torch never makes a white disc, dries from the rim),
  `soakMaterial` (wounds stored on the unposed skin; the soldier mesh is quantized, ~8736 units per metre), stumps.
- **post.js `lensB`**: out-of-focus blood on the lens (refracted, blurred, a rim and one highlight), slides down and
  clears in a few seconds.
- Test drivers (not in the repo): one enemy at a time, frame sequences at 0-4 s plus close-ups; a motion check for
  pops, back-and-forth jitter and bodies that never settle. Hide `G.crumbs` (the floor route arrows) in test shots or
  they show up as a white glow on the ground.

## Ten improvements (27 Dec)
- RAVEN makes low passes straight over you (camera shake), the crash fireball lights the ground, and Varga's car drives in to pick you up (ch4.js).
- Blender models: tools/make_plane.py (cargo plane, VAREK CARGO livery drawn on a canvas in maps/airfield.js), tools/make_launcher.py (the launcher).
  Pack with `npx gltfpack -i tools/raw/... -o models/... -cc -kn -km -kv -vtf` (without -kv -vtf the UVs are dropped). Packed meshes load as
  mesh_N under a named node, so name them by the parent.
- The tower cab glass leans out like a real control tower; rain runs down it.
- Hale: grey hair, a fuller beret, his mouth moves on his lines and Soldier.gesture() turns his arms for an explaining hand and open hands.
- Skies (maps/common.js sky): `dawn` (0..1, raised through Chapter 4 and by the RAVEN fight) and `storm` (a cloud deck lit from below; `flash` for lightning, faded on game time by whoever sets it). Chapter 5 throws lightning and thunder every 20-40 s.
- Wet world (src/wet.js): lamps smear streaks of light across wet ground towards the camera; rain rings round your feet.
- Voices: all 54 Chapter 2 lines (tools/voice-lines-ch2.md) and all 56 Chapter 4-5 lines and four of the five spoken ending lines are voiced with ChatGPT speech (27 Dec), listed with keys in tools/voice-lines-ch45.md. Voiced lines duck the ambience bed (audio.js say()), and chapter.js line() keeps a subtitle up for at least the length of its recording.
- Graphics: Options > Graphics Fast / Smooth / Sharp (Fast: 0.8 resolution cap, no shadows, no AO, lighter rain), Options > Frame rate.
  Measured in Chapters 4-5: Smooth 880-1,270 draw calls and 1.4-2.3 M triangles a frame; Fast 260-715 and about 0.5 M.
- Dead men drop their rifles (actors.js dropGun: the rifle triangles are the islands of the soldier mesh moved only by hand_r; the dead
  man gets a copy of the mesh without them, sharing the vertex buffers). Stumps have skin and fat, muscle fibres, a broken bone with marrow, torn flaps.
- Debug only: G.dmgLog counts the damage you'd have taken per objective (even in god mode), for difficulty runs.
