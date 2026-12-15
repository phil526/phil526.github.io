// Run with node test-rules/rewards.js. Use only actions and serialized state visible to the game.
'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const DB = Function(fs.readFileSync(__dirname + '/../model.js', 'utf8') + '; return DB;')();
const copy = (value) => JSON.parse(JSON.stringify(value));
const classes = [0, 1, 2, 3, 4, 5];
const errors = [];
let passed = 0;
function test(label, run) {
  const random = Math.random;
  let seed = 83;
  Math.random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  try {
    run();
    passed++;
    console.log('OK', label);
  } catch (error) {
    console.error('FAIL', label, error.message);
    errors.push(label);
  } finally {
    Math.random = random;
  }
}
function fresh(id, heirloom) {
  const data = { saboteur: true };
  if (heirloom) data.heirloom = { id, perk: copy(heirloom) };
  const slot = (id + 1) % 4;
  const squad = classes.filter((other) => other !== id).slice(0, 3);
  squad.splice(slot, 0, id);
  const g = DB.start(squad, data);
  return { g, data, id, slot };
}
function load(run) {
  const saved = copy({ g: run.g, data: run.data });
  run.data = saved.data;
  run.g = DB.restore(saved.g);
  DB.lodge(run.data, run.g);
}
function finish(run) {
  const { g, data } = run;
  assert.equal(g.screen, 'combat');
  // Isolate the reward system, but play the final action via the real combat API.
  for (const e of g.enemies) e.hp = e === g.enemy ? 1 : 0;
  assert.equal(DB.act(g, 0).result, 'won');
  DB.reward(g, data);
  assert.equal(g.screen, 'reward');
  assert.equal(g.loot.length, 4);
}
function available(h, card) {
  assert(card && card.name && card.key, 'A selectable reward must have a name and effect key');
  assert(Number.isFinite(card.n) && card.n > 0, 'Missing reward strength on ' + card.name);
  assert(
    !h.perks.some((p) => p.name === card.name),
    DB.classes[h.id].name + ' was offered ' + card.name + ' twice',
  );
  assert(
    !h.perks.some((p) => p.key === card.key),
    DB.classes[h.id].name + ' was offered a second ' + card.key + ' effect (' + card.name + ')',
  );
}
function offer(run, type) {
  const { g } = run;
  const node = g.grid.flat().find((node) => node.type === type);
  assert(node, 'Missing room: ' + type);
  g.path = Array(node.i).fill(1);
  DB.enter(g, node.j);
  finish(run);
  return g.loot[run.slot];
}
const picked = (run) => run.g.heroes[run.slot].perks;
function choose(run) {
  const { g, slot } = run;
  const selected = copy(g.loot[slot]);
  const before = g.heroes.map((h) => copy(h.perks));
  available(g.heroes[slot], selected);
  DB.claim(g, slot);
  for (const [i, h] of g.heroes.entries()) {
    assert(!Object.values(h).some(Number.isNaN), selected.name + ' corrupted a hero stat');
    if (i === slot)
      assert.deepEqual(
        h.perks.map((p) => p.name),
        [...before[i].map((p) => p.name), selected.name],
      );
    else assert.deepEqual(h.perks, before[i]);
  }
  assert(!g.loot);
  return selected;
}
for (const id of classes) {
  const hero = DB.classes[id].name;
  test(hero + ' never repeats a chosen passive between normal and rare tiers', () => {
    const run = fresh(id);
    for (const type of ['battle', 'hard', 'battle', 'hard']) {
      const card = offer(run, type);
      assert.equal(card.kind, type === 'hard' ? 'Rare passive' : 'Passive');
      choose(run);
      load(run);
    }
    assert.equal(picked(run).length, 4);
  });
  test(hero + ' gets distinct treasure equipment beyond the original pair', () => {
    const run = fresh(id);
    for (let n = 0; n < 3; n++) {
      offer(run, 'treasure');
      assert(run.g.loot.every((card) => card.kind === 'Equipment'));
      choose(run);
      load(run);
    }
    assert.equal(picked(run).length, 3);
  });
}
test('Skip restores HP and MP once, without selecting a card or losing gold and drops', () => {
  const run = fresh(4);
  const { g } = run;
  for (const h of g.heroes) {
    h.hp = 1;
    h.mp = 0;
  }
  offer(run, 'treasure');
  const { gold, haul } = g;
  const before = copy(g.heroes);
  const home = copy(run.data.lodge);
  assert.equal(DB.claim(g, -1), true);
  assert.equal(g.screen, 'map');
  assert.equal(g.gold, gold);
  assert.deepEqual(run.data.lodge, home);
  assert(haul.items.every((id) => home.bag[id] > 0));
  for (const [i, h] of g.heroes.entries()) {
    assert.equal(h.hp, before[i].hp + Math.ceil(h.maxhp * 0.3));
    assert.equal(h.mp, before[i].mp + Math.ceil(h.maxmp * 0.3));
    assert.equal(h.perks.length, 0);
  }
  const settled = copy(g);
  assert.equal(DB.claim(g, -1), false);
  assert.deepEqual(copy(g), settled);
});
test('Reloading pending rewards preserves choices, stats, currency and the original haul', () => {
  for (const type of ['battle', 'hard', 'treasure', 'boss']) {
    const run = fresh(3);
    offer(run, type);
    const snapshot = copy({ g: run.g, data: run.data });
    for (let i = 0; i < 3; i++) {
      load(run);
      DB.reward(run.g, run.data);
      assert.deepEqual(copy({ g: run.g, data: run.data }), snapshot);
    }
    choose(run);
    const settled = copy({ g: run.g, data: run.data });
    load(run);
    assert.deepEqual(copy({ g: run.g, data: run.data }), settled);
  }
});
test('Opening offers are varied and sample the expanded class pools', () => {
  for (const id of classes) {
    const passive = new Set(),
      equipment = new Set(),
      effects = new Set();
    for (const [type, names] of [
      ['battle', passive],
      ['treasure', equipment],
    ]) {
      for (let i = 0; i < 240; i++) {
        const run = fresh(id);
        const card = offer(run, type);
        available(run.g.heroes[run.slot], card);
        assert.equal(card.kind, type === 'battle' ? 'Passive' : 'Equipment');
        names.add(card.name);
        effects.add(card.key);
      }
    }
    const who = DB.classes[id].name;
    assert(passive.size >= 14, who + ' only drew ' + passive.size + ' different passive cards');
    assert(equipment.size >= 8, who + ' only drew ' + equipment.size + ' different equipment cards');
    assert(effects.size >= 20, who + ' only drew ' + effects.size + ' distinct effects');
  }
});
test('Skipped and unselected cards rotate until another offer is impossible', () => {
  for (const id of classes) {
    const run = fresh(id);
    for (const kind of ['battle', 'treasure']) {
      let previous;
      for (let i = 0; i < 10; i++) {
        const type = kind === 'battle' && i % 2 ? 'hard' : kind;
        offer(run, type);
        const names = run.g.loot.map((p) => p.name);
        if (previous)
          names.forEach((name, slot) => {
            if (slot !== run.slot)
              assert.notEqual(name, previous[slot], name + ' repeated immediately after going unpicked');
          });
        previous = names;
        if (i % 2 === 0) assert.equal(DB.claim(run.g, -1), true);
        else choose(run);
        load(run);
      }
    }
  }
});
for (const id of classes) {
  const who = DB.classes[id].name;
  test(who + ' keeps a boss heirloom and 18 new cards across three legal floors', () => {
    const previous = fresh(id);
    offer(previous, 'boss');
    const heirloom = choose(previous);
    const run = fresh(id, heirloom);
    assert.equal(picked(run).length, 1);
    assert.equal(picked(run)[0].key, heirloom.key);
    const paths = [
      [0, 1, 1, 0, 1, 0],
      [1, 1, 1, 1, 2, 0],
      [2, 1, 1, 0, 1, 0],
    ];
    for (const [floor, path] of paths.entries()) {
      assert.equal(run.g.floor, floor + 1);
      for (const lane of path) {
        const node = run.g.grid[run.g.path.length][lane];
        assert(DB.available(run.g, node));
        DB.enter(run.g, lane);
        finish(run);
        load(run);
        run.g.loot.forEach((card, i) => available(run.g.heroes[i], card));
        if (node.type === 'hard' || node.type === 'boss')
          assert.equal(run.g.loot[run.slot].kind, 'Rare passive');
        choose(run);
        load(run);
      }
      assert.equal(run.g.screen, 'victory');
      assert.equal(DB.levelUp(run.g, run.data), '');
      for (const hero of run.g.heroes) assert.equal(DB.promote(run.g, 7), '');
      if (floor < 2) assert.equal(DB.nextFloor(run.g, 0, run.data), '');
      load(run);
    }
    assert.equal(picked(run).length, 19);
    assert.equal(new Set(picked(run).map((p) => p.key)).size, 19);
    assert.equal(new Set(picked(run).map((p) => p.name)).size, 19);
    assert.equal(run.g.kills, 18);
  });
}
test('Exhausting equipment or passives draws from the other pool, then yields one empty slot', () => {
  for (const id of classes)
    for (const type of ['treasure', 'battle']) {
      const run = fresh(id);
      let total = 0;
      // Deliberately exceed the tower's maximum encounter count for the exhaustion boundary.
      for (; total < 50; total++) {
        const card = offer(run, type);
        if (!card) break;
        if (type === 'treasure') assert.equal(card.kind, total < 8 ? 'Equipment' : 'Passive');
        else assert.equal(card.kind, total < 14 ? 'Passive' : 'Equipment');
        choose(run);
        load(run);
      }
      assert(total >= 20 && total < 50, DB.classes[id].name + ' exhausted at ' + total);
      assert.equal(run.g.loot[run.slot], null);
      assert(run.g.loot.every((card, i) => i === run.slot || !!card));
      load(run);
      const before = copy(run.g);
      assert.equal(DB.claim(run.g, run.slot), false);
      assert.deepEqual(copy(run.g), before);
      assert.equal(DB.claim(run.g, -1), true);
      assert.equal(picked(run).length, total);
    }
});
test('Rejected claims cannot mutate hero stats or claim a card twice', () => {
  const run = fresh(0);
  offer(run, 'battle');
  const first = choose(run);
  const settled = copy(run.g);
  assert.equal(DB.claim(run.g, run.slot), false);
  assert.deepEqual(copy(run.g), settled);
  offer(run, 'hard');
  const pending = copy(run.g.loot[run.slot]);
  function rejected(index) {
    const before = copy(run.g);
    assert.equal(DB.claim(run.g, index), false);
    assert.deepEqual(copy(run.g), before);
  }
  for (const index of [-2, 4, 0.5]) rejected(index);
  for (const invalid of [
    null,
    { ...pending, n: 0 },
    { ...pending, n: -1 },
    { ...first, n: first.n + 3, kind: 'Rare passive' },
    { ...pending, name: first.name },
    { ...pending, key: first.key },
    { name: 'Unknown', key: 'notAnEffect', kind: 'Passive', n: 9 },
  ]) {
    run.g.loot[run.slot] = invalid;
    rejected(run.slot);
  }
  run.g.loot[run.slot] = pending;
  assert.equal(DB.claim(run.g, run.slot), true);
  assert.equal(picked(run).length, 2);
});
test('A legacy pending duplicate is repaired without taking away old stat gains or rerolling valid slots', () => {
  for (const duplicate of ['name', 'key']) {
    const run = fresh(0);
    offer(run, 'battle');
    const h = run.g.heroes[run.slot];
    const legacy = { name: 'Steel Edge', key: 'power', kind: 'Passive', n: 4 };
    // Older builds allowed two copies. Those gains must survive migration.
    h.perks.push(copy(legacy), copy(legacy));
    h.power += 8;
    run.g.loot[run.slot] =
      duplicate === 'name'
        ? { ...legacy, key: 'armor', n: 3 }
        : { ...legacy, name: 'Flamebrand', kind: 'Equipment', n: 5 };
    // The Knight has an ordinary unclaimed card from the original three-card pool.
    run.g.loot[0] = { name: 'Iron Will', key: 'armor', kind: 'Passive', n: 4 };
    const untouched = copy(run.g.loot);
    const heroStats = copy(run.g.heroes.map((h) => [h.hp, h.maxhp, h.mp, h.maxmp, h.power, h.armor]));
    const earned = copy(run.data);
    load(run);
    assert.deepEqual(run.data, earned);
    assert.deepEqual(
      run.g.heroes.map((h) => [h.hp, h.maxhp, h.mp, h.maxmp, h.power, h.armor]),
      heroStats,
    );
    run.g.loot.forEach((card, i) => {
      if (i !== run.slot) assert.deepEqual(card, untouched[i]);
      else if (card) available(run.g.heroes[i], card);
    });
    const corrected = copy(run.g.loot);
    load(run);
    assert.deepEqual(run.g.loot, corrected);
  }
});
console.log(passed + ' reward checks passed, ' + errors.length + ' failed');
if (errors.length) process.exitCode = 1;
