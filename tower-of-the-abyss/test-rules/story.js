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

// Hero quests: steps at 1, 3 and 5 realms, standing heroes only, perk on later climbs.
{
  const data = { zone: 0, clears: [0, 0, 0, 0, 0, 0, 0, 0], crystals: 0 };
  DB.lodge(data);
  const g = DB.start([0, 1, 2, 4], data);
  g.enemy = { type: 'boss' };
  g.heroes[1].hp = 0;
  let steps = DB.quest(g, data);
  ok(steps.length === 1 && steps[0][0] === 0 && steps[0][1] === 1, 'first boss: one scene, Kaito part 1');
  steps = [steps, DB.quest(g, data), DB.quest(g, data)].flat();
  ok(steps.map(([id]) => id).join() === '0,2,4', 'next wins: Hikari, Shion (Takeru has fallen)');
  ok(DB.quest(g, data).length === 0, 'part 2 needs 3 realms');
  data.clears = [1, 1, 0, 0, 0, 0, 0, 0];
  g.zone = 2;
  for (let i = 0; i < 3; i++) DB.quest(g, data);
  ok([0, 2, 4].every((id) => data.quests[id] === 2), 'third realm: part 2 for each');
  data.clears = [1, 1, 1, 1, 0, 0, 0, 0];
  g.zone = 4;
  for (let i = 0; i < 3; i++) DB.quest(g, data);
  ok(data.quests[0] === 3 && !data.quests[1], 'Kaito done, Takeru (fallen) not started');
  g.enemy = { type: 'battle' };
  ok(DB.quest(g, data).length === 0, 'only boss wins count');
  const plain = DB.start([0, 1, 2, 4], { ...data, quests: {} });
  const perked = DB.start([0, 1, 2, 4], data);
  ok(perked.heroes[0].power === plain.heroes[0].power + 3, 'Homura’s Oath: +3 attack');
  ok(perked.heroes[3].maxmp === plain.heroes[3].maxmp + 10, 'Yozakura Bloom: +10 max MP');
  for (let id = 0; id < 6; id++) for (let s = 1; s <= 3; s++) ok(Story.quest(id, s)?.[1], 'quest scene ' + id + '/' + s);
}
// Star fragments: treasure guards only, capped at 8, one journal page each.
{
  const data = { zone: 0, fragments: 7 };
  const g = { enemy: { type: 'treasure' } };
  ok(DB.fragment(g, data) === 8, 'eighth fragment');
  ok(DB.fragment(g, data) === 0 && data.fragments === 8, 'no ninth');
  ok(DB.fragment({ enemy: { type: 'battle' } }, { fragments: 0 }) === 0, 'plain fights carry none');
  ok(Story.journal.length === DB.FRAGMENTS && Story.pages.length === DB.FRAGMENTS, 'a page per fragment');
  for (const p of Story.pages) ok(fs.existsSync(__dirname + '/../art/journal/' + p + '.webp'), 'painting ' + p);
}
// Choice rooms: ten dilemmas, each with both answers resolving.
{
  ok(DB.stories.length === 10, 'ten choice rooms');
  for (let i = 0; i < DB.stories.length; i++)
    for (const yes of [true, false]) {
      const data = { zone: 1, clears: [1, 0, 0, 0, 0, 0, 0, 0], crystals: 0 };
      DB.lodge(data);
      const g = DB.start([0, 1, 2, 4], data);
      g.events = [i];
      g.gold = 40;
      DB.resolveEvent(g, yes);
      ok(g.screen === 'story' ? g.result : g.screen === 'combat', DB.stories[i][3] + (yes ? ' yes' : ' no'));
      ok(g.heroes.every((h) => h.hp >= 1 && h.hp <= h.maxhp), 'hp stays sane ' + DB.stories[i][3]);
    }
  const data = { zone: 1, clears: [1, 0, 0, 0, 0, 0, 0, 0], crystals: 2 };
  DB.lodge(data);
  const g = DB.start([0, 1, 2, 4], data);
  g.events = [DB.stories.findIndex((s) => s[3] === 'mirror')];
  DB.resolveEvent(g, true);
  ok(DB.known(g, 'regent').length === 2, 'mirror records the keeper’s weaknesses');
  g.events = [DB.stories.findIndex((s) => s[3] === 'wounded')];
  DB.resolveEvent(g, true);
  ok(data.crystals === 3 && g.mercy === 1, 'mercy pays a crystal');
}
// The inn as realms fall.
{
  const i0 = Story.inn({ clears: [0, 0, 0, 0, 0, 0, 0, 0] }, null);
  const i3 = Story.inn({ clears: [1, 1, 1, 0, 0, 0, 0, 0] }, null);
  ok(i0.trophies.length === 0 && !i0.chat, 'empty shelf at first');
  ok(i3.trophies.join() === 'Cinder Drake,Thorn Regent,Frost Titan' && i3.chat && i3.line !== i0.line, 'three trophies, gossip and a new greeting');
  ok(Story.inn({ clears: [1, 1, 1, 1, 1, 1, 1, 1], summits: 1 }, null).line.includes('ledger'), 'after the summit');
}
// The ending: an epilogue for every possible party leader, and the film on disk.
for (let id = 0; id < 10; id++) ok(Story.ending(id)[0][1] && Story.ending(id).length === 3, 'epilogue for leader ' + id);
ok(fs.existsSync(__dirname + '/../film/ending.mp4'), 'ending film');
console.log('story: ' + passed + ' passed');
