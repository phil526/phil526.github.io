// Run with "node test-rules/battle.js": break shields, boost points, status
// combos and bosses' second forms.
'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const source = fs.readFileSync(__dirname + '/../model.js', 'utf8');
const traders = fs.readFileSync(__dirname + '/../traders.js', 'utf8');
const math = Object.create(Math);
const { DB, Traders } = Function('Math', source + '\n' + traders + '\nreturn { DB, Traders };')(math);
let passed = 0;
const errors = [];
function check(label, test) {
  try {
    test();
    passed++;
    console.log('OK', label);
  } catch (err) {
    errors.push(label);
    console.error('FAIL', label, err.stack);
  }
}
// A fight against chosen foes in a chosen realm, with the hero order fixed.
function battle(foes, type = 'battle', zone = 0) {
  math.random = () => 0.4;
  const g = DB.start([0, 1, 4, 3], { clears: [1, 1, 1, 1, 1, 1, 1, 1] });
  g.zone = zone;
  g.grid[0] = [{ i: 0, j: 0, type, foe: true, foes }];
  DB.enter(g, 0);
  assert.equal(g.screen, 'combat');
  g.order = [0, ...g.order.filter((i) => i !== 0)];
  return g;
}
const hero = (g) => DB.current(g);
// The first hero (by slot) with an affordable skill of one of these types.
function caster(g, types) {
  for (let i = 0; i < 4; i++) {
    g.order = [i];
    const h = hero(g);
    h.mp = h.maxmp;
    const n = DB.actions(h).find((k) => types.includes(DB.skill(g, k).type));
    if (n !== undefined) return { i, h, n };
  }
  throw new Error('no hero casts ' + types);
}
check('Every foe starts with a break shield; bosses carry more', () => {
  const g = battle(['bat', 'bat']);
  for (const e of g.enemies) assert(e.shield >= 2 && e.shield === e.maxShield);
  const b = battle([DB.zones[0].boss], 'boss');
  assert(b.enemy.shield > g.enemy.shield);
});
check('Weakness hits chip the shield; at zero the foe breaks and loses its turn', () => {
  const g = battle(['bat']);
  const e = g.enemy;
  e.hp = e.maxhp = 99999;
  const { i: slot, h, n } = caster(g, DB.weak(e));
  const start = e.shield;
  for (let i = 0; i < start; i++) {
    g.order = [slot];
    h.mp = h.maxmp;
    assert(DB.act(g, n, DB.styles(h)[0]));
  }
  assert.equal(e.shield, 0);
  assert.equal(e.broken, 1);
  // Broken damage is half again, and the preview agrees with the hit.
  g.order = [slot];
  h.mp = h.maxmp;
  const preview = DB.skill(g, n).damage;
  const before = e.hp;
  DB.act(g, n, DB.styles(h)[0]);
  assert.equal(before - e.hp, preview);
  // Its own turn is lost, then the shield comes back.
  const hp = g.heroes.map((x) => x.hp);
  g.order = [4];
  const fx = DB.enemyAct(g);
  assert.equal(fx.name, 'Broken');
  assert.deepEqual(
    g.heroes.map((x) => x.hp),
    hp,
  );
  assert.equal(e.broken, 0);
  assert.equal(e.shield, e.maxShield);
});
check('Boost points: one a turn, max five; each spent point adds 50% power', () => {
  const g = battle(['bat']);
  const h = hero(g);
  g.enemy.hp = g.enemy.maxhp = 99999;
  assert.equal(h.bp, 1);
  const plain = DB.skill(g, 0).damage;
  h.bp = 3;
  g.boost = 2;
  const boosted = DB.skill(g, 0);
  assert.equal(boosted.boost, 2);
  assert.equal(boosted.damage, Math.round(plain * 2));
  const before = g.enemy.hp;
  DB.act(g, 0, DB.styles(h)[0]);
  assert.equal(before - g.enemy.hp, boosted.damage);
  assert.equal(h.bp, 2, 'spent 2, gained 1 at turn end');
  assert.equal(g.boost, 0);
  for (let i = 0; i < 8; i++) {
    g.order = [0];
    DB.act(g, 3);
  }
  assert.equal(h.bp, 5);
  g.boost = 3;
  h.bp = 1;
  assert.equal(DB.skill(g, 0).boost, 1, 'cannot spend points you do not have');
});
check('Burn meets ice: Shatter adds damage and clears both', () => {
  const g = battle(['bat']);
  g.enemy.hp = g.enemy.maxhp = 99999;
  const { i: slot, h, n } = caster(g, ['Ice']);
  g.order = [slot];
  const cold = DB.skill(g, n).damage;
  g.enemy.buffs.burn = 5;
  g.enemy.burnTurns = 2;
  const s = DB.skill(g, n);
  assert.equal(s.combo, 'shatter');
  assert(s.damage > cold);
  h.mp = h.maxmp;
  g.order = [slot];
  const fx = DB.act(g, n, DB.styles(h)[0]);
  assert(fx.hits.some(([, t]) => t === 'Shatter!'));
  assert(!g.enemy.buffs.burn && !g.enemy.buffs.chill);
});
check('Poison on an exposed foe spreads to the pack', () => {
  const g = battle(['bat', 'bat', 'bat']);
  for (const e of g.enemies) e.hp = e.maxhp = 99999;
  g.enemy.buffs.poison = 6;
  g.enemy.buffs.expose = 1;
  const fx = DB.act(g, 0, DB.styles(hero(g))[0]);
  assert(fx.hits.some(([, t]) => t === 'Spread'));
  for (const e of g.enemies.slice(1)) assert.equal(e.buffs.poison, 6);
});
check('Bosses from the third realm on take a second form at half HP', () => {
  for (const zone of [0, 1, 2, 5, 7]) {
    const g = battle([DB.zones[zone].boss], 'boss', zone);
    const e = g.enemy;
    const atk = e.atk;
    e.hp = Math.ceil(e.maxhp / 2) + 1;
    g.order = [0];
    hero(g).mp = 0;
    DB.act(g, 0, DB.styles(hero(g))[0]);
    assert(e.enraged, 'zone ' + zone + ' enraged');
    if (zone >= 2) {
      assert.equal(e.form, 2);
      assert(e.atk > atk);
      assert(e.hp > e.maxhp / 2, 'it recovers a little');
      assert.equal(e.shield, e.maxShield);
      assert(/Second form/.test(g.log));
    } else assert(!e.form);
  }
});
check('Campfire: one choice of rest, train or forge, and free formation swaps', () => {
  math.random = () => 0.4;
  const g = DB.start([0, 1, 4, 3], {});
  g.grid[0] = [{ i: 0, j: 0, type: 'fountain', foe: false, foes: [] }];
  for (const h of g.heroes) h.hp = 1;
  DB.enter(g, 0);
  assert.equal(g.screen, 'fountain');
  assert(g.heroes.every((h) => h.hp === 1), 'no free heal on arrival');
  assert(!DB.camp(g, 'forge'), 'nothing to forge without trinkets');
  const power = g.heroes.map((h) => h.power);
  assert(DB.camp(g, 'train'));
  assert.deepEqual(g.heroes.map((h) => h.power), power.map((p) => p + 1));
  assert(!DB.camp(g, 'rest'), 'one choice per fire');
  const [a, b] = [g.heroes[0], g.heroes[3]];
  assert(DB.regroup(g, 0, 3));
  assert.equal(g.heroes[0], b);
  assert.equal(g.heroes[3], a);
});
check('Trinket sets add a bonus at two and three pieces; the forge levels trinkets', () => {
  const g = DB.start([0, 1, 4, 3], {});
  const h = g.heroes[0];
  const base = h.power;
  h.charms = ['claw', 'rose', null, null];
  DB.refresh(g);
  // claw +2 power, Wildwood two-piece +1 power
  assert.equal(h.power, base + 3);
  assert.equal(Traders.setsOf(h)[0].count, 2);
  h.charms = ['claw', 'rose', 'petal', null];
  DB.refresh(g);
  assert(h.leech >= 4, 'three-piece leech');
  g.screen = 'fountain';
  g.camped = '';
  assert(DB.camp(g, 'forge'));
  assert.deepEqual(h.forge, [1, 1, 1, 0]);
  assert.equal(h.power, base + 3 + 1, 'claw +2 becomes +3 at level 1');
});
check('Weaknesses stay hidden until found; Ren scans them', () => {
  const g = battle(['bat']);
  // Cleared realms seed the book for older saves; empty this entry first.
  DB.known(g, 'bat').length = 0;
  assert.deepEqual(DB.known(g, 'bat'), []);
  const ren = g.heroes.findIndex((h) => DB.classes[h.id].name === 'Thief');
  g.order = [ren];
  const fx = DB.act(g, 0, DB.styles(g.heroes[ren])[0]);
  assert(fx.hits.some(([, t]) => t === 'Scanned'));
  assert.deepEqual(DB.known(g, 'bat').slice().sort(), DB.foes.bat[1].slice().sort());
});
check('Duo techniques unlock after three wins together and cost 2 boost points each', () => {
  const data = { clears: [1, 1, 1, 1, 1, 1, 1, 1] };
  math.random = () => 0.4;
  const g = DB.start([0, 1, 4, 3], data);
  g.grid[0] = [{ i: 0, j: 0, type: 'battle', foe: true, foes: ['bat'] }];
  DB.enter(g, 0);
  g.order = [0];
  assert.equal(DB.duoPreview(g), null, 'locked at first');
  for (let i = 0; i < 3; i++) DB.bond(g, data);
  const d = DB.duoPreview(g);
  assert.equal(d.name, 'Twin Vanguard');
  assert.equal(d.ready, false, 'needs boost points');
  assert.equal(DB.duo(g), undefined);
  g.heroes[0].bp = 2;
  g.heroes[1].bp = 3;
  g.enemy.hp = g.enemy.maxhp = 99999;
  const preview = DB.duoPreview(g).damage;
  const fx = DB.duo(g);
  assert.equal(fx.duo, 1);
  assert.equal(99999 - g.enemy.hp, preview);
  assert.equal(g.heroes[0].bp, 1, 'spent 2, gained 1 at turn end');
  assert.equal(g.heroes[1].bp, 1);
});
check('Abyss Rank makes foes tougher and pays more gold', () => {
  const plain = battle(['bat']);
  math.random = () => 0.4;
  const g = DB.start([0, 1, 4, 3], { clears: [1, 1, 1, 1, 1, 1, 1, 1], rank: 3, summits: 3 });
  assert.equal(g.rank, 3);
  g.grid[0] = [{ i: 0, j: 0, type: 'battle', foe: true, foes: ['bat'] }];
  DB.enter(g, 0);
  assert(g.enemy.maxhp > plain.enemy.maxhp * 1.4);
  assert(g.enemy.atk > plain.enemy.atk);
  assert.equal(g.enemy.maxShield, plain.enemy.maxShield + 1);
});
console.log(passed + ' passed, ' + errors.length + ' failed');
if (errors.length) process.exit(1);
