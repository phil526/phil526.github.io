// Run with "node test-rules/trinkets.js" from an unpacked source archive.
'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const source = fs.readFileSync(__dirname + '/../model.js', 'utf8');
const traders = fs.readFileSync(__dirname + '/../traders.js', 'utf8');
const math = Object.create(Math);
const { DB, Traders } = Function(
  'Math',
  source + '\n' + traders + '\nreturn { DB, Traders };',
)(math);
// These checks isolate perks and trinkets; formation rows are covered in formation.js.
Object.assign(DB.ROW, { frontWeapon: 1, backWeapon: 1, backSpell: 1, backGuard: 1, pull: false });
const copy = (value) => JSON.parse(JSON.stringify(value));
const slotNames = ['weapon', 'armor', 'spirit', 'relic'];
// Class boons are measured on trinkets with plain stats. Trinkets that also add a
// status on hit or at the start of battle are checked on their own further down.
const statusKeys = ['scorch', 'frost', 'sunder', 'sap', 'valor', 'mend', 'goad', 'hexed', 'frail'];
const plain = (item) => !statusKeys.some((k) => item.stats[k]);
const slots = slotNames.map((_, i) => Traders.catalog.filter((item) => item.slot === i && plain(item)));
let passed = 0;
const errors = [];
function check(label, test) {
  try {
    test();
    passed++;
    console.log('OK', label);
  } catch (err) {
    errors.push(label);
    console.error('FAIL', label, err.message);
  }
}
function buy(g, index, item) {
  // Choose a reproducible first draw for this item's column. No forced
  // purchase or manual gear assignment bypasses the actual merchant.
  const { slot, cursed } = Traders.catalog.find((o) => o.id === item);
  const pool = Traders.catalog.filter((o) => o.slot === slot && o.cursed === cursed);
  const draw = (pool.findIndex((o) => o.id === item) + 0.5) / pool.length;
  math.random = () => draw;
  const shelf = Traders.stock(g, cursed);
  delete math.random;
  assert.equal(shelf[slot].id, item);
  const act = (action) => Traders.act(g, 'trader-' + action, cursed);
  const before = g.gold;
  act('hero-' + index);
  act('offer-' + item);
  act('pay-' + item);
  assert(g.gold < before, 'Purchase did not deduct gold');
  assert(g.heroes[index].charms.includes(item), 'Purchase did not equip ' + item);
}
function equip(hero, { slot, id: item }) {
  const data = { saboteur: true };
  const squad = [hero, ...[0, 1, 2, 3, 4, 5].filter((id) => id !== hero)].slice(0, 4);
  const g = DB.start(squad, data);
  g.gold = 100;
  buy(g, 0, item);
  assert.equal(g.heroes[0].charms[slot], item);
  // All tests start from a saved purchase. Repeated refreshes must not stack modifiers.
  const resume = DB.restore(copy(g));
  DB.lodge(data, resume);
  DB.refresh(resume);
  DB.refresh(resume);
  assert.deepEqual(resume.heroes, g.heroes);
  resume.path = [1, 1, 1, 1, 1];
  DB.enter(resume, 0);
  return resume;
}
// Retain the item's real stats (including curses) and any starting shields. The
// comparison actor differs only in whether its class sees a filled charm slot.
function control(g, hero = 0) {
  const run = DB.restore(copy(g));
  run.heroes[hero].charms = [null, null, null, null];
  run.heroes[hero].traderBonus = {};
  return run;
}
function boon(hero, slot, label, test) {
  check(DB.classes[hero].name + ' · ' + slotNames[slot] + ' · ' + label, () => {
    for (const item of slots[slot]) {
      try {
        test(equip(hero, item));
      } catch (error) {
        error.message = item.name + ' · ' + error.message;
        throw error;
      }
    }
  });
}
function dealt(g, n, style) {
  const forecast = DB.skill(g, n, style).damage;
  const before = g.enemy.hp;
  const fx = DB.act(g, n, style);
  assert(fx, 'Action must succeed');
  assert.equal(before - g.enemy.hp, forecast, 'Damage preview must match actual damage');
  return forecast;
}
function bonusDamage(g, n, style, amount) {
  const normal = control(g);
  const equipped = DB.restore(copy(g));
  const difference = dealt(equipped, n, style) - dealt(normal, n, style);
  assert.equal(difference, amount, 'Expected ' + amount + ' extra damage, saw ' + difference);
}
function received(run, area) {
  // The Drake uses a party attack in round one, then hits hero 0 in round four.
  run.round = area ? 1 : 4;
  run.order = [4, 0, 1, 2, 3];
  run.enemy.atk = 26;
  const h = run.heroes[0];
  const before = h.hp;
  const move = DB.intent(run);
  assert.equal(move.aoe, area);
  if (!area) assert.equal(move.victim, 0);
  assert(DB.enemyAct(run));
  return before - h.hp;
}
function mitigation(g, amount, area = false) {
  const without = received(control(g), area);
  const withItem = received(DB.restore(copy(g)), area);
  assert.equal(
    without - withItem,
    amount,
    'Expected ' + amount + ' less damage, saw ' + (without - withItem),
  );
}
// A rally and weakness deliberately amplify the ordinary hit. All class damage
// bonuses must remain flat after multipliers, for both attacks and paid skills.
for (const [id, type, foe, skill, other] of [
  [0, 'Slash', 'slime', 1, 'Blunt'],
  [1, 'Blunt', 'mimic', 1, null],
  [2, 'Light', 'knight', 2, 'Blunt'],
  [3, 'Piercing', 'bat', 1, 'Slash'],
  [4, 'Fire', 'slime', 1, 'Ice'],
  [5, 'Piercing', 'bat', 1, 'Fire'],
]) {
  boon(id, 0, id === 5 ? 'poisoned targets' : type + ' damage', (g) => {
    g.enemy.id = foe;
    g.heroes[0].buffs.rally = 35;
    if (id === 5) {
      bonusDamage(g, 0, type, 0);
      g.enemy.buffs.poison = 6;
      g.enemy.poisonTurns = 3;
    }
    assert(DB.skill(g, 0, type).good);
    bonusDamage(g, 0, type, 4);
    bonusDamage(g, skill, undefined, 4);
    if (other) bonusDamage(g, 0, other, id === 5 ? 4 : 0);
  });
}
boon(0, 1, 'below half HP', (g) => {
  const h = g.heroes[0];
  h.hp = h.maxhp / 2;
  mitigation(g, 0, true);
  h.hp--;
  mitigation(g, 3, true);
});
boon(1, 1, 'guard or taunt', (g) => {
  mitigation(g, 0);
  const buffs = g.heroes[0].buffs;
  buffs.guard = 1;
  mitigation(g, 4);
  delete buffs.guard;
  buffs.taunt = 1;
  mitigation(g, 4);
  buffs.guard = 1;
  mitigation(g, 4);
});
boon(2, 1, 'party attacks', (g) => {
  mitigation(g, 0);
  mitigation(g, 4, true);
});
boon(3, 1, 'poisoned attackers', (g) => {
  mitigation(g, 0);
  g.enemy.buffs.poison = 3;
  g.enemy.poisonTurns = 2;
  mitigation(g, 3);
});
boon(4, 1, 'at least six MP', (g) => {
  g.heroes[0].mp = 5;
  mitigation(g, 0);
  g.heroes[0].mp = 6;
  mitigation(g, 4);
});
boon(5, 1, 'weakened attackers', (g) => {
  mitigation(g, 0);
  g.enemy.buffs.weaken = 1;
  mitigation(g, 3);
});
boon(0, 2, 'War Cry', (g) => {
  const plain = control(g);
  DB.act(g, 2);
  DB.act(plain, 2);
  g.heroes.forEach((h, i) => assert.equal(h.buffs.rally - plain.heroes[i].buffs.rally, 15));
});
boon(1, 2, 'Bulwark', (g) => {
  const plain = control(g);
  DB.act(g, 2);
  DB.act(plain, 2);
  g.heroes.forEach((h, i) => assert.equal(h.buffs.ward - plain.heroes[i].buffs.ward, 4));
});
boon(2, 2, 'Blessing', (g) => {
  g.heroes.forEach((h) => (h.hp -= 28));
  const plain = control(g);
  DB.act(g, 1);
  DB.act(plain, 1);
  g.heroes.forEach((h, i) => assert.equal(h.hp - plain.heroes[i].hp, 4));
});
boon(3, 2, 'Venom', (g) => {
  const plain = control(g);
  DB.act(g, 1);
  DB.act(plain, 1);
  assert.equal(g.enemy.buffs.poison - plain.enemy.buffs.poison, 3);
  assert.equal(g.enemy.poisonTurns, 3);
});
boon(4, 2, 'Mana Drain', (g) => {
  g.heroes[0].mp = 0;
  const plain = control(g);
  DB.act(g, 6);
  DB.act(plain, 6);
  assert.equal(g.heroes[0].mp - plain.heroes[0].mp, 3);
});
boon(5, 2, 'Toxic Dart', (g) => {
  const plain = control(g);
  DB.act(g, 0);
  DB.act(plain, 0);
  assert.equal(g.enemy.buffs.poison - plain.enemy.buffs.poison, 2);
  assert.equal(g.enemy.poisonTurns, 3);
});
boon(0, 3, 'exposed targets', (g) => {
  g.heroes[0].buffs.rally = 35;
  bonusDamage(g, 0, 'Slash', 0);
  g.enemy.buffs.expose = 1;
  bonusDamage(g, 0, 'Slash', 6);
  bonusDamage(g, 0, 'Piercing', 6);
});
boon(1, 3, 'Intercept', (g) => {
  const before = g.heroes.map((h) => h.buffs.ward || 0);
  DB.act(g, 1);
  assert(g.heroes[0].buffs.taunt);
  g.heroes.forEach((h, i) => assert.equal((h.buffs.ward || 0) - before[i], i === 0 ? 6 : 0));
});
boon(2, 3, 'Pray', (g) => {
  g.heroes.forEach((h) => (h.mp = 6));
  const plain = control(g);
  DB.act(g, 6);
  DB.act(plain, 6);
  g.heroes.forEach((h, i) => assert.equal(h.mp - plain.heroes[i].mp, 2));
});
boon(3, 3, 'Steal', (g) => {
  const plain = control(g);
  DB.act(g, 6);
  DB.act(plain, 6);
  assert.equal(g.gold - plain.gold, 8);
  const first = g.gold;
  g.order = [0, 4];
  DB.act(g, 6);
  assert.equal(g.gold, first, 'A foe cannot be robbed twice');
});
boon(4, 3, 'Ice damage', (g) => {
  g.heroes[0].buffs.rally = 35;
  bonusDamage(g, 0, 'Fire', 0);
  bonusDamage(g, 0, 'Ice', 5);
  bonusDamage(g, 2, undefined, 5);
});
boon(5, 3, 'Detonate', (g) => {
  bonusDamage(g, 6, undefined, 0);
  for (const poison of [1, 7, 14]) {
    const probe = DB.restore(copy(g));
    probe.enemy.buffs.poison = poison;
    probe.enemy.poisonTurns = 3;
    bonusDamage(probe, 6, undefined, poison);
    assert.equal(dealt(probe, 6) - dealt(DB.restore(copy(g)), 6), 4 * poison);
  }
});
const startWith = (hero, id) =>
  equip(
    hero,
    Traders.catalog.find((o) => o.id === id),
  );
check('Hybrid attacks apply poison, Fire, life recovery and curses together', () => {
  for (const [id, power, armor, flame, poison, leech] of [
    ['asp', 1, 0, 0, 1, 0],
    ['vile', 3, -3, 0, 2, 0],
    ['ash', 0, 0, 2, 0, 1],
    ['talon', 0, -3, 5, 0, 3],
    ['coil', 0, 0, 1, 1, 0],
    ['coilcrown', -2, 0, 4, 2, 0],
    ['seed', 0, 0, 0, 0, 1],
    ['soul', 0, -2, 0, 0, 3],
  ]) {
    const g = startWith(0, id);
    const h = g.heroes[0];
    assert.deepEqual([h.power, h.armor, h.flame], [power, armor, flame]);
    h.hp -= 8;
    dealt(g, 0);
    assert.equal(h.hp, h.maxhp - 8 + leech);
    assert.equal(g.enemy.buffs.poison || 0, poison);
    if (poison) assert.equal(g.enemy.poisonTurns, 3);
  }
});
check('Elemental percentages modify only matching damage types', () => {
  for (const [id, types, bonus] of [
    ['coal', ['Fire', 'Dark'], 15],
    ['void', ['Fire', 'Dark'], 35],
    ['hide', ['Ice'], 15],
    ['wyrm', ['Ice'], 35],
  ]) {
    const g = startWith(4, id);
    g.enemy.id = 'knight'; // Neutral to all three elements.
    assert(Traders.inventory(g.heroes[0])[0].includes('+' + bonus + '%'));
    for (const type of ['Fire', 'Dark', 'Ice']) {
      const base = DB.classes[4].skills[0][3] + g.heroes[0].power;
      const amount = Math.round(base * (types.includes(type) ? 1 + bonus / 100 : 1));
      assert.equal(dealt(DB.restore(copy(g)), 0, type), amount);
    }
  }
});
check('Support trinkets grant party shields, bonus healing and mana recovery', () => {
  for (const [id, shield, healing, mana] of [
    ['dawn', 2, 0, 0],
    ['grave', 4, 0, 0],
    ['bell', 2, 2, 0],
    ['hex', 0, 5, 2],
    ['seed', 0, 2, 0],
    ['soul', 0, 5, 0],
  ]) {
    const g = startWith(2, id);
    const mp = g.heroes[0].mp;
    for (const h of g.heroes) {
      assert.equal(h.buffs.ward || 0, shield);
      h.hp -= 24;
    }
    assert(DB.act(g, 1));
    const classBonus = ['bell', 'hex'].includes(id) ? 4 : 0;
    for (const h of g.heroes) assert.equal(h.hp, h.maxhp - 24 + 11 + healing + classBonus);
    assert.equal(g.heroes[0].mp, mp - 5 + mana);
  }
});
check('A spare charm transfers its class boon and base stats only to the new wearer', () => {
  const data = {};
  const g = DB.start([0, 1, 2, 3], data);
  g.gold = 75;
  buy(g, 0, 'claw');
  const purse = g.gold;
  const act = (id) => Traders.act(g, 'trader-' + id);
  act('slot-0');
  act('pay-claw');
  assert.equal(g.charmBag.claw, 1);
  assert.equal(g.heroes[0].power, 0);
  act('hero-1');
  act('pouch');
  act('offer-claw');
  act('pay-claw');
  assert.equal(g.gold, purse);
  assert(!g.charmBag.claw);
  assert.equal(g.heroes[0].charms[0], null);
  assert.equal(g.heroes[1].charms[0], 'claw');
  const resumed = DB.restore(copy(g));
  DB.lodge(data, resumed);
  assert.equal(resumed.heroes[0].power, 0);
  assert.equal(resumed.heroes[1].power, 2);
  resumed.path = [1, 1, 1, 1, 1];
  DB.enter(resumed, 0);
  const plain = control(resumed, 1);
  assert.equal(dealt(resumed, 0, 'Slash') - dealt(plain, 0, 'Slash'), 0);
  assert.equal(dealt(resumed, 0, 'Blunt') - dealt(plain, 0, 'Blunt'), 4);
});
// Status trinkets: debuffs on hit, buffs (or cursed debuffs) when a battle opens.
const item = (id) => Traders.catalog.find((o) => o.id === id);
const strike = (g, n = 0) => {
  g.order = [0, 4, 1, 2, 3];
  g.enemy.hp = g.enemy.maxhp = 999;
  assert(DB.act(g, n, DB.classes[g.heroes[0].id].skills[n][1]));
  return g.enemy.buffs;
};
check('Cinder Brand sets the foe burning for two turns', () => {
  const g = equip(0, item('cinder'));
  assert.equal(strike(g).burn, 3);
  assert.equal(g.enemy.burnTurns, 2);
});
check('Rime Charm chills the foe and its next attack is 20% weaker', () => {
  const g = equip(0, item('rime'));
  const plain = control(g);
  for (const run of [g, plain]) {
    run.round = 4;
    run.enemy.atk = 50;
  }
  strike(g);
  assert.equal(g.enemy.buffs.chill, 20);
  g.round = plain.round = 4;
  g.order = plain.order = [4, 0, 1, 2, 3];
  assert.equal(DB.intent(g).damage, Math.ceil(DB.intent(plain).damage * 0.8));
  DB.enemyAct(g);
  assert(!g.enemy.buffs.chill, 'Chill lasts one enemy action');
});
check('Shatter Fang exposes only with MP skills; Sapping Thorn weakens only with attacks', () => {
  const g = equip(0, item('shatter'));
  assert(!strike(g, 0).expose);
  const again = equip(0, item('shatter'));
  again.heroes[0].mp = 20;
  assert(strike(again, 1).expose);
  const sap = equip(0, item('sap'));
  assert(strike(sap, 0).weaken);
});
check('Battle-start trinkets: War Horn Power, Moss Mail Regen, Lion Crest taunt', () => {
  assert.equal(equip(0, item('horn')).heroes[0].buffs.rally, 30);
  const moss = equip(2, item('moss'));
  assert.equal(moss.heroes[0].buffs.regen, 3);
  assert.equal(moss.heroes[0].regenTurns, 3);
  assert(equip(1, item('lion')).heroes[0].buffs.taunt);
});
check('Cursed status trinkets open each battle Hexed or Frail', () => {
  assert(equip(4, item('pyre')).heroes[0].buffs.Hex);
  assert(equip(1, item('martyr')).heroes[0].buffs.Frail);
  assert(equip(0, item('bloodhorn')).heroes[0].buffs.Frail);
  assert(item('pyre').cursed && !item('cinder').cursed);
});
assert.equal(errors.length, 0, errors.join('\n'));
console.log(
  passed + ' checks passed, including all 24 class bonuses on ordinary and cursed charms.',
);
