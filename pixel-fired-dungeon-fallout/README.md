# Pixel-Fired Dungeon Fallout

A single-player, turn-based dungeon run for a modern browser. Four of five heroes climb the Ember Keep. Choose a route through five rooms, then fight the Cinder Drake.

[Play in your browser](https://phil526.github.io/pixel-fired-dungeon-fallout/) · [Trocadero Arcade](https://phil526.github.io/)

## Play and edit

Open `index.html` in a browser to play. For local development or a controller test, serve this folder from your machine with `python3 -m http.server 3000 --bind 127.0.0.1` and open `http://localhost:3000`. The game uses plain JavaScript, CSS and HTML. All art and music are included.

Click or tap a foe to target it, then select a skill. Switch targets with Left, Right or Tab. Up and Down select a command. Use the arrow keys or WASD to move, Space to select, Enter to confirm and Esc to go back. Number keys activate actions directly. I opens inventory and M toggles audio. For a standard controller, press a button to connect, then use the D-pad or left stick and A to select. B goes back, X opens the bag, Y opens help and Start enters the dungeon or opens the game menu. Browser support for controllers varies. Some browsers require a click before playing audio.

Saves use local storage when available. Reloading the same page in that browser resumes the last completed action. Ending a run clears its party and temporary bonuses. File URLs may get separate storage from a hosted copy.

## The Lantern Inn

Open **Inn** from party selection or between rooms. Press H on the keyboard or the left bumper on a standard controller. The inn does not consume a room. Bram offers three services.

- **Merchant** lets you buy and sell ten class weapons and four kinds of treasure. Select an item to see its price and who can use it. Select Equip to apply its Power bonus. Unequip the last copy before selling it. Bag → Dungeon loot lists everything you carry.
- **Train heroes** shows all five heroes. Each stat upgrade costs XP and raises that hero’s level by one. Spend AP in either branch of the skill tree. Improve a starting skill once, learn the ability below it, then strengthen that ability. The battle menu adds learned commands automatically. Keys 5 and 6 use them directly.
- **Rest** restores the entire party’s HP and MP for 20 gold between rooms. A fully rested party pays nothing.

Each victory awards a weapon, treasure and gold. Every participating hero receives 12 XP and 2 AP for a standard battle, 18 XP and 3 AP for a hard battle, or 24 XP and 4 AP for the boss. These rewards are yours even if you skip the four bonus cards. The first 15 gold is a one-time gift. A boss clear adds another 10 gold.

Gold, items in Dungeon loot, equipped weapons, levels, XP, AP and skill ranks survive victory, defeat and ending a run. Consumables and ordinary card bonuses last one run. A chosen boss bonus carries into that hero’s next run. Each browser and site has its own save.

## Where to make changes

- `model.js` holds the classes, skill costs, room graph, events, monsters, passives and combat math. Initiative IDs 0–3 identify party members in pick order. IDs 4–6 identify the enemies.
- `game.js` draws each screen, reads input, saves the run and applies room rewards. The map is drawn on a canvas with interactive room buttons.
- The stylesheets in this folder include desktop and portrait layouts. One rem is one scaled game pixel.
- `heroes.js`, `monsters.js` and `effects.js` draw the combat sprites and spell effects. Backgrounds and portraits were generated for this prototype.
- `inn.js`, `inn.css` and `wares.js` handle training, merchant interactions and item illustrations.
- `music.js` generates the original score and sound effects using Web Audio.
- Font licenses for Cinzel, Literata, Jersey 10 and Jersey 15 are included in `art/OFL*.txt`.

## Checking balance

With Node.js 20 or newer, run `node test-rules/check.js` for rule checks, `node test-rules/lodge.js` for trade and progression checks, and `node test-rules/balance.js` for simulated runs across different strategies. These tests work directly with the model. The percentages describe automated strategies, not human players.

For a two-person playtest, try the same four heroes in a different order. One player can seek out elite fights while the other takes the fountain. Compare HP, MP, items and passives on reaching the boss, then try a run without the Priest.
