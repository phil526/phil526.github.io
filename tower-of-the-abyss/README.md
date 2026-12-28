# Spire of the Fallen Star

(Called "Tales of the Abyss" until 28 Dec 2026.)

Legend promises the power of the gods to anyone who reaches the summit of the Transcendent Tower. Few return. Choose four heroes and take a support ally through eight realms of this single-player, turn-based browser RPG.

[Play in your browser](https://phil526.github.io/tower-of-the-abyss/) · [Trocadero Arcade](https://phil526.github.io/)

## Play and edit

Open `index.html` in a browser. For local development or controller testing, serve this folder from your machine with `python3 -m http.server 3000 --bind 127.0.0.1` and open `http://localhost:3000`. The game uses plain JavaScript, CSS and HTML. Art, fonts and music are included.

Choose **New Game** and one of three slots, or **Load Game** to continue. A previous single save appears in slot 1. Each slot has its own party, items, training, recruits, crystals and favourite skills. **Save & return to title** in the game menu lets you switch slots. Starting a new game in an occupied slot requires confirmation and replaces all progress in that slot.

New games open with three animated scenes. Use **Skip** to go straight to party selection, or watch again with **Prologue** on the title screen. The system’s reduced motion setting disables moving scenery and starts the story in manual mode. Use **Next** to advance.

Click a foe to target it. Cycle the attack type with the chevrons beside Attack. Open Skills to choose a class ability or star a favourite. Defend halves the next hit and recovers 4 MP. Items are free actions. A matching weakness adds 50% damage. A resistance cuts damage by 30%. Check the preview when the boss changes form.

- On a keyboard, use arrows or WASD to move, Space to select, Enter to confirm and Esc to go back. Number keys activate rows. Left and Right on Attack change its damage type. Tab cycles targets. Press H for the inn, I for the bag and M for sound.
- On a standard controller, use the D-pad or left stick to move and A to select. B goes back, X opens the bag, Y opens help and Start enters the tower or opens the menu. The bumpers cycle targets in battle. The left bumper opens the inn between rooms. Browsers may require an initial click or button press.

## Sound

Click, tap or press a key to start the music. Open **Game menu → Sound settings** to adjust Japanese voices, music and sound effects. Select **Test** beside Japanese voices repeatedly to hear a different hero each time. M and the speaker button toggle all sound. Your mix is saved on this device across all three slots.

The six playable heroes have 67 Japanese battle calls recorded with ElevenLabs. Nayuta voices the Warrior, Ryu the Knight, Kanade the Priest, ClownAK the Thief, amuro the Mage and Minto the Saboteur. The music dips during a call. The soundtrack was composed in ChatGPT: title, prologue, inn, a field theme per realm, four battle and four boss themes, the final boss, a power-up sting and a victory fanfare (music/*.mp3, looped by soundtrack.js). Scenes without a recording fall back to the synth score. Drowned Shrine and Ghost Sakura borrow a sister realm's field theme for now. Audio plays locally, including in the offline build.

## Battle formation

After choosing four heroes, the formation screen places them two in front and two behind, as in the HD-2D reference clip. Pick a hero, then a spot, to swap them; Suggest puts tanks and blades in front and casters behind. Each card shows how well the hero fits that row.

| Row | Advantages | Drawbacks |
| --- | --- | --- |
| Front (slots 1-2) | Weapon hits +10% | Foes aim single strikes here about twice as often |
| Back (slots 3-4) | Takes 25% less damage while a front-row hero stands; spells +10% | Swung weapons -25% (Thief and Saboteur throw, so no loss); cover is lost once both front heroes fall |

The numbers live in `DB.ROW` in model.js. Group attacks still hit everyone.

## Climbing the tower

Choose the first dungeon in the Lantern Inn or from the party screen. Each floor begins at the Gilded Cart, followed by five rooms and a boss. Pick a path using the map icons and enemy previews. A fountain restores 60% HP and MP. Treasure fights offer gear, elite fights grant rare passives, and an event can lead to a fight. At the Blood Moon Bazaar, more powerful trinkets come with penalties.

All four dungeons are available on every floor. A route change before the first room takes effect immediately. Later changes preselect the next floor, or the next run after floor three. Upper floors increase enemy HP, attack and armor even when revisiting a dungeon.

| Dungeon | Boss | Below half HP | Boss treasure |
| --- | --- | --- | --- |
| Ember Keep | Cinder Drake | Deals 20% more damage | Ancient Crown |
| Briar Hollow | Thorn Regent | Regrows 8 HP per attack | Rose Crown |
| Rimevault | Frost Titan | Gains 3 armor | Ice Diadem |
| Eclipse Spire | Void Seraph | Attacks the entire party | Eclipse Halo |

After each victory, pick one of four cards or skip for a 30% party heal. Each class has 14 passives and eight treasure relics. A hero can claim each effect once per climb. Taking the Mage’s Ruby Wand gives +50% Fire damage and removes both Ruby Wand and Kindling from that Mage’s future choices, including rare versions. Unpicked cards can return after other options have appeared. Existing saves keep bonuses earned before this change.

Every boss gives all four heroes a level, a full recovery, 8 HP, 3 MP, 2 power and 1 armor. Choose one of three abilities per hero. Repeating a choice strengthens it. The final boss reward carries to a future climb and each hero inherits the chosen summit skill at rank one the next time they join a party.

## Class trinkets

The Gilded Cart and Blood Moon Bazaar each have 16 trinkets. On each visit the shop draws two options per equipment slot. At least one option per slot changes on the next visit to that shop. Reopening the menu or reloading the save keeps your current offers. Potions, Ethers and Sun Feathers are always available.

Each hero has **Weapon, Armor, Spirit and Relic** slots. Tap a hero at the shop to compare class bonuses before buying. A filled slot grants its bonus in addition to the trinket’s own effects, including any curse. Replacing an item returns it to the spare pouch. Open **Party → Trinkets** between rooms to unequip an item, switch heroes and equip it in a matching slot. You can inspect the bonuses during combat.

| Hero | Weapon | Armor | Spirit | Relic |
| --- | --- | --- | --- | --- |
| Warrior | +4 Slash | −3 damage below half HP | War Cry adds 15 percentage points | +6 damage against exposed foes |
| Knight | +4 Blunt | −4 damage while guarding or taunting | Bulwark adds 4 shield | Intercept grants 6 shield |
| Priest | +4 Light | −4 area damage | Blessing heals 4 more HP | Pray restores 2 more MP |
| Thief | +4 Piercing | −3 damage from poisoned foes | Venom adds 3 poison | Steal takes 8 extra gold |
| Mage | +4 Fire | −4 damage at 6+ MP | Mana Drain recovers 3 more MP | +5 Ice damage |
| Saboteur | +4 damage against poisoned foes | −3 damage from weakened foes | Toxic Dart adds 2 poison | Detonate deals 4× poison damage |

## The Lantern Inn

The merchant rotates featured weapons and treasures after each room. Each dungeon has six Warded weapons. A Warded weapon trades one point of power for one point of armor compared with its standard version. You can equip or sell your gear even after the merchant stops offering it.

Visiting the inn between rooms is free. The merchant buys and sells weapons and treasure from every dungeon. Equipped class weapons grant permanent power. Unequip the last copy before selling it. Spend XP on permanent stats and AP on a branching skill tree in **Train heroes**. Resting costs 20 run gold and restores the entire party.

Visit **Recruit allies** to meet other travellers. A single support ally adds a party bonus without using a party slot. Pip needs convincing. Orin asks for gold. Sela arrives after reaching floor two, and Fen appears on floor three and asks for victories in two different dungeons. Recruits are permanent. If you already have a travelling companion, a new selection applies to your next climb.

Bosses award 3, 5 and 7 crystals. Use the **Crystal shrine** for permanent health, mana and potion upgrades. Defeat ten foes with the poison tick and spend five crystals to unlock the Saboteur.

Progress saves locally in each browser. The game resumes after the last completed action. Run gold, trinkets, provisions, temporary levels and ordinary passives expire after the climb. The inn keeps its own purse for trading outside a run. Weapons, treasure, permanent training, crystals and recruits survive defeat. Each site and browser profile has its own three slots. Clearing site data deletes them.

## Battle camera (HD-2D)

Battles use an HD-2D camera modelled on a Square Enix battle clip Philip picked. While you choose a command, the camera holds a still wide shot. The far wall and near floor are softly out of focus, and the band where the fighters stand stays sharp.

- **Skills and big enemy spells**: the camera pushes in on the caster for about 0.3 s with a radial zoom blur. It swings round to the target while the painted set moves less than the fighters, which gives the scene depth. When the blow lands, a short warm flash plays and the camera shakes for about 0.3 s, then cuts straight back to the wide shot.
- **Basic attacks and ordinary enemy blows**: a shorter push and a light shake.
- **Heals, guards and items**: a gentle push in and out with no shake.

The field dims a touch and takes on the spell's colour while a move plays, and spells get a soft bloom.

Spell effects (effects.js) are drawn at full resolution on three layers: a solid layer above the fighters, a screen-blended light layer above them and a floor layer beneath them. Skills raise a magic circle and light column under the caster; strong blows land with soft light shafts, a ground shock ring, drifting embers and smoke. Party heals bloom on every hero, wards are thin bubbles, and the party panel fades back while a move plays.

Bosses open with an entrance, a few lines of dialogue and an aura power-up (bossfight.js); press any button to skip. Heroes, foes and bosses are ChatGPT sprite sheets (sprites/, built by tools outside the repo) with the old code-drawn fighters as a fallback. Hit sparks are small gold stars, with no white bursts or white speed lines. The menus and health bars never move. On portrait screens the camera moves less, and with the system's reduced motion setting it stays still.

## Where to make changes

- `camera.js` holds the shot timings, shake strength and which moves get the big camera. `hd2d.js` and `hd2d.css` draw the depth of field, zoom blur, bloom, spell light and flash.

- `model.js` holds classes, rooms, combat rules, progression, gear and loot. Initiative IDs 0–3 identify heroes in party order. IDs 4–6 identify enemies.
- `relics.js` draws the reward card illustrations for class passives and treasure relics.
- `game.js` manages rendering and input. `saves.js` reads and writes the three slots. `commands.js` handles the combat menu. `dungeons.js` draws dungeon previews, crests and weather.
- `opening.js` draws the title and animated prologue. `ambience.js` animates the six battle landscapes.
- `tower.js` holds companions, blessings and promotions. `inn.js` manages training and the permanent merchant. `traders.js` and `equipment.js` manage trinkets and the two travelling shops.
- `heroes.js`, `monsters.js`, `wilds.js`, `poses.js` and `effects.js` draw the combat animations. Backgrounds and portraits were generated for this prototype. `wares.js` draws the item illustrations.
- `music.js` mixes and plays the score, effects and voice clips. `mixer.js` provides the volume controls. `score.js` and `foley.js` generate music and effects with Web Audio.
- Each `audio/` script lists a hero’s lines, cue offsets and lengths in seconds, and a base64-encoded mono MP3. The cues follow the skill list in `model.js`, then the extra attack styles in order. The recordings play without any account or API key.
- Font licenses for Cinzel, Literata, Jersey 10 and Jersey 15 are in `art/OFL*.txt`.

## Checking the game

Use Node.js 20 or newer. These tests exercise combat, training, saves, dungeons, promotion, shopping and all 24 class bonuses.

```sh
node test-rules/check.js
node test-rules/audio.js
node test-rules/saves.js
node test-rules/rewards.js
node test-rules/effects.js
node test-rules/formation.js
node test-rules/lodge.js
node test-rules/realms.js
node test-rules/tower.js
node test-rules/traders.js
node test-rules/trinkets.js
```

For a two-person playtest, take the same four heroes in a different order. One player can seek out elite fights while the other visits fountains. Compare the trinkets and abilities each hero has earned by the third floor.
