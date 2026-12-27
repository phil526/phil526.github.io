// Run "node test-rules/realms.js" to exercise the campaign without a browser.
'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const DB = Function(fs.readFileSync(__dirname + '/../model.js', 'utf8') + '; return DB;')();
let seed = 123123;
Math.random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const clone = (o) => JSON.parse(JSON.stringify(o));
const parties = [];
const ids = [0, 1, 2, 3, 4, 5];
for (const a of ids)
  for (const b of ids) if (a < b) parties.push(ids.filter((id) => id !== a && id !== b));
const foes = [
  ['slime', 'bat', 'knight', 'wisp', 'mimic'],
  ['cap', 'hornet', 'boar'],
  ['wolf', 'owl', 'guard'],
  ['shade', 'eye', 'hound'],
  ['crab', 'monk', 'jelly'],
  ['hawk', 'brute', 'spark'],
  ['lantern', 'samurai', 'fox'],
  ['voidknight', 'maw', 'wraith'],
];
const bosses = ['drake', 'regent', 'titan', 'seraph', 'mizuchi', 'raikou', 'kuzunoha', 'sovereign'];
const all = DB.zones.map((_, index) => index);
let passed = 0;
function check(name, f) {
  f();
  passed++;
  console.log('OK', name);
}
function boss(zone) {
  const g = DB.start([0, 1, 2, 3], { zone });
  g.path = [1, 1, 1, 1, 1];
  DB.enter(g, 0);
  return g;
}
check('Eight distinct maps, same accessible five-room structure, escalating encounters', () => {
  assert.equal(DB.zones.length, 8);
  assert.equal(new Set(DB.zones.map((z) => JSON.stringify(z.rooms))).size, 8);
  for (const zone of all) {
    const z = DB.zones[zone];
    assert.deepEqual(z.foes, foes[zone]);
    assert.equal(z.boss, bosses[zone]);
    assert.equal(z.rooms.length, 6);
    assert.equal(z.rooms[0][1], 'battle');
    assert.deepEqual(z.rooms[5], ['boss']);
    if (zone) {
      for (const key of ['hp', 'atk', 'armor', 'gold', 'xp', 'ap'])
        assert(z[key] > DB.zones[zone - 1][key]);
      const before = boss(zone - 1).enemy,
        after = boss(zone).enemy;
      assert(after.hp > before.hp && after.atk > before.atk);
    }
    const g = DB.start(parties[0], { zone });
    assert.equal(g.zone, zone);
    assert.deepEqual(
      g.grid.map((row) => row.map((node) => node.type)),
      z.rooms,
    );
    let paths = 0;
    function walk() {
      if (g.path.length === 6) {
        paths++;
        return;
      }
      for (const node of g.grid[g.path.length]) {
        if (!DB.available(g, node)) continue;
        g.path.push(node.j);
        walk();
        g.path.pop();
      }
    }
    walk();
    assert.equal(paths, 99);
    for (const node of g.grid.flat()) {
      assert(node.foes.every((id) => id === z.boss || z.foes.includes(id)));
      assert.equal(node.foes.length, new Set(node.foes).size);
      if (!node.foes.length) continue;
      const run = DB.restore(clone(g));
      run.path = Array(node.i).fill(1);
      DB.enter(run, node.j);
      assert.deepEqual(
        run.enemies.map((e) => e.id),
        node.foes,
      );
      assert.equal(run.zone, zone);
      for (const enemy of run.enemies) {
        assert(enemy.hp > 0 && enemy.atk > 0 && enemy.armor === z.armor);
        assert(DB.weak(enemy).length === 2 && !DB.weak(enemy).includes(DB.resist(enemy)));
        assert(
          [...DB.weak(enemy), DB.resist(enemy)].every((kind) =>
            DB.classes.some((c) => c.skills.some((s) => s[1] === kind)),
          ),
        );
      }
    }
    if (zone) assert.deepEqual(g.grid[0][1].foes, z.foes.slice(0, 2));
  }
});
check('Regional event battles cannot introduce out-of-zone enemies', () => {
  for (const zone of all) {
    for (const evt of ['chest', 'pilgrim']) {
      const g = DB.start(parties[2], { zone });
      g.path = [1, 1];
      g.events = [DB.stories.findIndex((story) => story[3] === evt)];
      const rng = Math.random;
      try {
        Math.random = () => 0.95;
        DB.resolveEvent(g, true);
      } finally {
        Math.random = rng;
      }
      assert.equal(g.screen, 'combat');
      assert(g.enemies.every((e) => DB.zones[zone].foes.includes(e.id)));
    }
  }
});
check('Changing zones before the first encounter preserves party and purse', () => {
  const data = {};
  const run = DB.start(parties[3], data);
  const original = clone(run);
  const bank = clone(data);
  for (const zone of all) {
    run.zone = zone;
    run.grid = DB.buildGrid(zone);
    assert.deepEqual(
      run.grid.map((row) => row.map((n) => n.type)),
      DB.zones[zone].rooms,
    );
    assert.deepEqual({ ...run, zone: 0, grid: original.grid }, original);
    assert.deepEqual(data, bank);
    const probe = DB.restore(clone(run));
    DB.enter(probe, 1);
    assert(probe.enemies.every((enemy) => DB.zones[zone].foes.includes(enemy.id)));
  }
});
check('Older runs default to Ember Keep and new runs resume in the saved region', () => {
  const g = boss(0);
  delete g.zone;
  delete g.enemies[0].armor;
  const old = DB.restore(clone(g));
  assert.equal(old.zone, 0);
  assert(DB.skill(old, 1).damage > 0);
  assert.equal(DB.start(parties[2], { zone: 123 }).zone, 0);
  for (const zone of all) {
    const data = { zone };
    const run = DB.start(parties[1], data);
    DB.enter(run, 1);
    DB.target(run, 5);
    DB.act(run, 1);
    data.zone = (zone + 1) % 4;
    const loaded = DB.restore(clone(run));
    DB.lodge(data, loaded);
    assert.equal(loaded.zone, zone);
    assert.deepEqual(loaded, run);
    assert.equal(loaded.enemy, loaded.enemies[1]);
  }
});
check('Boss phases shift vulnerabilities and enable distinct mechanics at half health', () => {
  for (const zone of all) {
    const g = boss(zone),
      e = g.enemy,
      z = DB.zones[zone];
    const initial = DB.weak(e);
    assert.equal(DB.intent(g).name, DB.foes[e.id][3]);
    e.hp = Math.floor(e.maxhp * 0.5) + 1;
    const before = DB.intent(g).damage;
    DB.act(g, 0);
    assert(e.enraged);
    assert.notDeepEqual(DB.weak(e), initial);
    assert.deepEqual(DB.weak(e), z.weak);
    assert.equal(DB.resist(e), z.resist);
    const after = e.hp;
    if (zone === 0) assert(DB.intent(g).damage > before);
    if (zone === 2) {
      assert.equal(e.armor, z.armor + 3);
      const preview = DB.skill(g, 0).damage;
      DB.act(g, 0);
      assert.equal(after - e.hp, preview);
    }
    g.order = [4, 0, 1, 2, 3];
    g.round = 2;
    const next = DB.intent(g);
    assert.equal(next.aoe, zone === 3 || !!z.rage?.area);
    const fx = DB.enemyAct(g);
    assert.equal(fx.name, next.name);
    if (zone === 1) {
      assert.equal(e.hp, after + 8);
      assert(fx.hits.some(([slot, text]) => slot === 4 && text === '+8'));
    }
    if (zone === 3 || z.rage?.area) assert.equal(fx.hits.filter(([slot]) => slot < 4).length, 4);
    if (z.rage?.regrow) assert(fx.hits.some(([slot, text]) => slot === 4 && text === '+' + z.rage.regrow));
    const resumed = DB.restore(clone(g));
    assert.equal(resumed.enemy.enraged, true);
    assert.deepEqual(DB.weak(resumed.enemy), DB.weak(e));
  }
});
check('Tradeable items with distinct regional weapon tiers and boss treasures', () => {
  const owners = DB.classes.length;
  assert.equal(DB.catalog.length, 34 + 7 * (2 * owners + 3));
  assert.equal(DB.catalog.filter((item) => item.zone === 0).length, 3 * owners + 4);
  assert.equal(new Set(DB.catalog.map((i) => i.id)).size, DB.catalog.length);
  for (const zone of all.slice(1)) {
    assert.equal(DB.catalog.filter((item) => item.zone===zone && item.base).length, owners);
    const items = DB.catalog.filter((item) => item.zone === zone && !item.base);
    assert.equal(items.length, owners + 3);
    for (const [key, item] of items.entries()) {
      const data = { zone },
        home = DB.lodge(data);
      home.gold = item.price;
      assert.equal(item.id, 'z' + zone + (key < owners ? 'w' + key : 't' + (key - owners)));
      assert.equal(DB.trade(data, null, item.id, 'buy'), '');
      if (key < owners) {
        assert.equal(item.power, zone + 4);
        assert.equal(item.owner, key);
        assert.equal(DB.trade(data, null, item.id, 'equip'), '');
        assert(DB.trade(data, null, item.id, 'sell'));
        assert.equal(DB.values(home.heroes[key])[2], zone + 4);
        assert.equal(DB.trade(data, null, item.id, 'unequip'), '');
      }
      assert.equal(DB.trade(data, null, item.id, 'sell'), '');
      assert.equal(home.gold, item.sell);
    }
  }
});
check(
  'Every reward uses local weapons, treasure and scaled currency, including after reloading',
  () => {
    for (const zone of all) {
      const z = DB.zones[zone];
      for (const type of ['battle', 'treasure', 'hard', 'boss']) {
        const data = { zone },
          g = DB.start(parties[4], data);
        const node = g.grid.flat().find((n) => n.type === type);
        g.path = Array(node.i).fill(1);
        DB.enter(g, node.j);
        g.enemies.forEach((e) => (e.hp = 0));
        const purse = g.gold;
        DB.reward(g, data);
        const bonus = type === 'boss' ? 2 : type === 'hard' ? 1 : 0;
        assert.equal(g.gold - purse, z.gold + (bonus ? 14 + 2 * zone : 0));
        assert.equal(g.haul.xp, z.xp + bonus * 6);
        assert.equal(g.haul.ap, z.ap + bonus);
        const drops = g.haul.items.map((id) => DB.catalog.find((i) => i.id === id));
        assert(drops.every((item) => item.zone === zone));
        assert(g.heroes.some((h) => h.id === drops[0].owner));
        assert.equal(drops[1].owner, null);
        if (zone && type === 'boss') assert.equal(drops[1].id, 'z' + zone + 't2');
        const saved = clone(data),
          run = DB.restore(clone(g));
        DB.lodge(data, run);
        assert.deepEqual(data, saved);
        DB.claim(run, 0);
        assert.equal(run.screen, type === 'boss' ? 'victory' : 'map');
      }
    }
  },
);
function chooseAction(g) {
  const actor = DB.current(g);
  const live = g.heroes.filter((h) => h.hp > 0);
  let best = -Infinity,
    slot,
    move;
  for (let i = 0; i < g.enemies.length; i++) {
    if (!DB.target(g, i + 4)) continue;
    const enemy = g.enemy;
    const dot = (enemy.buffs.poison || 0) + (enemy.buffs.burn || 0);
    const intent = DB.intent(g);
    for (const n of DB.actions(actor)) {
      const s = DB.skill(g, n);
      if (s.cost > actor.mp) continue;
      const kill = s.damage + dot >= enemy.hp;
      let score = s.damage;
      if (s.effect === 'heal')
        score += live.reduce((v, h) => v + Math.min(h.maxhp - h.hp, s.heal), 0);
      if (s.effect === 'ward' && intent.aoe)
        score += live.filter((h) => !h.buffs.ward).length * s.ward * 0.65;
      if (s.effect === 'drain')
        score += Math.min(9 + actor.healing, Math.max(...live.map((h) => h.maxhp - h.hp)));
      if (s.effect === 'burn' && !enemy.buffs.burn) score += 7;
      if (s.effect === 'poison') score += Math.min(2.5, enemy.hp / 60) * s.poison;
      if (s.effect === 'weaken' && !enemy.buffs.weaken)
        score += intent.damage * (intent.aoe ? 0.75 : 0.33);
      if (s.effect === 'expose' && !enemy.buffs.expose) score += 6;
      if (s.effect === 'taunt' && !intent.aoe) score += intent.damage * 0.35;
      if (kill) score = 100 + intent.damage * (intent.aoe ? 2 : 1) - s.cost;
      if (dot >= enemy.hp) score = -100;
      if (score > best) {
        best = score;
        slot = 4 + i;
        move = n;
      }
    }
  }
  DB.target(g, slot);
  return move;
}
function runZone(data, party, progress = false) {
  const g = DB.start(party, data);
  let abilities = 0;
  for (let room = 0; room < 6; room++) {
    // Use inn recovery when badly wounded or approaching the boss, paying the same 20 gold as the UI.
    if (
      g.gold >= 20 &&
      g.heroes.some((h) => (room === 5 ? h.hp < h.maxhp || h.mp < h.maxmp : h.hp < h.maxhp * 0.45))
    ) {
      g.gold -= 20;
      for (const h of g.heroes) {
        h.hp = h.maxhp;
        h.mp = h.maxmp;
      }
    }
    const options = g.grid[room].filter((node) => DB.available(g, node));
    const path = progress
      ? options.find((node) => node.type === 'battle') ||
        options.find((node) => node.type === 'treasure') ||
        options.find((node) => node.type === 'fountain') ||
        options[0]
      : pick(options);
    DB.enter(g, path.j);
    if (g.screen === 'event') DB.resolveEvent(g, false);
    if (g.screen !== 'combat') {
      g.screen = 'map';
      continue;
    }
    for (let n = 0; n < 300; n++) {
      assert(n < 299, 'Combat failed to terminate');
      const actor = DB.current(g);
      let fx;
      if (actor) {
        for (const [i, h] of g.heroes.entries()) {
          if (!h.hp) DB.use(g, 'wings', i);
          if (h.hp < Math.min(24, h.maxhp * 0.5)) DB.use(g, 'potion', i);
          if (h.mp < 4) DB.use(g, 'ether', i);
        }
        const skill = chooseAction(g);
        if (skill > 3) abilities++;
        fx = DB.act(g, skill);
      } else fx = DB.enemyAct(g);
      assert(fx);
      if (fx.result === 'lost') return { win: false, rooms: room, abilities, g };
      if (fx.result === 'won') break;
    }
    DB.reward(g, data);
    const [weapon, treasure] = g.haul.items;
    DB.claim(
      g,
      g.heroes.findIndex((h) => h.id === 3),
    );
    if (progress) {
      DB.trade(data, g, treasure, 'sell');
      const gear = DB.catalog.find((item) => item.id === weapon);
      const old = DB.catalog.find((item) => item.id === data.lodge.heroes[gear.owner].weapon);
      if (!old || gear.power > old.power) DB.trade(data, g, weapon, 'equip');
      else DB.trade(data, g, weapon, 'sell');
      for (const hero of g.heroes) {
        const p = data.lodge.heroes[hero.id];
        for (const idx of [2, 0, 3, 1]) {
          if (p.stats[idx] < DB.stats[idx].max && p.xp >= DB.statCost(p, idx))
            DB.spend(data, g, hero.id, 'stats', idx);
        }
        for (const idx of [0, 1, 2, 3, 4, 5]) {
          if (p.nodes[idx] === 0 && p.ap >= DB.trees[hero.id][idx].cost)
            DB.spend(data, g, hero.id, 'nodes', idx);
        }
      }
    }
  }
  assert.equal(g.screen, 'victory');
  return { win: true, rooms: 6, abilities, g };
}
function priorTraining(zone, level) {
  const data = { zone };
  if (!level) return data;
  const home = DB.lodge(data);
  for (const h of home.heroes) {
    h.stats = [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [2, 2, 2, 2],
      [4, 3, 3, 3],
    ][level].slice();
    h.nodes = [
      [0, 0, 0, 0, 0, 0],
      [1, 1, 1, 1, 0, 0],
      [2, 2, 1, 1, 1, 1],
      [2, 2, 1, 1, 2, 2],
    ][level].slice();
    h.weapon = level === 1 ? 'w' + h.id + 'b' : 'z' + (level - 1) + 'w' + h.id;
    home.bag[h.weapon] = 1;
  }
  return data;
}
function compare(samples = 10) {
  return all.map((zone) => {
    const rates = [];
    for (let level = 0; level < 4; level++) {
      let wins = 0;
      seed = 3179;
      for (let i = 0; i < samples; i++)
        for (const party of parties) wins += Number(runZone(priorTraining(zone, level), party).win);
      rates.push(Math.round((100 * wins) / (samples * parties.length)));
    }
    return rates;
  });
}
function campaign() {
  let data = {};
  const wins = [];
  let abilities = 0;
  for (const zone of all) {
    data.zone = zone;
    const result = runZone(data, [0, 1, 2, 3], true);
    if (result.win) data.wins = (data.wins || 0) + 1;
    abilities += result.abilities;
    wins.push(result.win);
    data = clone(data);
  }
  return { wins, abilities, data };
}
if (require.main === module) {
  check('Fresh and trained parties tested across every region and class combination', () => {
    const table = compare(12);
    console.table(
      table.map(([fresh, early, mid, late], id) => ({
        zone: DB.zones[id].name,
        fresh,
        early,
        mid,
        late,
      })),
    );
    assert(table[3][3] > table[3][0]);
  });
  check('A four-zone campaign carries real training and equipment forward', () => {
    seed = 7711;
    const result = campaign();
    console.log(result.wins, result.abilities);
    assert(result.wins.every(Boolean));
    assert(result.abilities > 0);
  });
  console.log(passed + ' realm regression checks passed');
}
module.exports = { compare, campaign, runZone, priorTraining };
