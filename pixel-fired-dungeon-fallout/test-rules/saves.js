'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const source = (name) => fs.readFileSync(__dirname + '/../' + name + '.js', 'utf8');
const DB = Function(source('model') + ';return DB')();
const bucket = new Map();
const connect = (storage) =>
  Function('localStorage', 'DB', source('saves') + ';return Saves')(storage, DB);
const storage = { getItem: (k) => bucket.get(k) ?? null, setItem: (k, v) => bucket.set(k, v) };
const saves = connect(storage);
assert.equal(saves.list().filter((f) => f.empty).length, 3);
assert.equal(bucket.size, 0);

// Existing players retain their exact turn and their favourite skill.
const run = DB.start([0, 1, 3, 4]);
DB.enter(run, 1);
assert.equal(run.screen, 'combat');
const legacy = JSON.stringify({ run, data: { runs: 1 }, muted: true });
bucket.set('pixelFired.v1', legacy);
bucket.set('pixelFired.favourites.v1', '{"0":2}');
assert.equal(saves.muted(), true);
const [one, two, three] = saves.list();
assert.deepEqual(one.run.order, run.order);
assert.deepEqual(saves.favourites(one), { 0: 2 });
assert.deepEqual(saves.favourites(two), {});
assert.equal(saves.write(two, { data: { runs: 2 }, squad: [1, 4] }), 'saved');
assert.equal(saves.write(three, { data: { runs: 3 } }), 'saved');
assert.equal(bucket.get('pixelFired.v1'), legacy);
assert.deepEqual(
  saves.list().map((slot) => slot.data.runs),
  [1, 2, 3],
);
const old = connect(storage).read(3);
saves.write(three, { data: { runs: 0 } });
assert.equal(saves.write(old, { data: { runs: 7 } }), 'conflict');
assert.equal(saves.read(3).data.runs, 0);
assert.deepEqual(saves.read(2).squad, [1, 4]);

// A corrupted slot cannot prevent access to its neighbours.
bucket.set('pixelFired.v1', '{bad JSON');
assert.equal(saves.read(1).damaged, true);
assert.equal(saves.read(2).data.runs, 2);
const blocked = () => {
  throw new Error('storage blocked');
};
const memory = connect({ getItem: blocked, setItem: blocked });
assert.equal(memory.write(memory.read(2), { data: { runs: 8 } }), 'temporary');
assert.equal(memory.read(2).data.runs, 8);
assert.equal(saves.read(2).data.runs, 2);
console.log(
  'OK three slots, legacy battle, favourite import, stale tabs, unreadable and temporary storage',
);
