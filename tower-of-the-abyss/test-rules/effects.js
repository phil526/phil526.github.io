// Run with node test-rules/effects.js from the unpacked source archive.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const source = ['model.js', 'traders.js']
  .map((file) => fs.readFileSync(__dirname + '/../' + file, 'utf8'))
  .join('\n');
const math = Object.create(Math);
const DB = Function('Math', source + '\nreturn DB;')(math);
// These checks isolate perks and trinkets; formation rows are covered in formation.js.
Object.assign(DB.ROW, { frontWeapon: 1, backWeapon: 1, backSpell: 1, backGuard: 1, pull: false });
const copy = (value) => JSON.parse(JSON.stringify(value));
let passed = 0,
  failed = 0;
function test(label, run) {
  let seed = 137;
  math.random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  try {
    run();
    console.log('OK', label);
    passed++;
  } catch (error) {
    failed++;
    console.error('FAIL', label, error.stack);
  }
}
function resume(g, data) {
  const snapshot = copy({ g, data });
  for (let i = 0; i < 3; i++) {
    g = DB.restore(copy(g));
    DB.lodge(data, g);
    DB.refresh(g);
    assert.deepEqual(copy({ g, data }), snapshot, 'Reload changed combat state or reapplied a perk');
  }
  return g;
}
// Acquire a real card through the opening room, never by inserting an effect into a hero.
// Retry fresh games with seeded draws. The last attack ends a short staged encounter.
function earn(id, key, amount, room = 'battle', heirloom) {
  const squad = [id, ...[0, 1, 2, 3, 4, 5].filter((x) => x !== id)].slice(0, 4);
  for (let draw = 0; draw < 400; draw++) {
    const data = { saboteur: true };
    if (heirloom) data.heirloom = { id, perk: copy(heirloom) };
    let g = DB.start(squad, data);
    DB.enter(
      g,
      g.grid[0].findIndex((n) => n.type === room),
    );
    g.enemies.forEach((e) => (e.hp = e === g.enemy ? 1 : 0));
    assert.equal(DB.act(g, 0).result, 'won');
    DB.reward(g, data);
    const card = g.loot[0];
    if (card.key !== key) continue;
    assert.equal(card.n, amount, card.name);
    assert.equal(
      card.kind,
      room === 'treasure' ? 'Equipment' : room === 'hard' ? 'Rare passive' : 'Passive',
    );
    assert(
      DB.perkText(key, amount)?.includes(String(amount)),
      card.name + ' description omits its strength',
    );
    if (key === 'focus') g.heroes[0].mp = 1;
    g = resume(g, data);
    assert.equal(DB.claim(g, 0), true);
    assert.deepEqual(g.heroes[0].perks.at(-1), card);
    return { g: resume(g, data), data };
  }
  assert.fail(DB.classes[id].name + ' did not draw ' + key);
}
function enter(run, boss = true) {
  const { g, data } = run;
  // The Drake is a high-HP target with no armor. The other fixture is a three-foe encounter.
  if (boss) g.path = [1, 1, 1, 1, 1];
  DB.enter(g, boss ? 0 : 1);
  assert.equal(g.enemy.type, boss ? 'boss' : 'hard');
  assert.equal(g.order[0], 0);
  return resume(g, data);
}
const battle = (...args) => enter(earn(...args));
const clone = (g) => DB.restore(copy(g));
function hit(g, expected, slot = 0, style) {
  const foe = g.enemy;
  const hp = foe.hp;
  const preview = DB.skill(g, slot, style);
  assert.equal(preview.damage, expected, preview.name + ' preview');
  const fx = DB.act(g, slot, style);
  assert(fx, preview.name + ' was not usable');
  assert.equal(hp - foe.hp, expected, preview.name + ' actual damage');
  assert(fx.hits.some(([i, text]) => i === 4 + g.enemies.indexOf(foe) && text.endsWith('−' + expected)));
}
function enemyTurn(g, area = true) {
  // The Drake hits the party in round one and hero 0 in round four.
  g.round = area ? 1 : 4;
  g.order = [4, 0, 1, 2, 3];
  g.enemy.atk = 20;
  const move = DB.intent(g);
  assert.equal(move.aoe, area);
  if (!area) assert.equal(move.victim, 0);
  const before = g.heroes.map((h) => h.hp);
  assert(DB.enemyAct(g));
  return g.heroes.map((h, i) => before[i] - h.hp);
}
test('Weakness bonus is flat, including each secondary area target', () => {
  const g = enter(earn(0, 'exploit', 6), false);
  g.heroes[0].champions[0] = 1;
  g.enemies.forEach((e, i) => {
    e.id = ['slime', 'knight', 'wisp'][i];
    e.hp = e.maxhp = 100;
  });
  assert(DB.target(g, 5));
  hit(g, 15, 7);
  assert.deepEqual(
    g.enemies.map((e) => 100 - e.hp),
    [39, 15, 22],
  );
});
test('Rare opening damage stacks with a weakness heirloom for the first round only', () => {
  const heirloom = earn(0, 'exploit', 6).g.heroes[0].perks[0];
  const g = battle(0, 'opener', 9, 'hard', heirloom);
  assert.equal(g.heroes[0].perks.length, 2);
  hit(clone(g), 18 + 6 + 9, 0, 'Piercing');
  hit(clone(g), 12 + 9);
  g.round = 2;
  hit(g, 18 + 6, 0, 'Piercing');
});
test('Finisher includes exactly half enemy HP', () => {
  const g = battle(0, 'finisher', 7);
  g.enemy.maxhp = 400;
  for (const hp of [201, 200, 199]) {
    g.enemy.hp = hp;
    hit(clone(g), hp > 200 ? 12 : 19, 0, 'Blunt');
  }
});
test('Hunter applies to a boss and excludes an elite', () => {
  hit(battle(0, 'hunter', 8), 20);
  const g = enter(earn(0, 'hunter', 8), false);
  g.enemy.id = 'wisp';
  hit(g, 12);
});
test('Focus raises MP capacity and restores the listed amount once', () => {
  const g = battle(4, 'focus', 6);
  assert.equal(g.heroes[0].maxmp, 24);
  assert.equal(g.heroes[0].mp, 7);
  assert.equal(g.heroes[1].maxmp, 12);
});
test('Recover heals only on Defend and keeps regular guard and MP gain', () => {
  const g = battle(0, 'recover', 10);
  const h = g.heroes[0];
  h.hp = 11;
  h.mp = 0;
  const other = clone(g);
  hit(other, 12);
  assert.equal(other.heroes[0].hp, 11);
  assert.match(DB.skill(g, 3).tip, /10 HP/);
  DB.act(g, 3);
  assert.deepEqual([h.hp, h.mp, h.buffs.guard], [21, 4, 1]);
});
test('Resolve uses current HP before each single or group attack', () => {
  const g = battle(0, 'resolve', 4);
  for (const hp of [25, 24, 23]) {
    g.heroes[0].hp = hp;
    const reduction = hp <= 24 ? 4 : 0;
    assert.deepEqual(enemyTurn(clone(g)), [13 - reduction, 13, 13, 13]);
    assert.equal(enemyTurn(clone(g), false)[0], 20 - reduction);
  }
});
test('Counterguard adds shield to Defend and absorbs the guarded hit', () => {
  const g = battle(0, 'counterguard', 7);
  assert.match(DB.skill(g, 3).tip, /7 shield/);
  DB.act(g, 3);
  assert.equal(g.heroes[0].buffs.ward, 7);
  assert.equal(enemyTurn(g, false)[0], 3);
  assert(!g.heroes[0].buffs.ward);
});
test('Starting ward belongs only to the wearer and persists through a mid-fight reload', () => {
  const g = battle(1, 'startWard', 12, 'treasure');
  assert.deepEqual(
    g.heroes.map((h) => h.buffs.ward || 0),
    [12, 0, 0, 0],
  );
  assert.deepEqual(enemyTurn(g), [1, 13, 13, 13]);
});
test('Mending triggers once at the start of each battle and stops at maximum HP', () => {
  const run = earn(1, 'mending', 9, 'treasure');
  run.g.heroes[0].hp = 46;
  run.g.heroes[1].hp = 22;
  const g = enter(run, false);
  assert.deepEqual(
    g.heroes.slice(0, 2).map((h) => h.hp),
    [55, 22],
  );
  g.enemies.forEach((e) => (e.hp = e === g.enemy ? 1 : 0));
  assert.equal(DB.act(g, 0).result, 'won');
  DB.reward(g, run.data);
  assert(DB.claim(g, 1));
  g.heroes[0].hp = 58;
  DB.enter(g, 1);
  assert.equal(g.heroes[0].hp, 60);
});
test('Edge applies to paid attacks only', () => {
  const g = battle(4, 'edge', 5, 'treasure');
  hit(clone(g), 11);
  hit(clone(g), 8, 6);
  hit(g, 24 + 5, 2);
});
test('Mantle reduces only area damage to the wearer', () => {
  const g = battle(3, 'mantle', 5, 'treasure');
  assert.deepEqual(enemyTurn(clone(g)), [8, 13, 13, 13]);
  assert.equal(enemyTurn(g, false)[0], 20);
});
test('Sight benefits only a hit at full enemy HP', () => {
  const g = battle(0, 'sight', 9, 'treasure');
  hit(clone(g), 21);
  g.enemy.hp--;
  hit(g, 12);
});
test('Recharge applies to basic styles and Toxic Dart, excluding Mana Drain and Defend', () => {
  for (const id of [4, 5]) {
    const g = battle(id, 'recharge', 3, 'treasure');
    g.heroes[0].mp = 0;
    for (const style of DB.styles(g.heroes[0])) {
      const a = clone(g);
      assert.match(DB.skill(a, 0, style).tip, /5 MP/);
      DB.act(a, 0, style);
      assert.equal(a.heroes[0].mp, 5);
    }
    const guard = clone(g);
    DB.act(guard, 3);
    assert.equal(guard.heroes[0].mp, 4);
    if (id === 4) {
      DB.act(g, 6);
      assert.equal(g.heroes[0].mp, 6);
    }
  }
});
// Check each class-specific damage type against a weakness, including a paid spell
// and an alternative basic style. Mage Fire also has an existing treasure variant.
for (const [id, key, n, foe, slot, base] of [
  [0, 'slash', 30, 'slime', 1, 19],
  [1, 'blunt', 30, 'knight', 1, 14],
  [2, 'light', 30, 'knight', 2, 17],
  [3, 'piercing', 30, 'bat', 1, 14],
  [3, 'dark', 30, 'wisp', 2, 17],
  [4, 'ice', 35, 'bat', 2, 16],
  [4, 'dark', 30, 'wisp', 6, 8],
  [4, 'fire', 35, 'slime', 1, 23],
  [4, 'fire', 50, 'slime', 1, 23],
  [5, 'piercing', 30, 'bat', 1, 13],
]) {
  test(DB.classes[id].name + ' · ' + key + ' +' + n + '% on matching damage only', () => {
    const g = battle(id, key, n, n === 50 ? 'treasure' : 'battle');
    g.enemy.id = foe;
    hit(clone(g), Math.round(base * 1.5 * (1 + n / 100)), slot);
    for (const style of DB.styles(g.heroes[0])) {
      const [, , , attack] = DB.classes[id].skills[0];
      const multiplier = DB.foes[foe][1].includes(style) ? 1.5 : DB.foes[foe][2] === style ? 0.7 : 1;
      hit(
        clone(g),
        Math.round(attack * multiplier * (style.toLowerCase() === key ? 1 + n / 100 : 1)),
        0,
        style,
      );
    }
    if (key === 'fire') {
      g.enemy.id = 'drake';
      hit(g, Math.round(23 * 0.7 * (1 + n / 100)), 1);
      assert.equal(g.enemy.buffs.burn, 5);
    }
  });
}
test('Battle Hymn adds percentage points to War Cry for all four heroes', () => {
  const g = battle(0, 'rally', 15);
  assert.match(DB.skill(g, 2).tip, /50%/);
  DB.act(g, 2);
  assert(g.heroes.every((h) => h.buffs.rally === 50));
  hit(g, 14); // The following Knight has a base hit of 9.
  assert(!g.heroes[1].buffs.rally);
});
test('Split Armor rewards only hits after Sunder has applied exposure', () => {
  const g = battle(0, 'exposed', 8);
  hit(g, 19, 1);
  assert(g.enemy.buffs.expose);
  g.order.unshift(0);
  hit(g, 15 + 8);
});
test('Iron Ring adds shield to every Bulwark recipient', () => {
  const g = battle(1, 'bulwark', 4);
  assert.match(DB.skill(g, 2).tip, /14 shield/);
  DB.act(g, 2);
  assert.deepEqual(
    g.heroes.map((h) => h.buffs.ward),
    [14, 14, 14, 14],
  );
  assert.deepEqual(enemyTurn(g), [0, 0, 0, 0]);
});
for (const id of [1, 2])
  test(DB.classes[id].name + ' · Elixir benefits the potion recipient only', () => {
    const run = earn(id, 'elixir', 14);
    // Let the Priest survive with more than 42 missing HP.
    if (id === 2) {
      run.data.lodge.heroes[id].xp = 26;
      for (let i = 0; i < 2; i++) assert.equal(DB.spend(run.data, run.g, id, 'stats', 0), '');
    }
    const g = enter(run);
    for (const h of g.heroes) h.hp = 1;
    assert(DB.use(g, 'potion', 0));
    assert(DB.use(g, 'potion', 1));
    assert.deepEqual(
      g.heroes.slice(0, 2).map((h) => h.hp),
      [43, 29],
    );
  });
test('Devotion restores extra MP to each living hero after paying the Pray cost', () => {
  const g = battle(2, 'prayer', 2);
  g.heroes.forEach((h, i) => (h.mp = i ? 0 : 8));
  g.heroes[3].hp = 0;
  assert.match(DB.skill(g, 6).tip, /4 MP/);
  DB.act(g, 6);
  assert.deepEqual(
    g.heroes.map((h) => h.mp),
    [8, 4, 4, 0],
  );
});
test('Light Fingers increases the first Steal against a foe only', () => {
  const g = battle(3, 'theft', 8);
  const before = g.gold;
  assert.match(DB.skill(g, 6).tip, /18 gold/);
  hit(g, 14, 6);
  assert.equal(g.gold - before, 18);
  g.order.unshift(0);
  hit(g, 14, 6);
  assert.equal(g.gold - before, 18);
});
for (const [id, slot] of [
  [4, 1],
  [5, 2],
])
  test(DB.classes[id].name + ' · increased burn lasts two enemy actions across reloads', () => {
    const run = earn(id, 'burn', 4);
    let g = enter(run);
    assert.match(DB.skill(g, slot).tip, /9 burn/);
    hit(g, id === 4 ? 16 : 12, slot);
    for (const tick of [9, 9, 0]) {
      g = resume(g, run.data);
      const before = g.enemy.hp;
      g.enemy.atk = 1;
      g.order = [4, 0, 1, 2, 3];
      DB.enemyAct(g);
      assert.equal(before - g.enemy.hp, tick);
    }
    assert(!g.enemy.buffs.burn);
  });
test('Toxic Shock requires existing poison and counts it before Detonate consumes it', () => {
  const g = battle(5, 'venom', 6);
  hit(g, 14);
  assert.equal(g.enemy.buffs.poison, 3);
  g.order.unshift(0);
  hit(clone(g), 14 + 6);
  hit(g, 10 + 9 + 6, 6);
  assert(!g.enemy.buffs.poison);
});
console.log(passed + ' effect checks passed, ' + failed + ' failed');
if (failed) process.exitCode = 1;
