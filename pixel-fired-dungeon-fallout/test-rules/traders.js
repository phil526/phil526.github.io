// Run "node test-rules/traders.js" from the unpacked project.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const source = ['traders', 'model']
  .map((name) => fs.readFileSync(__dirname + '/../' + name + '.js', 'utf8'))
  .join('\n');
const { DB, Traders } = Function(source + '\nreturn { DB, Traders };')();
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
    const stock = evil
      ? ['hellfire', 'thorns', 'phantom', 'dusk']
      : ['ember', 'bastion', 'dewdrop', 'lantern'];
    stock.forEach((key, index) => {
      act('offer-' + key);
      const gold = g.gold;
      act('pay-' + key);
      const info = Traders.slotInfo(hero)[index];
      assert.equal(info.item.id, key);
      assert.equal(info.item.cursed, evil);
      assert.equal(info.name, info.item.name);
      assert.equal(info.boon, slots[index].boon);
      assert(info.desc.startsWith('+'));
      assert.equal(info.desc.includes('−'), evil);
      assert.equal(Traders.worn(hero, index), info.item);
      act('pay-' + key);
      assert.equal(g.gold, gold - info.item.price);
    });
  }
  assert.equal(Traders.stored(g).length, 4);
  assert.equal(Traders.bonuses(hero).flame, 8);
  const gold = g.gold;
  Traders.act(g, 'trader-slot-0', true);
  Traders.act(g, 'trader-pay-hellfire', true);
  assert(empty(Traders.slotInfo(hero)[0]));
  assert.equal(Traders.bonuses(hero).flame, 0);
  Traders.act(g, 'trader-hero-1', true);
  Traders.act(g, 'trader-pay-hellfire', true);
  assert.equal(g.gold, gold);
  assert.equal(Traders.stored(g).length, 4);
  const transferred = Traders.slotInfo(friend)[0];
  assert.equal(transferred.item.id, 'hellfire');
  assert.notEqual(transferred.boon, slots[0].boon);
  assert.equal(Traders.bonuses(friend).flame, 8);
}
assert.equal(boons.size, 24);
console.log('OK 24 class bonuses, regular and cursed equipment, swaps and free transfers');
