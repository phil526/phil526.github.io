// No test framework or browser is required. Run from any directory with Node.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const DB = Function(fs.readFileSync(__dirname + '/../model.js', 'utf8') + '; return DB;')();
let seed = 492338;
Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const copy = (value) => JSON.parse(JSON.stringify(value));
const party = [0, 1, 2, 3];
let count = 0;
function check(label, run) {
  run();
  count++;
  console.log('OK', label);
}
function fresh(id = 0) {
  const data = {};
  const ids = [id, ...[0, 1, 2, 3, 4].filter((other) => other !== id)].slice(0, 4);
  const g = DB.start(ids, data);
  return { data, g, p: data.lodge.heroes[id], h: g.heroes[0] };
}
function boss(g) {
  g.path = [1, 1, 1, 1, 1];
  DB.enter(g, 0);
}
function win(g, data) {
  // Isolate the transition into loot, leaving the full combat rules to check.js.
  for (const e of g.enemies) e.hp = 0;
  DB.reward(g, data);
}
function fees(data, g, id, kind, idx) {
  const p = data.lodge.heroes[id];
  const wallet = kind === 'stats' ? 'xp' : 'ap';
  const cost = wallet === 'xp' ? DB.statCost(p, idx) : DB.trees[id][idx].cost;
  const before = p[wallet];
  assert.equal(DB.spend(data, g, id, kind, idx), '');
  assert.equal(p[wallet], before - cost);
}
function unchanged(data, g, action) {
  const state = copy({ data, g });
  assert.equal(!!action(), true);
  assert.deepEqual(copy({ data, g }), state);
}
check('Run allowances and permanent inn balances remain separate', () => {
  for (const wins of [0, 1]) {
    const data = { wins };
    const startGold = wins ? 25 : 15;
    assert.equal(DB.lodge(data).gold, startGold);
    data.lodge.gold = 75;
    for (let i = 0; i < 10; i++) {
      const g = DB.start(party, data);
      assert.equal(g.gold, startGold);
      g.gold += 100;
      assert.equal(DB.lodge(data, g).gold, 75);
    }
    const g = DB.start(party, data);
    assert.equal(g.gold, startGold);
    assert.equal(DB.start(party, data).gold, startGold);
    const legacy = { wins: 1 };
    assert.equal(DB.lodge(legacy, g).gold, 0);
  }
});
check('All classes have unique tradable equipment, treasures and real prices', () => {
  const ids = new Set(DB.catalog.map((item) => item.id));
  assert.equal(ids.size, DB.catalog.length);
  assert(DB.catalog.filter((item) => item.owner === null).length >= 3);
  for (let i = 0; i < DB.classes.length; i++) {
    const weapons = DB.catalog.filter((item) => item.owner === i && item.zone === 0);
    assert.equal(weapons.length, 3);
    assert.equal(weapons[2].base, weapons[1].id);
    assert.equal(weapons[2].armor,1);
    assert(weapons[0].price <= 15);
    assert(weapons[0].power < weapons[1].power);
  }
  for (const item of DB.catalog) {
    assert(item.name && item.desc && item.price > item.sell && item.sell > 0);
    const data = {};
    const L = DB.lodge(data);
    L.gold = item.price * 2;
    const trade = (mode) => DB.trade(data, null, item.id, mode);
    unchanged(data, null, () => trade('sell'));
    assert.equal(trade('buy'), '');
    assert.equal(trade('buy'), '');
    assert.equal(L.gold, 0);
    assert.equal(L.bag[item.id], 2);
    unchanged(data, null, () => trade('buy'));
    if (item.owner === null) unchanged(data, null, () => trade('equip'));
    else {
      assert.equal(trade('equip'), '');
      assert.equal(L.heroes[item.owner].weapon, item.id);
      assert.equal(DB.values(L.heroes[item.owner])[2], item.power);
    }
    assert.equal(trade('sell'), '');
    assert.equal(L.bag[item.id], 1);
    if (item.owner !== null) {
      unchanged(data, null, () => trade('sell'));
      assert.equal(trade('unequip'), '');
    }
    assert.equal(trade('sell'), '');
    assert(!L.bag[item.id]);
    assert.equal(L.gold, item.sell * 2);
  }
});
check('Merchant specials rotate with the room, persist on reload, and support free equipment swaps', () => {
  const {g,data}=fresh();
  data.saboteur=true;
  const specials=new Set();
  for(let zone=0;zone<4;zone++){
    let last=[];
    for(let step=0;step<6;step++){
      g.path=Array(step).fill(1);
      const market=DB.innStock(data,g,zone);
      assert.deepEqual(market, DB.innStock(copy(data),DB.restore(copy(g)),zone));
      assert.equal(market.length,new Set(market.map(o=>o.id)).size);
      for(let i=0;i<6;i++) assert(market.some(o=>o.owner===i&&!o.base));
      const featured=market.filter(o=>o.base);
      assert.equal(featured.length,2);
      assert(featured.some(o=>!last.includes(o.id)));
      last=featured.map(o=>o.id);
      for (const item of featured){
        const regular=DB.catalog.find(o=>o.id===item.base);
        assert(regular.owner===item.owner && regular.zone===zone);
        assert.equal(item.armor,1);
        assert.equal(item.power,regular.power-1);
        specials.add(item.id);
      }
    }
  }
  assert.equal(specials.size,24);
  g.gold=300;
  const item=DB.catalog.find(o=>o.base && o.owner===0);
  const hero=g.heroes[0], profile=data.lodge.heroes[0];
  const trade=(id,mode)=>assert.equal(DB.trade(data,g,id,mode),'');
  trade(item.id,'buy');
  trade(item.id,'equip');
  assert.equal(hero.armor,1);
  assert.equal(hero.power,item.power);
  assert.equal(DB.values(profile)[3],1);
  const loaded=DB.restore(copy(g));
  DB.lodge(copy(data),loaded);
  assert.equal(loaded.heroes[0].armor,1);
  assert.equal(loaded.heroes[0].power,item.power);
  trade(item.base,'buy');
  trade(item.base,'equip');
  assert.equal(hero.armor,0);
  assert.equal(hero.power,item.power+1);
  trade(item.id,'sell');
  assert.equal(data.lodge.bag[item.id],undefined);
});
check('Weapon swaps update an active party without erasing perks or spending banked gold', () => {
  const { data, g, p, h } = fresh();
  const L = data.lodge;
  L.gold = 999;
  h.power += 7;
  g.gold = 83;
  for (const [id, bonus] of [
    ['w0a', 2],
    ['w0b', 4],
  ]) {
    assert.equal(DB.trade(data, g, id, 'buy'), '');
    assert.equal(DB.trade(data, g, id, 'equip'), '');
    assert.equal(h.power, 7 + bonus);
    assert.equal(h.weapon, id);
    assert.equal(p.weapon, id);
    assert.equal(L.gold, 999);
    assert.equal(L.bag[id], 1);
  }
  assert.equal(g.gold, 0);
  unchanged(data, g, () => DB.trade(data, g, 'w4b', 'buy'));
  assert.equal(DB.trade(data, g, 'w0a', 'sell'), '');
  assert.equal(g.gold, 7);
  assert.equal(h.power, 11);
  assert.equal(DB.trade(data, g, 'w0b', 'unequip'), '');
  assert.equal(h.power, 7);
  assert.equal(DB.trade(data, g, 'w0b', 'sell'), '');
  assert.equal(g.gold, 37);
  assert.equal(L.gold, 999);
});
check('Every win adds XP and AP only to the active four, plus two drops, once per save', () => {
  for (const type of ['battle', 'hard', 'treasure', 'boss']) {
    const { data, g } = fresh(4);
    if (type === 'boss') boss(g);
    else DB.enter(g, { battle: 1, hard: 2, treasure: 0 }[type]);
    const old = g.gold;
    win(g, data);
    assert.equal(g.screen, 'reward');
    assert.equal(g.gold, old + (['hard', 'boss'].includes(type) ? 32 : 18));
    assert.equal(g.loot.length, 4);
    assert.equal(g.haul.xp, { battle: 12, treasure: 12, hard: 18, boss: 24 }[type]);
    assert.equal(g.haul.ap, g.haul.xp / 6);
    for (const p of data.lodge.heroes) {
      const active = g.heroes.some((h) => h.id === p.id);
      assert.equal(p.xp, active ? g.haul.xp : 0);
      assert.equal(p.ap, active ? g.haul.ap : 0);
    }
    assert.equal(g.haul.items.length, 2);
    const [weapon, treasure] = g.haul.items.map((id) => DB.catalog.find((item) => item.id === id));
    assert(g.heroes.some((h) => h.id === weapon.owner));
    assert.equal(treasure.owner, null);
    for (const id of g.haul.items) assert.equal(data.lodge.bag[id], 1);
    const saved = copy({ data, g });
    const resumed = DB.restore(copy(g));
    DB.lodge(data, resumed);
    DB.reward(resumed, data);
    DB.lodge(data, resumed);
    assert.deepEqual(copy({ data, g: resumed }), saved);
    DB.claim(resumed, -1);
    assert(!resumed.haul);
    assert.deepEqual(copy(data), saved.data);
  }
});
check('Loading a legacy reward grants missing drops once without rerolling gold or cards', () => {
  const { g } = fresh();
  DB.enter(g, 0);
  DB.reward(g);
  delete g.haul;
  const oldLoot = copy(g.loot);
  const oldGold = g.gold;
  const data = {};
  DB.lodge(data, g);
  assert.equal(g.gold, oldGold);
  assert.deepEqual(g.loot, oldLoot);
  assert.equal(g.haul.items.length, 2);
  assert.equal(data.lodge.heroes[0].xp, 12);
  const resumed = DB.restore(copy(g));
  DB.lodge(data, resumed);
  assert.equal(data.lodge.heroes[0].xp, 12);
  assert.equal(data.lodge.gold, 0);
});
check('The first battle funds a stat and technique, the second an extra action', () => {
  const { data, g, h, p } = fresh();
  DB.enter(g, 1);
  win(g, data);
  unchanged(data, g, () => DB.spend(data, g, 0, 'nodes', 2));
  fees(data, g, 0, 'stats', 2);
  assert.equal(h.power, 1);
  assert.equal(h.level, 2);
  fees(data, g, 0, 'nodes', 0);
  assert.equal(p.ap, 1);
  assert.equal(p.xp, 2);
  unchanged(data, g, () => DB.spend(data, g, 0, 'stats', 2));
  DB.claim(g, -1);
  DB.enter(g, 1);
  win(g, data);
  fees(data, g, 0, 'nodes', 2);
  assert.deepEqual(DB.actions(h), [0, 1, 2, 3, 4, 6]);
  DB.claim(g, 0);
  const next = DB.start(party, data);
  assert.deepEqual(DB.actions(next.heroes[0]), [0, 1, 2, 3, 4, 6]);
  assert.equal(next.heroes[0].power, 1);
  assert.equal(next.heroes[0].perks.length, 0);
});
check('Ranks stack once, persist across reload, and never revive a fallen character', () => {
  for (let id = 0; id < DB.classes.length; id++) {
    const { data, g, h, p } = fresh(id);
    p.xp = 10000;
    h.hp -= 7;
    h.mp -= 4;
    for (let idx = 0; idx < 4; idx++) {
      for (let rank = 0; rank < DB.stats[idx].max; rank++) {
        fees(data, g, id, 'stats', idx);
        assert.deepEqual([h.maxhp, h.maxmp, h.power, h.armor], DB.values(p));
        assert.equal(h.hp, h.maxhp - 7);
        assert.equal(h.mp, h.maxmp - 4);
      }
      unchanged(data, g, () => DB.spend(data, g, id, 'stats', idx));
    }
    const saved = copy(g);
    const next = DB.restore(copy(g));
    for (let i = 0; i < 6; i++) DB.lodge(data, next);
    assert.deepEqual(next, saved);
    const later = DB.start([id, ...party.filter((n) => n !== id)].slice(0, 4), data).heroes[0];
    assert.deepEqual([later.hp, later.mp, later.power, later.armor], DB.values(p));
    assert.equal(later.level, 18);
  }
  const { data, g, h, p } = fresh();
  h.hp = 0;
  p.xp = 10;
  fees(data, g, 0, 'stats', 0);
  assert.equal(h.hp, 0);
});
check('Legacy character migration preserves altar, passive equipment, and current wounds', () => {
  const { data, g, h, p } = fresh();
  for (const key of ['level', 'stats', 'nodes', 'weapon']) delete h[key];
  delete g.altar;
  h.hp -= 12;
  h.power = 7;
  h.perks = [{ name: 'Flamebrand', key: 'power', n: 5 }];
  const old = copy(h);
  p.stats = [1, 0, 1, 0];
  p.weapon = 'w0b';
  data.lodge.bag.w0b = 1;
  DB.lodge(data, g);
  DB.lodge(data, g);
  assert(g.altar);
  assert.equal(h.hp, old.hp + 5);
  assert.equal(h.power, old.power + 5);
  assert.deepEqual(h.perks, old.perks);
});
check('All 36 techniques and 12 unlocks work, including choosing the right branch first', () => {
  for (let id = 0; id < DB.classes.length; id++) {
    const { data, g, h, p } = fresh(id);
    boss(g);
    p.ap = 1000;
    const initial = copy(g);
    assert.equal(DB.act(g, 5), undefined);
    assert.deepEqual(copy(g), initial);
    assert.deepEqual(DB.actions(h), [0, 1, 2, 3, 6]);
    for (const branch of [1, 0]) {
      const unlock = branch + 2,
        mastery = branch + 4;
      unchanged(data, g, () => DB.spend(data, g, id, 'nodes', unlock));
      unchanged(data, g, () => DB.spend(data, g, id, 'nodes', mastery));
      const root = DB.skill(g, branch + 1);
      fees(data, g, id, 'nodes', branch);
      const improved = DB.skill(g, branch + 1);
      if (root.damage) assert(improved.damage > root.damage);
      else assert(improved[root.effect] > root[root.effect]);
      fees(data, g, id, 'nodes', unlock);
      assert.deepEqual(DB.actions(h), branch ? [0, 1, 2, 3, 5, 6] : [0, 1, 2, 3, 4, 5, 6]);
      const move = DB.skill(g, mastery);
      assert(DB.trees[id][unlock].desc.includes(move.cost + ' MP'));
      const probe = DB.restore(copy(g));
      probe.heroes[0].mp = 0;
      assert(!DB.act(probe, mastery));
      const state = DB.restore(copy(g));
      const actor = state.heroes[0];
      actor.hp -= 15;
      const fx = DB.act(state, mastery);
      assert.equal(fx.name, move.name);
      assert.equal(actor.mp, h.mp - move.cost);
      assert.equal(state.enemy.hp, g.enemy.hp - move.damage);
      switch (move.effect) {
        case 'drain':
          assert.equal(actor.hp, h.hp - 6);
          break;
        case 'ward':
          assert(state.heroes.every((a) => a.buffs.ward === move.ward));
          break;
        case 'taunt':
          assert(actor.buffs.taunt);
          break;
        case 'poison':
          assert.equal(state.enemy.buffs.poison, 9);
          break;
        case 'weaken':
        case 'expose':
        case 'burn':
          assert(state.enemy.buffs[move.effect]);
          break;
        default:
          assert.fail(move.effect);
      }
      fees(data, g, id, 'nodes', mastery);
      const plus = DB.skill(g, mastery);
      assert(plus.damage > move.damage || plus.ward > move.ward);
      for (const idx of [branch, mastery]) fees(data, g, id, 'nodes', idx);
      for (const idx of [branch, unlock, mastery])
        unchanged(data, g, () => DB.spend(data, g, id, 'nodes', idx));
    }
  }
});
check('A trained party completes consecutive runs, reloads and retains learned actions', () => {
  let data = {};
  let learnedHits = 0;
  for (let run = 0; run < 4; run++) {
    let g = DB.start([0, 1, 3, 4], data);
    for (const lane of [1, 2, 2, 1, 0, 0]) {
      DB.enter(g, lane);
      if (g.screen === 'event') DB.resolveEvent(g, false);
      if (g.screen !== 'combat') {
        g.screen = 'map';
        continue;
      }
      let turns = 0;
      while (true) {
        assert(++turns < 150);
        // Resume immediately before each turn, including enemy turns.
        data = copy(data);
        g = DB.restore(copy(g));
        DB.lodge(data, g);
        const actor = DB.current(g);
        let fx;
        if (actor) {
          for (const [i, h] of g.heroes.entries()) {
            if (h.hp === 0) DB.use(g, 'wings', i);
            if (h.hp > 0 && h.hp < 20) DB.use(g, 'potion', i);
          }
          const legal = DB.actions(actor).filter((n) => DB.skill(g, n).cost <= actor.mp);
          const best = legal.sort((a, b) => DB.skill(g, b).damage - DB.skill(g, a).damage)[0];
          if (best === 4 || best === 5) learnedHits++;
          fx = DB.act(g, best);
        } else fx = DB.enemyAct(g);
        assert.notEqual(fx.result, 'lost');
        if (fx.result === 'won') break;
      }
      DB.reward(g, data);
      const [weapon, treasure] = g.haul.items;
      DB.claim(g, -1);
      assert.equal(DB.trade(data, g, treasure, 'sell'), '');
      if (!g.heroes.some((h) => h.weapon === weapon))
        assert.equal(DB.trade(data, g, weapon, 'equip'), '');
      for (const h of g.heroes) {
        const p = data.lodge.heroes[h.id];
        for (const idx of [0, 2, 1, 3, 4, 5]) {
          if (!p.nodes[idx] && p.ap >= DB.trees[h.id][idx].cost) fees(data, g, h.id, 'nodes', idx);
        }
        const stat = p.level % 4;
        if (p.xp >= DB.statCost(p, stat)) fees(data, g, h.id, 'stats', stat);
      }
    }
    assert.equal(g.screen, 'victory');
    assert.equal(g.kills, 3);
    assert(g.gold > 0);
  }
  assert(learnedHits > 0);
  assert.equal(data.lodge.gold, 15);
  assert(
    data.lodge.heroes
      .filter((p) => [0, 1, 3, 4].includes(p.id))
      .every((p) => DB.actions(p).length === 7),
  );
});
console.log(count + ' Lodge regression checks passed');
