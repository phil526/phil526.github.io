// Run "node test-rules/traders.js" from the unpacked project.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const source = ['traders', 'model']
  .map((name) => fs.readFileSync(__dirname + '/../' + name + '.js', 'utf8'))
  .join('\n');
// A local random source exercises repeat draws without changing the global PRNG.
const math = Object.create(Math);
const { DB, Traders } = Function('Math', source + '\nreturn { DB, Traders };')(math);
const copy = (g) => JSON.parse(JSON.stringify(g));
const ids = (stock) => stock.map((o) => o.id);
const catalog = Traders.catalog;
const party = [0, 1, 2, 4];
const checkedStock = (g, evil) => {
  const stock = Traders.stock(g, evil);
  assert.equal(stock.length, 8);
  assert.equal(new Set(ids(stock)).size, 8);
  stock.forEach((item, i) => {
    assert.equal(item.slot, i % 4);
    assert.equal(item.cursed, evil);
    assert.equal(
      catalog.find((o) => o.id === item.id),
      item,
    );
  });
  return stock;
};

assert.equal(catalog.length, 48);
assert.equal(new Set(ids(catalog)).size, 48);
for (const item of catalog) {
  assert(!DB.stock[item.id]);
  assert.equal(
    item.cursed,
    Object.values(item.stats).some((n) => n < 0),
  );
  assert(item.price >= (item.cursed ? 18 : 12) && item.price <= (item.cursed ? 26 : 20));
}
for (const evil of [false, true]) {
  const g = DB.start(party);
  g.gold = 500;
  const act = (key) => Traders.act(g, 'trader-' + key, evil);
  const alternate = copy(g);
  math.random = () => 0.98;
  const high = checkedStock(alternate, evil);
  math.random = () => 0;
  const original = checkedStock(g, evil);
  assert.notDeepEqual(
    ids(high).sort(),
    ids(original).sort(),
    'Offer sets must vary, not just order',
  );
  for (let slot = 0; slot < 4; slot++) {
    const pool = catalog.filter((item) => item.cursed === evil && item.slot === slot);
    assert.equal(pool.length, 6);
  }

  // Visit the pouch, inspect empty sockets and trade. No action rerolls stock.
  act('pouch');
  act('slot-2');
  act('pay-' + original[2].id);
  assert.equal(g.heroes[0].charms[2], original[2].id);
  act('stock');
  for (const id of ['potion', 'ether', 'wings']) {
    const count = g.items[id],
      gold = g.gold;
    act('offer-' + id);
    act('pay-' + id);
    assert.equal(g.items[id], count + 1);
    assert.equal(g.gold, gold - DB.stock[id][2]);
  }
  // Another hero and a reload must preserve the original shelf exactly.
  act('hero-2');
  math.random = () => 0.98;
  assert.deepEqual(checkedStock(g, evil), original);
  const resume = DB.restore(copy(g));
  DB.lodge({}, resume);
  assert.deepEqual(checkedStock(resume, evil), original);
  const other = checkedStock(resume, !evil);
  assert.deepEqual(checkedStock(resume, evil), original);

  // Even identical random draws must replace at least one offer in each slot.
  math.random = () => 0;
  let last = original;
  for (const [floor, path] of [
    [2, []],
    [2, [1, 2]],
    [3, []],
  ]) {
    resume.floor = floor;
    resume.path = path;
    const current = checkedStock(resume, evil);
    assert(current.slice(0, 4).every((item) => !last.includes(item)));
    const absent = last.find((o) => !current.includes(o));
    const before = copy(resume);
    Traders.act(resume, 'trader-offer-' + absent.id, evil);
    Traders.act(resume, 'trader-pay-' + absent.id, evil);
    assert.deepEqual(resume, before, 'Stale stock bought an unavailable item');
    last = current;
  }
  assert(other.every((o) => o.cursed !== evil));
  assert.equal(resume.heroes[0].charms[2], original[2].id);

  // Old saves have no shelf and a future catalog change might invalidate one.
  const legacy = copy(g);
  delete legacy.traderStock;
  checkedStock(legacy, evil);
  legacy.traderStock[evil ? 'bazaar' : 'cart'].ids[0] = 'retired';
  checkedStock(legacy, evil);
  assert.deepEqual(legacy.heroes, g.heroes);
}
delete math.random;
console.log(
  'OK 32 trinkets, guaranteed rotation per slot, saved inventory, staples and stale offers',
);

const boons = new Set();
const empty = (slot) => slot.item === null && slot.name === '' && slot.desc === '';
for (let id = 0; id < DB.classes.length; id++) {
  const others = [0, 1, 2, 3].filter((i) => i !== id).slice(0, 3);
  const data = { saboteur: true };
  const g = DB.start([id, ...others], data);
  const [hero, friend] = g.heroes;
  const slots = Traders.slotInfo(hero);
  assert.deepEqual(
    slots.map((s) => s.slot),
    ['Weapon', 'Armor', 'Spirit', 'Relic'],
  );
  assert(slots.every(empty));
  slots.forEach(({ boon }) => {
    assert(boon.length);
    boons.add(boon);
  });

  g.gold = 500;
  for (const evil of [false, true]) {
    const act = (key) => Traders.act(g, 'trader-' + key, evil);
    checkedStock(g, evil)
      .slice(0, 4)
      .forEach((item, index) => {
        act('offer-' + item.id);
        const gold = g.gold;
        act('pay-' + item.id);
        const info = Traders.slotInfo(hero)[index];
        assert.equal(info.item, item);
        assert.equal(info.name, item.name);
        assert.equal(info.boon, slots[index].boon);
        assert(info.desc.startsWith('+') && !info.desc.includes('undefined'));
        assert.equal(info.desc.includes('−'), evil);
        assert.equal(Traders.worn(hero, index), item);
        act('pay-' + item.id);
        assert.equal(g.gold, gold - item.price);
      });
  }
  assert.equal(Traders.stored(g).length, 4);
  const gold = g.gold;
  const item = Traders.worn(hero, 0);
  // Removing and moving a charm via Party between rooms must not roll a shop.
  const history = copy(g.traderStock);
  g.path = [1, 2];
  const act = (key) => Traders.act(g, 'trader-' + key);
  act('hero-0');
  act('slot-0');
  act('pay-' + item.id);
  assert(empty(Traders.slotInfo(hero)[0]));
  assert.equal(g.charmBag[item.id], 1);
  act('hero-1');
  act('pouch');
  act('offer-' + item.id);
  act('pay-' + item.id);
  assert.deepEqual(g.traderStock, history);
  assert.equal(g.gold, gold);
  assert.equal(Traders.stored(g).length, 4);
  const transferred = Traders.slotInfo(friend)[0];
  assert.equal(transferred.item, item);
  assert.notEqual(transferred.boon, slots[0].boon);
  for (const [stat, n] of Object.entries(item.stats)) assert.equal(friend[stat], n);
}
assert.equal(boons.size, 27); // recruits add Dark, MP-skill and boss boons
console.log('OK ' + boons.size + ' class bonuses, regular and cursed equipment, swaps and free transfers');
