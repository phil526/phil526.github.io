// Run "node test-rules/tower.js" from the unpacked project.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const source = fs.readFileSync(__dirname + '/../model.js', 'utf8');
const factory = Function('TowerExtras', 'Traders', source + '; return DB');
const DB = factory();
const copy = (value) => JSON.parse(JSON.stringify(value));
let seed = 103034;
Math.random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
let passed = 0;
function check(name, fn) {
  fn();
  passed++;
  console.log('OK', name);
}
const party = [0, 1, 2, 3];
function startWith(hero = 0, pack = false) {
  const squad = [hero, ...party.filter((id) => id !== hero)].slice(0, 4);
  const data = { saboteur: hero === 5 };
  const g = DB.start(squad, data);
  if (pack) DB.enter(g, 2);
  else {
    g.path = [1, 1, 1, 1, 1];
    DB.enter(g, 0);
  }
  return { data, g, h: g.heroes[0] };
}
function victory(g, data) {
  g.enemies.forEach((e) => (e.hp = 0));
  DB.reward(g, data);
  DB.claim(g, 0);
}
check('Six heroes with legal attack styles use current weaknesses and restored MP', () => {
  assert.deepEqual(DB.styles({ id: 0 }), ['Slash', 'Piercing', 'Blunt']);
  assert.deepEqual(DB.styles({ id: 1 }), ['Blunt']);
  for (const enemy of Object.values(DB.foes)) {
    assert(!enemy[1].includes('Dagger'));
    assert.notEqual(enemy[2], 'Dagger');
  }
  for (let id = 0; id < 6; id++) {
    const squad = startWith(id);
    for (const style of DB.styles(squad.h)) {
      const g = DB.restore(copy(squad.g));
      const h = g.heroes[0];
      h.mp = 0;
      const attack = DB.skill(g, 0, style);
      const expected = DB.weak(g.enemy).includes(style);
      assert.equal(attack.good, expected);
      assert.equal(attack.type, style);
      const fx = DB.act(g, 0, style);
      assert.equal(fx.type, style);
      assert.equal(g.enemy.maxhp - g.enemy.hp, attack.damage);
      assert.equal(h.mp, 2);
    }
    assert.equal(DB.skill(squad.g, 0, 'invalid').type, DB.styles(squad.h)[0]);
  }
});
check(
  'Signature actions recover health or mana, create guard, steal once, and detonate poison',
  () => {
    for (let id = 0; id < 6; id++) {
      const { g, h } = startWith(id);
      assert(DB.actions(h).includes(6));
      for (const ally of g.heroes) ally.mp = 7;
      h.hp -= 20;
      g.enemy.buffs.poison = 8;
      const move = DB.skill(g, 6);
      const gold = g.gold;
      DB.act(g, 6);
      switch (id) {
        case 0:
          assert.equal(h.hp, h.maxhp - 4);
          assert(h.buffs.guard);
          break;
        case 1:
          assert(g.heroes.every((a) => a.buffs.guard));
          break;
        case 2:
          assert.equal(h.mp, 5);
          assert.equal(h.hp, h.maxhp - 15);
          assert.equal(g.heroes[1].mp, 9);
          break;
        case 3: {
          assert(g.gold > gold);
          const once = g.gold;
          g.order = [0, 4];
          DB.act(g, 6);
          assert.equal(g.gold, once);
          break;
        }
        case 4:
          assert.equal(h.mp, 13);
          break;
        case 5:
          assert(!g.enemy.buffs.poison);
          assert.equal(move.damage - DB.skill({ ...g, order: [0] }, 6).damage, 24);
          break;
      }
    }
  },
);
check('Only poison ticks earn unlock progress, and only a won battle commits it once', () => {
  const { g, data } = startWith(3, true);
  data.poisonKills = 9;
  g.order = [4, 5, 6, 0, 1, 2, 3];
  for (const [i, e] of g.enemies.entries()) {
    e.hp = i === 0 ? 2 : 5;
    e.buffs.poison = 2;
    e.poisonTurns = 1;
  }
  g.enemies[1].buffs.burn = 5;
  g.enemies[1].burnTurns = 1;
  DB.enemyAct(g);
  DB.enemyAct(g);
  DB.enemyAct(g);
  assert.equal(g.poisonKills, 1);
  assert.equal(data.poisonKills, 9);
  const run = DB.restore(copy(g));
  DB.lodge(data, run);
  assert.equal(DB.act(run, 0).result, 'won');
  DB.reward(run, data);
  assert.equal(run.haul.poisonKills, 1);
  assert.equal(data.poisonKills, 10);
  DB.reward(run, data);
  DB.lodge(data, run);
  assert.equal(data.poisonKills, 10);
  assert(!DB.unlocked(data, 5));
  data.saboteur = true;
  assert(DB.unlocked(data, 5));
  assert(DB.unlocked({}, 0));
});
check('Boss rewards, crystal payouts and floor transitions cannot duplicate on reload', () => {
  let { g, data } = startWith();
  let total = 0;
  const initial = copy(g.heroes);
  let prevHP = 0,
    prevATK = 0,
    prevDefense = -1;
  for (let floor = 1; floor <= 3; floor++) {
    if (floor > 1) {
      g.path = [1, 1, 1, 1, 1];
      DB.enter(g, 0);
    }
    assert.equal(g.floor, floor);
    assert(g.enemy.hp > prevHP && g.enemy.atk > prevATK && g.enemy.armor > prevDefense);
    prevHP = g.enemy.hp;
    prevATK = g.enemy.atk;
    prevDefense = g.enemy.armor;
    g.heroes[3].hp = 0;
    victory(g, data);
    assert.equal(g.heroes[0].perks.length, floor);
    assert.equal(g.heroes[3].hp, 1);
    const preUpgrade = copy(g.heroes);
    assert.equal(DB.levelUp(g, data), '');
    assert.equal(g.screen, 'promotion');
    assert.equal(g.promoting, 0);
    total += floor * 2 + 1;
    assert.equal(data.crystals, total);
    assert(DB.levelUp(g, data));
    assert.equal(data.crystals, total);
    assert(DB.nextFloor(g, 0, data));
    for (let i = 0; i < 4; i++) {
      g = DB.restore(copy(g));
      DB.lodge(data, g);
      const h = g.heroes[i],
        old = preUpgrade[i];
      assert.equal(h.maxhp, old.maxhp + 8);
      assert.equal(h.maxmp, old.maxmp + 3);
      assert.equal(h.power, old.power + 2);
      assert.equal(h.armor, old.armor + 1);
      assert.equal(h.hp, h.maxhp);
      assert.equal(h.mp, h.maxmp);
      assert.equal(h.level, initial[i].level + floor);
      assert.equal(g.promoting, i);
      const options = DB.championChoices(h);
      assert.equal(options.length, 3);
      assert.equal(options[1].rank, floor - 1);
      assert(DB.promote(g, 4));
      assert.equal(DB.promote(g, 8), '');
      assert.equal(h.champions[1], floor);
      assert.equal(h.lastChampion, 8);
      assert(DB.actions(h).includes(8));
    }
    assert.equal(g.promoting, 4);
    assert(DB.promote(g, 8));
    assert.equal(data.highest, floor);
    if (floor === 3) {
      assert(DB.nextFloor(g, 0));
      assert.equal(data.highest, 3);
      break;
    }
    const saved = copy(g.heroes),
      purse = g.gold;
    if (floor === 2) g.screen = 'ascent';
    assert.equal(DB.nextFloor(g, 0), '');
    assert.equal(data.highest, floor + 1);
    assert.equal(g.path.length, 0);
    assert.equal(g.screen, 'map');
    assert.equal(g.events.length, 0);
    assert.equal(g.gold, purse);
    assert.deepEqual(g.heroes, saved);
  }
  const fresh = DB.start(party, data);
  assert.equal(fresh.floor, 1);
  assert.equal(data.crystals, 15);
  assert.deepEqual(fresh.heroes[0].champions, [0, 0, 0]);
  assert.equal(fresh.heroes[0].level, 1);
});
check('All 18 champion skills are gated, upgradeable and preserve legal targets', () => {
  for (let id = 0; id < 6; id++)
    for (let slot = 7; slot < 10; slot++) {
      const { g, h } = startWith(id, true);
      assert.equal(DB.act(g, slot), undefined);
      const options = DB.championChoices(h);
      const item = options.find((choice) => choice.slot === slot);
      assert(item && item.desc && item.name && item.rank === 0);
      h.champions[slot - 7] = 1;
      const first = DB.skill(g, slot);
      h.champions[slot - 7]++;
      const next = DB.skill(g, slot);
      assert(first.damage ? first.damage < next.damage : first.tip !== next.tip);
      assert.equal(item.name, next.name);
      if (next.effect === 'cleanse') {
        for (const hero of g.heroes) {
          hero.buffs = { Frail: 1, Hex: 1, Slow: 1 };
          hero.hp -= 15;
        }
      }
      const mp = h.mp;
      const fx = DB.act(g, slot);
      assert.equal(h.mp, mp - next.cost);
      assert.equal(fx.name, item.name);
      if (next.area) assert.equal(fx.hits.filter(([target, , kind]) => target >= 4 && ['hurt', 'crit'].includes(kind)).length, 3);
      if (next.effect === 'cleanse')
        assert(
          g.heroes.every(
            (hero) =>
              !hero.buffs.Hex && !hero.buffs.Frail && !hero.buffs.Slow && hero.hp === hero.maxhp,
          ),
        );
      if (next.effect === 'barrier')
        assert(g.heroes.every((hero) => hero.buffs.ward === next.shield));
      if (next.effect === 'regen')
        assert(g.heroes.every((hero) => hero.buffs.regen === next.recovery));
      if (next.effect === 'bastion') assert(h.buffs.guard && h.buffs.ward === 2 * next.shield);
      if (next.effect === 'challenge') assert.equal(h.buffs.ward, 12);
      if (next.effect === 'provoke')
        for (const slot of [4, 5, 6]) {
          assert(!DB.intent(g, slot).aoe);
          assert.equal(DB.intent(g, slot).victim, 0);
        }
    }
});
check(
  'A group attack can kill multiple foes, omit defeated slots and award exactly one victory',
  () => {
    const { g, h, data } = startWith(4, true);
    h.champions[0] = 1;
    g.enemies[0].hp = 1;
    g.enemies[1].hp = 1;
    g.enemies[2].hp = g.enemies[2].maxhp = 200;
    assert.equal(DB.act(g, 7).result, 'next');
    assert.equal(g.target, 6);
    assert.deepEqual(
      g.enemies.map((e) => !!e.hp),
      [false, false, true],
    );
    assert(!g.order.includes(4) && !g.next.includes(5));
    g.order = [0, 6];
    g.enemy.hp = 1;
    assert.equal(DB.act(g, 7).result, 'won');
    DB.reward(g, data);
    DB.reward(g, data);
    assert.equal(g.kills, 1);
  },
);
check('Optional tower and equipment hooks apply once and survive stat or weapon changes', () => {
  let initCalls = 0;
  const extras = {
    init(g) {
      initCalls++;
      g.heroes[0].power += 3;
      g.heroes[0].maxhp += 5;
      g.heroes[0].hp += 5;
    },
  };
  const traders = {
    bonuses(h) {
      return h.mark ? { power: 2, flame: 4, armor: -1, fortify: 3 } : {};
    },
  };
  const api = factory(extras, traders),
    data = {};
  const g = api.start(party, data),
    h = g.heroes[0];
  assert.equal(initCalls, 1);
  assert.equal(h.power, 3);
  h.mark = true;
  for (let i = 0; i < 4; i++) {
    api.refresh(g);
    api.lodge(data, g);
  }
  assert.equal(h.power, 5);
  assert.equal(h.armor, -1);
  assert.equal(api.trade(data, g, 'w0a', 'buy'), '');
  assert.equal(api.trade(data, g, 'w0a', 'equip'), '');
  assert.equal(h.power, 7);
  data.lodge.heroes[0].xp = 10;
  assert.equal(api.spend(data, g, 0, 'stats', 2), '');
  assert.equal(h.power, 8);
  api.enter(g, 1);
  assert(g.heroes.every((a) => a.buffs.ward === 3));
  const damage = api.skill(g, 0).damage;
  const reload = api.restore(copy(g));
  api.lodge(data, reload);
  assert.equal(initCalls, 1);
  assert.equal(api.skill(reload, 0).damage, damage);
  const reloaded = reload.heroes[0];
  delete reloaded.mark;
  api.refresh(reload);
  assert.equal(reloaded.power, 6);
  assert.equal(reloaded.armor, 0);
  assert(api.skill(reload, 0).damage < damage);
});
check('Room gold is paid once from either a quiet room or a fight', () => {
  for (const type of ['fountain', 'event', 'shop']) {
    const g = DB.start(party);
    const node = g.grid.flat().find((n) => n.type === type);
    const old = g.gold;
    g.path = Array(node.i).fill(1);
    DB.enter(g, node.j);
    assert.equal(g.gold, old + 6);
    if (type === 'event') {
      g.events = [3];
      DB.resolveEvent(g, true);
      assert.equal(g.gold, old);
      victory(g, {});
      assert.equal(g.gold, old + 32);
    }
  }
});
// Exercise the actual optional integrations with the same script scope as the HTML build.
const extrasSource = fs.readFileSync(__dirname + '/../tower.js', 'utf8');
const tradersSource = fs.readFileSync(__dirname + '/../traders.js', 'utf8');
const full = Function(
  [source, extrasSource, tradersSource, 'return {db:DB, tower:TowerExtras,traders:Traders}'].join(
    '\n',
  ),
)();
check('The shrine checks both poison kills and crystals and consumes a legacy once', () => {
  const { db, tower } = full;
  const data = { crystals: 5, poisonKills: 9, legacy: { 0: 7 } };
  db.lodge(data);
  tower.ready(data);
  assert(tower.buy(data, 3));
  data.poisonKills = 10;
  data.crystals = 4;
  assert(tower.buy(data, 3));
  data.crystals = 5;
  assert.equal(tower.buy(data, 3), '');
  assert.equal(data.crystals, 0);
  assert(db.unlocked(data, 5));
  const run = db.start([0, 1, 2, 5], data);
  assert.equal(run.heroes[0].champions[0], 1);
  const later = db.start([0, 1, 2, 5], data);
  assert.equal(later.heroes[0].champions[0], 0);
});
check('Good and cursed trader gear persists between floors and leaves no stat residue', () => {
  const { db, traders } = full;
  const data = {};
  const g = db.start(party, data),
    h = g.heroes[0];
  const regular = traders.stock(g)[0];
  const cursed = traders.stock(g,true)[0];
  g.gold=80;
  const buy = (item,evil) => {
    const before=g.gold;
    traders.act(g,'trader-offer-'+item.id,evil);
    traders.act(g,'trader-pay-'+item.id,evil);
    assert.equal(g.gold,before-item.price);
    assert.equal(h.charms[0],item.id);
    for(const [key,amount] of Object.entries(item.stats)) assert.equal(h[key],amount);
  };
  buy(regular,false);
  buy(cursed,true);
  assert.equal(g.charmBag[regular.id],1);
  const stats = {...traders.bonuses(h)};
  assert.equal(stats.armor,cursed.stats.armor);
  g.path = [1, 1, 1, 1, 1];
  db.enter(g, 0);
  g.enemy.hp = 0;
  db.reward(g, data);
  db.claim(g, -1);
  db.levelUp(g, data);
  for (let i = 0; i < 4; i++) db.promote(g, 7);
  db.nextFloor(g, 1, data);
  db.refresh(g);
  for(const [key,value] of Object.entries(stats)) {
    const levelBonus = key==='armor'?1:key==='power'?2:0;
    assert.equal(h[key],value+levelBonus);
  }
  const next = db.start(party, data);
  assert.equal(next.heroes[0].flame, 0);
  assert.equal(next.heroes[0].armor, 0);
});
function castBest(g, db) {
  const actor = db.current(g);
  const living = g.heroes.filter((h) => h.hp);
  let max = -Infinity,
    slot,
    index,
    style;
  for (let i = 0; i < g.enemies.length; i++) {
    if (!db.target(g, i + 4)) continue;
    const foe = g.enemy;
    const threat = db.intent(g);
    for (const n of db.actions(actor)) {
      for (const option of n === 0 ? db.styles(actor) : [undefined]) {
        const s = db.skill(g, n, option);
        if (s.cost > actor.mp) continue;
        const dot = (foe.buffs.poison || 0) + (foe.buffs.burn || 0);
        let value = s.damage;
        if (s.area) value *= g.enemies.filter((e) => e.hp).length;
        if (s.effect === 'weaken' && !foe.buffs.weaken)
          value += threat.damage * (threat.aoe ? 0.8 : 0.35);
        if (s.effect === 'expose' && !foe.buffs.expose) value += 8;
        if (s.effect === 'drain')
          value += Math.min(9 + actor.healing, Math.max(...living.map((h) => h.maxhp - h.hp)));
        if (s.effect === 'heal')
          value += living.reduce((v, h) => v + Math.min(h.maxhp - h.hp, s.heal), 0);
        if (s.effect === 'ward' && threat.aoe)
          value += s.ward * living.filter((h) => !h.buffs.ward).length * 0.7;
        if (s.effect === 'barrier' && threat.aoe)
          value += s.shield * living.filter((h) => !h.buffs.ward).length * 0.7;
        if (s.effect === 'poison') value += Math.min(2.5, foe.hp / 65) * s.poison;
        if (s.effect === 'burn' && !foe.buffs.burn) value += 7;
        if (s.effect === 'taunt' && !threat.aoe) value += threat.damage * 0.4;
        if (dot + s.damage >= foe.hp)
          value = 100 + (s.area ? 20 : 0) + threat.damage * (threat.aoe ? 2 : 1) - s.cost;
        if (dot >= foe.hp) value = -100;
        if (value > max) {
          max = value;
          slot = i + 4;
          index = n;
          style = option;
        }
      }
    }
  }
  db.target(g, slot);
  return db.act(g, index, style);
}
function climb(zones = [0, 1, 2], ids = party, trained = false) {
  const { db } = full;
  let data = { zone: zones[0], saboteur: true };
  const home = db.lodge(data);
  if (trained)
    for (const p of home.heroes) {
      p.nodes = [1, 1, 1, 1, 0, 0];
      p.stats = [2, 1, 2, 2];
      p.weapon = 'w' + p.id + 'b';
      home.bag[p.weapon] = 1;
    }
  let g = db.start(ids, data);
  for (let n = 0; n < 3; n++) {
    for (let room = 0; room < 6; room++) {
      const options = g.grid[room].filter((node) => db.available(g, node));
      const node = ['boss', 'fountain', 'battle', 'shop', 'event', 'treasure', 'hard']
        .map((type) => options.find((node) => node.type === type))
        .find(Boolean);
      db.enter(g, node.j);
      if (g.screen === 'event') db.resolveEvent(g, false);
      if (g.screen !== 'combat') {
        g.screen = 'map';
        continue;
      }
      for (let turn = 0; turn < 300; turn++) {
        assert(turn < 299, 'infinite battle');
        const actor = db.current(g);
        let fx;
        if (actor) {
          for (const [i, h] of g.heroes.entries()) {
            if (!h.hp) db.use(g, 'wings', i);
            if (h.hp > 0 && h.hp < 0.35 * h.maxhp) db.use(g, 'potion', i);
            if (h.mp < 4) db.use(g, 'ether', i);
          }
          fx = castBest(g, db);
        } else fx = db.enemyAct(g);
        if (fx.result === 'lost') return n;
        if (fx.result === 'won') break;
      }
      db.reward(g, data);
      db.claim(
        g,
        g.heroes.reduce((sum, h) => sum + h.hp / h.maxhp, 0) < 2.7
          ? -1
          : g.heroes.findIndex((h) => h.id === 3),
      );
    }
    assert.equal(g.screen, 'victory');
    db.levelUp(g, data);
    for (const h of g.heroes) db.promote(g, [8, 9, 7, 8, 8, 7][h.id]);
    g.screen = 'ascent';
    g = db.restore(copy(g));
    db.lodge(data, g);
    if (n < 2) {
      assert.equal(db.nextFloor(g, zones[n + 1]), '');
      assert.equal(g.floor, n + 2);
    }
  }
  assert.equal(data.crystals, 15);
  assert.equal(data.highest, 3);
  return 3;
}
check('Three complete floors can be cleared in one run without forcing combat outcomes', () => {
  seed = 7001;
  assert.equal(climb([0, 1, 2], party, true), 3);
});
check('Realms open in order: each unlocks once the realm before it is cleared', () => {
  const data = { clears: DB.zones.map(() => 0) };
  assert(DB.zoneOpen(data, 0));
  assert(!DB.zoneOpen(data, 1));
  assert(!DB.zoneOpen(data, 7));
  assert.match(DB.lockReason(1), /Ember Keep/);
  data.clears[0] = 1;
  assert(DB.zoneOpen(data, 1));
  assert(!DB.zoneOpen(data, 2));
  data.clears[5] = 2; // an old save that already beat a later realm keeps it open
  assert(DB.zoneOpen(data, 5));
  assert(DB.zoneOpen(data, 6));
  assert(!DB.zoneOpen(data, 3));
  const { g } = startWith(0);
  g.screen = 'ascent';
  g.promoting = g.heroes.length;
  const fresh = { clears: DB.zones.map(() => 0) };
  assert.match(DB.nextFloor(g, 2, fresh), /unlock/);
  assert.equal(g.floor, 1);
});
module.exports = { climb };
console.log(passed + ' tower regression checks passed');
