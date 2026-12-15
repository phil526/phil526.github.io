'use strict';
const fs = require('fs'),
  assert = require('node:assert/strict');
const { play, parties } = require('./balance.js');
const db = Function(fs.readFileSync(__dirname + '/../model.js', 'utf8') + '; return DB')();
let passes = 0;
function check(label, test) {
  try {
    test();
    console.log('OK', label);
    passes++;
  } catch (e) {
    console.error('FAIL', label, e.message);
    process.exitCode = 1;
  }
}
function fresh() {
  return db.start([0, 1, 2, 3]);
}
function combat(boss = false) {
  const g = fresh();
  if (boss) g.path = [1, 1, 1, 1, 1];
  db.enter(g, 0);
  return g;
}
check('All paths traversable and every node reachable', () => {
  const g = fresh(),
    paths = [],
    nodes = new Set();
  function walk() {
    if (g.path.length === 6) {
      paths.push([...g.path]);
      return;
    }
    const options = g.grid[g.path.length].filter((n) => db.available(g, n));
    assert(options.length >= 1);
    for (const node of options) {
      nodes.add([node.i, node.j].join(''));
      g.path.push(node.j);
      walk();
      g.path.pop();
    }
  }
  walk();
  assert.equal(nodes.size, g.grid.flat().length);
  assert.equal(paths.length, 99);
  let wins = 0;
  for (const path of paths)
    for (const party of parties) {
      let result = play({ route: path, party, ai: 'smart' });
      if (result.win) wins++;
    }
  console.log(
    '  ' + wins + ' wins across ' + paths.length * parties.length + ' unique path+party pairs',
  );
});
check('All events and alternate branches', () => {
  let rng = Math.random;
  try {
    for (let id = 0; id < db.stories.length; id++)
      for (let yes of [true, false])
        for (let chance of [0.2, 0.8]) {
          const g = fresh();
          g.events = [id];
          g.path = [0, 0];
          g.screen = 'event';
          Math.random = () => chance;
          db.resolveEvent(g, yes);
          assert(g.screen === 'combat' || g.screen === 'story');
          if (g.screen === 'combat') {
            assert(g.enemy.hp > 0 && yes && g.next.length === 4 + g.enemies.length);
          } else assert(g.result);
        }
  } finally {
    Math.random = rng;
  }
});
check('Full HP/MP and active heroes reject items without consuming them', () => {
  const g = fresh();
  g.items.ether++;
  const before = JSON.stringify(g);
  for (let key of Object.keys(g.items)) {
    assert.equal(db.canUse(g, key, g.heroes[0]), false);
    assert(!db.use(g, key, 0));
  }
  assert.equal(JSON.stringify(g), before);
});
check('Item revival restores hero only in future queue, no duplicate, no turn used', () => {
  const g = combat(true);
  g.heroes[1].hp = 0;
  g.order = g.order.filter((i) => i !== 1);
  g.next = g.next.filter((i) => i !== 1);
  const before = g.order.slice();
  const fx = db.use(g, 'wings', 1);
  assert.equal(fx.result, 'next');
  assert.equal(g.heroes[1].hp, 30);
  assert.deepEqual(g.order, before);
  assert.equal(g.next.filter((i) => i === 1).length, 1);
  assert.equal(g.items.wings, 0);
});
check('Faint removes a hero from both turn queues', () => {
  const g = combat(true);
  g.heroes[1].hp = 1;
  g.order = [4, 1, 2, 3];
  db.enemyAct(g);
  assert.equal(g.heroes[1].hp, 0);
  assert(!g.order.includes(1));
  assert(!g.next.includes(1));
});
check('Death by poisoning cannot still strike', () => {
  const g = combat(true);
  g.enemy.hp = 1;
  g.enemy.buffs.poison = 2;
  g.enemy.poisonTurns = 1;
  g.order = [4];
  const old = g.heroes.map((h) => h.hp);
  const fx = db.enemyAct(g);
  assert.equal(fx.result, 'won');
  assert.deepEqual(
    g.heroes.map((h) => h.hp),
    old,
  );
});
check('Reduced HP triggers new vulnerabilities and resistance', () => {
  const g = combat(true);
  g.enemy.hp = Math.ceil(g.enemy.maxhp / 2);
  const before = db.weak(g.enemy);
  db.act(g, 0);
  assert.notDeepEqual(db.weak(g.enemy), before);
  assert.equal(g.enemy.enraged, true);
});
check('All class skill actions and costs, including blocked mana', () => {
  for (let id = 0; id < 5; id++)
    for (let n = 0; n < 4; n++) {
      const g = combat(true);
      const party = [id, ...[0, 1, 2, 3, 4].filter((i) => i !== id).slice(0, 3)];
      g.heroes = db.start(party).heroes;
      let skill = db.skill(g, n);
      if (skill.cost) {
        g.heroes[0].mp = 0;
        const before = JSON.stringify(g);
        assert(!db.act(g, n));
        assert.equal(JSON.stringify(g), before);
      }
      g.heroes[0].mp = 7;
      let fx = db.act(g, n);
      assert.equal(fx.result, 'next');
      assert.equal(g.heroes[0].mp, skill.cost ? 7 - skill.cost : n === 3 ? 11 : 9);
      assert.equal(g.enemy.maxhp - g.enemy.hp, skill.damage);
    }
});
check('Reward types, all perk options, skip, boss finale', () => {
  const previous = Math.random;
  let seed = 141003;
  Math.random=()=>((seed=seed*16807%2147483647)-1)/2147483646;
  const choices = new Set();
  for (let encounter of ['treasure', 'hard', 'battle', 'boss'])
    for (let i = -1; i < 4; i++)
      for (let t = 0; t < 100; t++) {
        const g = combat(true);
        g.enemy.type = encounter;
        g.heroes = db.start([t % 5, (t + 1) % 5, (t + 2) % 5, (t + 3) % 5]).heroes;
        g.heroes.forEach((h) => {
          h.mp = 0;
          h.hp = 0;
          h.buffs.guard = 1;
        });
        db.reward(g);
        assert(
          g.loot.length === 4 && g.heroes.every((h) => h.hp === 1 && !Object.keys(h.buffs).length),
        );
        assert(
          g.loot.every(
            (p) =>
              p.kind ===
              (encounter === 'treasure'
                ? 'Equipment'
                : encounter === 'battle'
                  ? 'Passive'
                  : 'Rare passive'),
          ),
        );
        if (i >= 0) choices.add(g.loot[i].name);
        db.claim(g, i);
        assert.equal(g.screen, encounter === 'boss' ? 'victory' : 'map');
        if (i === -1) assert(g.heroes.every((h) => h.hp > 1 && h.mp > 0));
        else assert(g.heroes[i].perks.length === 1);
      }
  Math.random=previous;
  // Each of the five starting classes can draw 14 passives and 8 relics.
  assert.equal(choices.size, 5 * (14 + 8));
});
check('Subsequent intent updates as soon as enemy acts', () => {
  const g = combat(true);
  g.order = [4, 1];
  const before = db.intent(g).aoe;
  db.enemyAct(g);
  assert.notEqual(db.intent(g).aoe, before);
});
check('Frail survives until the next incoming hit', () => {
  const g = combat(true);
  g.order = [4, 1, 3];
  db.enemyAct(g);
  db.act(g, 0);
  assert(g.heroes[1].buffs.Frail);
});
check('Intercept halves the next single strike even across an intervening AoE', () => {
  const g = combat(true);
  g.order = [1, 4];
  db.act(g, 1);
  db.enemyAct(g);
  const h = g.heroes[1],
    before = h.hp,
    expected = Math.ceil(db.intent(g).damage * 0.5 * (h.buffs.Frail ? 1.25 : 1));
  g.order = [4];
  db.enemyAct(g);
  assert.equal(before - h.hp, expected);
});
check('Map previews are committed before room entry and slots are unique', () => {
  const g = fresh();
  for (const node of g.grid.flat()) {
    const n = { treasure: 2, battle: 2, hard: 3, boss: 1 }[node.type] || 0;
    assert.equal(node.foes.length, n);
    assert.equal(new Set(node.foes).size, n);
    if (!n) continue;
    assert.equal(node.foes[0], node.foe);
    const checkpoint = db.restore(JSON.parse(JSON.stringify(g)));
    checkpoint.path = Array(node.i).fill(1);
    db.enter(checkpoint, node.j);
    assert.deepEqual(
      checkpoint.enemies.map((e) => e.id),
      node.foes,
    );
    assert.equal(checkpoint.enemy, checkpoint.enemies[0]);
    assert.equal(checkpoint.target, 4);
    assert.equal(checkpoint.order.length, n + 4);
    assert.equal(checkpoint.next.length, n + 4);
  }
});
check('Target choice updates damage, status and FX without advancing initiative', () => {
  const g = fresh();
  db.enter(g, 1);
  const before = g.order.slice();
  const first = g.enemy;
  const preview = db.skill(g, 1);
  assert(db.target(g, 5));
  assert.equal(g.enemy, g.enemies[1]);
  assert.notEqual(db.skill(g, 1).damage, preview.damage);
  for (const badSlot of [-1, 0, 3, 4.5, 6, 7, null, undefined]) assert(!db.target(g, badSlot));
  assert.equal(g.target, 5);
  assert.deepEqual(g.order, before);
  const second = g.enemy;
  const damage = db.skill(g, 1).damage;
  const fx = db.act(g, 1);
  assert.equal(fx.hits[0][0], 5);
  assert.equal(first.hp, first.maxhp);
  assert.equal(second.hp, second.maxhp - damage);
  assert(second.buffs.expose && !first.buffs.expose);
});
check('Removing the middle enemy does not renumber slots or complete the battle', () => {
  const g = fresh();
  db.enter(g, 2);
  db.target(g, 5);
  g.enemy.hp = 1;
  const fx = db.act(g, 1);
  assert.equal(fx.result, 'next');
  assert.equal(fx.hits[0][0], 5);
  assert(!g.order.includes(5) && !g.next.includes(5));
  assert(g.order.includes(6) && g.next.includes(6));
  assert(!db.target(g, 5));
  assert.equal(g.enemy, g.enemies[0]);
  assert(db.target(g, 6));
  assert.equal(g.enemy, g.enemies[2]);
});
check('Off-target enemy actions preserve selected enemy and separate status timers', () => {
  const g = fresh();
  db.enter(g, 2);
  const selected = g.enemy;
  selected.buffs.weaken = 1;
  selected.buffs.expose = 1;
  const other = g.enemies[2];
  other.buffs.weaken = 1;
  other.buffs.poison = 3;
  other.poisonTurns = 2;
  g.order = [6, 4, 5, 0, 1];
  const intent = db.intent(g, 6);
  const fx = db.enemyAct(g);
  assert.equal(fx.source, 6);
  assert.equal(fx.name, intent.name);
  assert.equal(fx.hits[0][0], 6);
  assert.equal(other.poisonTurns, 1);
  assert(!other.buffs.weaken);
  assert.equal(other.hp, other.maxhp - 3);
  assert.equal(g.enemy, selected);
  assert(selected.buffs.expose && selected.buffs.weaken);
  assert.equal(selected.hp, selected.maxhp);
});
check('Poisoned enemies can fall before acting, including the final survivor', () => {
  const g = combat();
  g.order = [5, 4, 0, 1];
  for (const e of g.enemies) {
    e.buffs.poison = 2;
    e.poisonTurns = 1;
    e.hp = 2;
  }
  db.target(g, 5);
  const first = db.enemyAct(g);
  assert.equal(first.result, 'next');
  assert.equal(g.target, 4);
  assert(!g.next.includes(5));
  const second = db.enemyAct(g);
  assert.equal(second.result, 'won');
  assert(g.heroes.every((h) => h.hp === h.maxhp));
  db.reward(g);
  assert.equal(g.kills, 1);
  assert.equal(g.loot.length, 4);
  db.claim(g, -1);
  assert(!g.enemy && !g.enemies && !g.target);
});
check('Intercept redirects only the first predicted single strike', () => {
  const g = fresh();
  db.enter(g, 2);
  g.order = [1, 5, 6, 4, 0];
  db.act(g, 1);
  assert.equal(db.intent(g, 5).victim, 1);
  assert.notEqual(db.intent(g, 6).victim, 1);
  const fx = db.enemyAct(g);
  assert.equal(fx.hits[0][0], 1);
  assert(!g.heroes[1].buffs.taunt);
  assert.notEqual(db.intent(g, 6).victim, 1);
});
check('New and legacy saves restore target identity and preserve active combat', () => {
  const g = fresh();
  db.enter(g, 2);
  db.target(g, 6);
  g.enemy.buffs.burn = 5;
  g.enemy.burnTurns = 2;
  const restored = db.restore(JSON.parse(JSON.stringify(g)));
  assert.equal(restored.enemy, restored.enemies[2]);
  assert.deepEqual(g, restored);
  db.act(restored, 0);
  assert(restored.enemies[2].hp < g.enemy.hp);
  const old = combat(true);
  old.grid.flat().forEach((n) => delete n.foes);
  delete old.enemies;
  delete old.target;
  old.enemy.hp = 230;
  const legacy = db.restore(JSON.parse(JSON.stringify(old)));
  assert.equal(legacy.enemy, legacy.enemies[0]);
  assert.equal(legacy.target, 4);
  assert.equal(legacy.enemy.hp, 230);
  assert.deepEqual(legacy.order, old.order);
  assert(legacy.grid.flat().every((n) => n.foes.length === (n.foe ? 1 : 0)));
  assert.equal(db.act(legacy, 0).result, 'next');
});
check('Heirlooms and extra supplies survive the start of a new run', () => {
  const perk = { name: 'Tower Shield', key: 'fortify', n: 7, kind: 'Equipment' };
  const g = db.start([0, 1, 2, 3], { heirloom: { id: 1, perk }, best: 5, wins: 1, tonic: true });
  db.enter(g, 2);
  assert(g.heroes.every((h) => h.buffs.ward === 7));
  assert.equal(g.heroes[1].perks.length, 1);
  assert.equal(g.items.potion, 3);
  assert.equal(g.items.ether, 1);
  assert.equal(g.gold, 25);
});
console.log(passes + ' checks passed');
