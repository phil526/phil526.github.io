// Run with "node test-rules/formation.js". Front row (slots 0-1) and back row (2-3) rules.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const source = ['model.js', 'traders.js']
  .map((f) => fs.readFileSync(__dirname + '/../' + f, 'utf8'))
  .join('\n');
const math = Object.create(Math);
let seed = 91;
math.random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const DB = Function('Math', source + '\nreturn DB;')(math);
let passed = 0;
const test = (label, run) => {
  run();
  passed++;
  console.log('OK', label);
};
// Knight + Warrior in front, Mage + Thief behind.
const fresh = () => {
  const g = DB.start([1, 0, 4, 3], {});
  DB.enter(g, g.grid[0].findIndex((n) => n.type === 'battle'));
  return g;
};

test('slots 0-1 are the front row, 2-3 the back row', () => {
  const g = fresh();
  assert.deepEqual(g.heroes.map((h) => DB.rowOf(g, h)), ['front', 'front', 'back', 'back']);
});
test('front-row weapons hit harder; spells are unchanged there', () => {
  const g = fresh();
  assert.equal(DB.rowDamage(g, g.heroes[1], 'Slash'), DB.ROW.frontWeapon);
  assert(DB.ROW.frontWeapon > 1);
  assert.equal(DB.rowDamage(g, g.heroes[0], 'Light'), 1);
});
test('back-row weapons lose reach, except for throwers; back-row spells gain power', () => {
  const g = fresh();
  assert.equal(DB.rowDamage(g, g.heroes[2], 'Blunt'), DB.ROW.backWeapon);
  assert(DB.ROW.backWeapon < 1);
  assert.equal(DB.rowDamage(g, g.heroes[3], 'Piercing'), 1, 'Thief throws daggers from the back');
  assert.equal(DB.rowDamage(g, g.heroes[2], 'Fire'), DB.ROW.backSpell);
  assert(DB.ROW.backSpell > 1);
});
test('the back row is shielded only while someone in front still stands', () => {
  const g = fresh();
  assert.equal(DB.rowGuard(g, g.heroes[2]), DB.ROW.backGuard);
  assert.equal(DB.rowGuard(g, g.heroes[0]), 1);
  g.heroes[0].hp = g.heroes[1].hp = 0;
  assert.equal(DB.rowGuard(g, g.heroes[2]), 1, 'front line fell: the back is exposed');
});
test('single strikes land on the front row twice as often', () => {
  const g = fresh();
  const counts = [0, 0, 0, 0];
  for (let r = 0; r < 60; r++) {
    g.round = r + 1;
    for (let s = 4; s < 4 + g.enemies.length; s++) {
      const m = DB.intent(g, s);
      if (!m.aoe) counts[m.victim]++;
    }
  }
  console.log('   strikes per slot', counts.join(' '));
  assert(counts[0] + counts[1] > 1.6 * (counts[2] + counts[3]), 'front share ' + counts);
  assert(counts[2] > 0 && counts[3] > 0, 'the back row is still reachable ' + counts);
});
test('a back-row hero takes less from the same enemy strike', () => {
  const hits = [0, 2].map((victim) => {
    const g = fresh();
    for (const e of g.enemies) e.hp = 0;
    const foe = g.enemy;
    foe.hp = 999;
    g.order = [4 + g.enemies.indexOf(foe)];
    g.heroes.forEach((h) => ((h.armor = 0), (h.hp = h.maxhp = 200)));
    // Force the single strike onto the chosen hero with a provoke-free, non-area turn.
    const real = DB.intent;
    const move = real(g, g.order[0]);
    if (move.aoe) return null;
    let tries = 0;
    while (DB.intent(g, g.order[0]).victim !== victim && tries++ < 40) g.round++;
    if (DB.intent(g, g.order[0]).aoe) return null;
    const before = g.heroes[victim].hp;
    DB.enemyAct(g);
    return before - g.heroes[victim].hp;
  });
  assert(!hits.includes(null), 'could not stage a single strike');
  assert(hits[1] < hits[0], 'front took ' + hits[0] + ', back took ' + hits[1]);
});
console.log(passed + ' formation checks passed');
