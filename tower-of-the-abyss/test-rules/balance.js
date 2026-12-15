const fs = require('fs'),
  assert = require('assert').strict;
const source = fs.readFileSync(__dirname + '/../model.js', 'utf8');
let db;
function rules(s = source) {
  db = Function(s + '; return DB;')();
}
rules();
let seed = 12112024;
Math.random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => {
  arr.slice(1).forEach((_, i) => {
    let j = Math.floor(Math.random() * (i + 2));
    [arr[i + 1], arr[j]] = [arr[j], arr[i + 1]];
  });
  return arr;
};
const score = (arr) =>
  arr.reduce(([i, v], val, j) => (val > v ? [j, val] : [i, v]), [-1, -Infinity])[0];
const sum = (arr) => arr.reduce((a, b) => a + b, 0);
function step(g, ai = 'novice') {
  if (ai === 'smart' && g.enemies.length > 1) {
    const preference = g.enemies.map((foe, i) => {
      if (!db.target(g, i + 4)) return -Infinity;
      const skills = [0, 1, 2].map((index) => db.skill(g, index));
      const best = Math.max(
        ...skills.filter((s) => s.cost <= db.current(g).mp).map((s) => s.damage),
      );
      const dot = (foe.buffs.burn || 0) + (foe.buffs.poison || 0);
      const move = db.intent(g);
      if (dot >= foe.hp) return -100;
      if (best + dot >= foe.hp) return 100 + move.damage * (move.aoe ? 2 : 1);
      return best + (move.aoe ? 4 : 0) - 0.35 * (foe.hp - dot);
    });
    db.target(g, score(preference) + 4);
  }
  const h = db.current(g),
    spells = [0, 1, 2].map((i) => db.skill(g, i)),
    usable = spells.map((s) => h.mp >= s.cost);
  if (ai === 'spam') return 0;
  if (ai === 'novice') {
    return pick([0, 1, 2].filter((i) => usable[i]));
  }
  if (ai === 'second') return usable[1] ? 1 : 0;
  if (ai === 'basic') return score(spells.map((s, i) => (usable[i] ? s.damage : -Infinity)));
  const move = db.intent(g);
  const alive = g.heroes.filter((h) => h.hp);
  const aoe = move.aoe;
  const hp = alive.map((h) => h.maxhp - h.hp);
  const b = g.enemy.buffs;
  const turnsUntil = [...g.order, ...g.next].indexOf(g.target);
  const power = spells.map((s, i) => {
    if (!usable[i]) return -Infinity;
    const dmg = s.damage;
    if (dmg >= g.enemy.hp) return 500 - i;
    if (dmg + (b.poison || 0) + (b.burn || 0) >= g.enemy.hp) return 200 - i;
    if (i === 0) return dmg;
    switch (s.effect) {
      case 'expose':
        return dmg + Math.max(0, (turnsUntil - 1) * 4);
      case 'burn':
        return dmg + (b.burn ? 3 : 8);
      case 'poison':
        return dmg + Math.min(3, g.enemy.hp / 70) * 7;
      case 'drain':
        return dmg + Math.min(9 + h.healing, Math.max(...hp));
      case 'heal':
        return (
          sum(hp.map((v) => Math.min(v, 11 + h.healing))) *
          (g.enemy.hp < 30 && g.path.length === 6 ? 0.25 : 1)
        );
      case 'taunt':
        return dmg + (!aoe ? move.damage * 0.4 : move.damage * 0.2);
      case 'ward':
        return Math.min(28, aoe && g.enemy.hp > 45 ? alive.length * 9 : 8);
      case 'weaken':
        return dmg + (b.weaken ? 0 : 0.35 * move.damage * (aoe ? alive.length * 0.65 : 1));
      case 'rally':
        return 8;
    }
    return dmg;
  });
  return score(power);
}
function items(g, ai) {
  let smart = ai === 'smart';
  if (!(smart || ai === 'novice+' || ai === 'basic+')) return;
  for (const key of ['wings', 'potion', 'ether']) {
    for (let i = 0; i < 4; i++) {
      const h = g.heroes[i];
      if (!db.canUse(g, key, h)) continue;
      if (
        key === 'wings' ||
        (key === 'potion' &&
          h.hp < (smart ? Math.min(h.maxhp - 9, g.enemy.atk) : h.maxhp * 0.35)) ||
        (key === 'ether' && h.mp < 4)
      )
        db.use(g, key, i);
    }
  }
}
function shop(g, ai) {
  if (ai === 'smart') {
    for (let i = 0; i < 7; i++) {
      let key = g.items.potion < 2 ? 'potion' : g.items.ether < 1 ? 'ether' : 'potion';
      if (g.gold >= db.stock[key][2]) {
        g.items[key]++;
        g.gold -= db.stock[key][2];
      }
    }
  } else if (ai === 'novice+' || ai === 'basic+') {
    if (g.gold >= 15) {
      g.items.potion++;
      g.gold -= 15;
    }
  }
}
function perk(g, ai) {
  const ratio = sum(g.heroes.map((h) => h.hp / h.maxhp)) / 4;
  if (ai === 'smart') {
    if (ratio < 0.62 || (g.heroes.filter((h) => h.mp < 4).length >= 3 && g.path.length >= 3))
      return -1;
    return score(
      g.loot.map(
        (p) =>
          ({
            power: 8,
            armor: 2,
            fortify: 9,
            healing: 6,
            vitality: 3,
            regen: 6,
            leech: 4,
            toxic: 9,
            fire: 5,
          })[p.key] ?? 5,
      ),
    );
  }
  if (ai === 'novice+' || ai === 'basic+') {
    if (ratio < 0.6) return -1;
  }
  return pick([0, 1, 2, 3]);
}
function play({ party, route, ai, log = false, meta = {} }) {
  const g = db.start(party, meta);
  const actions = [],
    counts = [],
    hps = [],
    mps = [];
  for (let i = 0; i < 6; i++) {
    const nodes = g.grid[i].filter((n) => db.available(g, n));
    const j = route ? route[i] : pick(nodes).j;
    db.enter(g, j);
    assert.equal(g.path.length, i + 1);
    if (g.screen === 'event')
      db.resolveEvent(
        g,
        ai === 'smart'
          ? ['chest', 'altar'].includes(db.stories[g.events.at(-1)][3])
          : Math.random() < 0.65,
      );
    counts.push(0);
    hps.push(sum(g.heroes.map((h) => h.hp)));
    mps.push(sum(g.heroes.map((h) => h.mp)));
    if (g.screen === 'combat') {
      let fx;
      let n = 0;
      do {
        assert(g.enemy.hp > 0);
        assert.equal(g.enemy, g.enemies[g.target - 4]);
        assert(g.order.length);
        const live = [...g.heroes, ...g.enemies]
          .map((actor, slot) => (actor.hp > 0 ? slot : -1))
          .filter((slot) => slot >= 0);
        assert.equal(new Set(g.order).size, g.order.length);
        assert(g.order.every((slot) => live.includes(slot)));
        assert.deepEqual([...g.next].sort(), live);
        if (++n > 300) throw Error('infinite');
        if (g.order[0] >= 4) {
          const source = g.order[0];
          fx = db.enemyAct(g);
          assert.equal(fx.source, source);
          counts[i]++;
        } else {
          assert(db.current(g).hp > 0);
          items(g, ai);
          let index = step(g, ai.replace('+', ''));
          assert(db.current(g).mp >= db.skill(g, index).cost);
          fx = db.act(g, index);
          actions.push(fx.name);
        }
        if (fx.result === 'won') assert(g.enemies.every((e) => e.hp === 0));
        if (fx.result === 'lost') assert(g.heroes.every((h) => h.hp === 0));
        if (log)
          console.log(
            i,
            g.enemy.id,
            g.round,
            g.order,
            fx.name,
            fx.hits,
            g.enemy.hp,
            g.heroes.map((h) => h.hp + '/' + h.mp),
          );
      } while (fx.result === 'next');
      if (fx.result === 'lost')
        return {
          win: 0,
          death: i,
          path: g.path,
          actions,
          counts,
          hps,
          mps,
          bhp: i === 5 ? g.enemy.hp : 0,
        };
      db.reward(g);
      assert.equal(g.loot.length, 4);
      db.claim(g, perk(g, ai));
    }
    if (g.screen === 'shop') shop(g, ai);
    if (g.screen !== 'victory') g.screen = 'map';
  }
  assert.equal(g.screen, 'victory');
  return { win: 1, death: -1, path: g.path, actions, counts, hps, mps, bhp: 0 };
}
function stats({ ai, route, party, n = 1000, meta }) {
  seed = 21111;
  let wins = 0,
    atBoss = 0,
    deaths = [0, 0, 0, 0, 0, 0],
    actions = 0,
    arr = [0, 0, 0, 0, 0, 0],
    mbhp = 0,
    bosshero = 0,
    bossmp = 0;
  for (let i = 0; i < n; i++) {
    const squad = party || shuffle([0, 1, 2, 3, 4]).slice(0, 4);
    const r = play({ party: squad, route, ai, meta });
    if (r.win) wins++;
    else deaths[r.death]++;
    actions += r.actions.length;
    if (r.path.length === 6) {
      atBoss++;
      mbhp += r.bhp;
      bosshero += r.hps.at(-1);
      bossmp += r.mps.at(-1);
    }
    r.counts.forEach((k, i) => (arr[i] += k));
  }
  let pct = (v) => ((100 * v) / n).toFixed(1);
  return {
    ai,
    party: party?.join('') || 'random',
    route: route?.join('') || 'random',
    win: pct(wins),
    boss: pct(atBoss),
    deaths: deaths.map(pct).join(' '),
    acts: (actions / n).toFixed(1),
    enemy: arr.map((v) => (v / n).toFixed(2)).join(' '),
    bhp: (mbhp / atBoss).toFixed(1),
    hhp: (bosshero / atBoss).toFixed(1),
    hmp: (bossmp / atBoss).toFixed(1),
  };
}
const ais = ['spam', 'novice', 'novice+', 'second', 'basic', 'basic+', 'smart'];
const routes = [
  [2, 1, 1, 0, 1, 0],
  [0, 1, 1, 1, 0, 0],
  [1, 2, 2, 1, 0, 0],
  [0, 0, 0, 1, 1, 0],
  [1, 1, 1, 2, 2, 0],
];
const parties = [0, 1, 2, 3, 4].map((i) => [0, 1, 2, 3, 4].filter((j) => j !== i));
const batch = (n = 1500, aisList = ais) => console.table(aisList.map((ai) => stats({ ai, n })));
if (require.main === module) {
  batch();
  console.table(
    ['novice+', 'basic+', 'smart'].flatMap((ai) =>
      routes.map((route) => stats({ ai, route, n: 300 })),
    ),
  );
  console.table(
    ['novice+', 'basic+', 'smart'].flatMap((ai) =>
      parties.map((party) => stats({ ai, party, n: 300 })),
    ),
  );
}
module.exports = { source, rules, stats, batch, parties, ais, routes, play };
