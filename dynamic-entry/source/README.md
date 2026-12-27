# DYNAMIC ENTRY

Bodycam SWAT hostage rescue for the browser, in the style of a viral "super realistic bodycam FPS" clip: wide lens,
dark rooms lit by your weapon torch, grain, a cool washed-out grade and a near-empty HUD.

Play: https://phil526.github.io/dynamic-entry/ (also on trocaderoarcade.com).

## Callout 1: First Sterling Bank (src/maps/bank.js)
Armed robbery at night, nine hostages on two floors. Fast-rope onto the roof, clear the lookout, down the stair hut
to the first floor (manager's office, open-plan office, the glass-walled boardroom = hostage room A), across the
mezzanine, down into the banking hall (hostage room B: tellers, customers, the island desks), then the basement
corridor and the vault where the crew is drilling the cash cage. The route only goes forward.
Three more callouts are on the menu as "Coming soon" (a school, a logistics depot, an apartment block).

## Rules (src/mission.js)
- Shout (F / LB / SHOUT on touch) and a dazed or cornered suspect may give up: hold use (E / X) to cuff him.
  Shooting one who has given up is logged as unlawful force.
- Hold use by a hostage to free them. When a room's guards are alerted one of them takes a hostage and an
  execution clock runs (length by difficulty).
- Debrief: hostages saved and lost, arrests, kills, unlawful force, time, accuracy and a grade.

## Code
Forked from TAKE BACK (Vite 7 + three r180). main.js (loop, lights, torch), post.js (bodycam pass: lens, grain,
grade; a clean pass zeroes NaN pixels before the bloom, which otherwise turned the whole screen black),
weapons.js (AR-9 rifle with a holographic sight whose reticle sits at infinity, Breacher 12 pump shotgun with
shell-by-shell reloads), actors.js (soldier rig for robbers and your team, hostage bodies), gear.js
(balaclavas), mission.js, loadout.js, ui.js, maps/bankprops.js (bank props).

- `?debug` exposes `window.__tb` (`step(n)`, `weapons.pose`); `?debug&nolo&map=bank&god` jumps straight in.
- `npm run dev` (port 3100), `npm run deploy` builds into `dynamic-entry/` (keeps old hashed files).
- tools/play-bank.mjs plays the whole level with a fake Xbox pad and checks every objective.
- tools/make_gun.py bakes the rifle, shotgun and gloved arms in Blender (`--only rifle,shotgun,arms --bake`),
  tools/pack_gun.sh packs them. tools/make_civs.py makes the hostages.

## Credits
- Hostage bodies: MakeHuman (CC0) via MPFB.
- Soldier rig and motion clips: from the Nightfall pipeline in this repo.
- Sounds: ElevenLabs effects from Philip's own account, carried over from Take Back (public/audio/CREDITS.txt).
  The shotgun is the carbine recording pitched down for now.
- Props are modelled in code; NVIDIA's SimReady library was checked first and had nothing that fits a bank
  interior at browser size, so no NVIDIA assets are used yet.
