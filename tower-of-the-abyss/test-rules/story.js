// Run with "node test-rules/story.js": keeper lines, Herald taunts, the
// innkeeper's secret, banter pairs and recruit name cards.
'use strict';
const fs = require('node:fs');
const source = fs.readFileSync(__dirname + '/../model.js', 'utf8');
const traders = fs.readFileSync(__dirname + '/../traders.js', 'utf8');
const { DB } = Function('Math', source + '\n' + traders + '\nreturn { DB, Traders };')(Object.create(Math));
const story = fs.readFileSync(__dirname + '/../story.js', 'utf8');
const Story = Function('DB', 'addEventListener', story + '\nreturn Story;')(DB, () => {});
let passed = 0;
const ok = (c, m) => { if (!c) throw new Error(m); passed++; };
for (const z of DB.zones) ok(Story.past(z.boss), 'past line for ' + z.boss);
ok(Story.outro('drake', 0).length === 2, 'drake outro = fall + herald');
ok(Story.outro('sovereign', 7).length === 1, 'sovereign outro = fall only');
const d = { clears: [1, 0, 0, 0, 0, 0, 0, 0] };
ok(Story.innkeeper(d) === null, 'no secret after 1 realm');
d.clears = [1, 1, 0, 0, 0, 0, 0, 0];
ok(Story.innkeeper(d)?.length === 1 && d.secret === 1, 'stage 1 at 2 realms');
ok(Story.innkeeper(d) === null, 'stage 1 told once');
d.clears = [1, 1, 1, 1, 1, 1, 0, 0];
ok(Story.innkeeper(d)?.length === 2, 'stage 2 next');
ok(Story.innkeeper(d)?.length === 3, 'stage 3 next');
ok(Story.innkeeper(d) === null && d.secret === 3, 'all told');
const g = { heroes: [0, 1, 2, 4].map((id) => ({ id, hp: 10 })) };
const seen = new Set();
let lines;
while ((lines = Story.chatter(g, seen.size))) { ok(lines.length === 2 && lines[0][1], 'two lines'); seen.add(lines[0][1]); }
ok(seen.size >= 4, 'party 0,1,2,4 has several pairs: ' + seen.size);
g.heroes[1].hp = 0;
ok(Story.chatter({ heroes: g.heroes }, 0)?.[0][0] !== 'Takeru', 'fallen heroes stay quiet');
for (const id of [6, 7, 8, 9]) ok(Story.recruits[id] && DB.classes[id].recruit, 'recruit card ' + id);
console.log('story: ' + passed + ' passed');
