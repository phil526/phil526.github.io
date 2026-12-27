/* Confirm the game actually loads the recordings and assigns each legal
   battle command to the correct hero, including alternate attack styles. */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const src = (file) => fs.readFileSync(__dirname + '/../' + file, 'utf8');
const DB = Function(src('model.js') + ';return DB;')();
const cast = [];
let total = 0;
for (const [, file] of src('index.html').matchAll(/<script src="(audio\/[\w-]+\.js)(?:\?[^"]*)?"/g)) {
  Function(
    'music',
    src(file),
  )({
    bank(id, cues, encoded) {
      assert(!cast[id]);
      const mp3 = Buffer.from(encoded, 'base64');
      assert.equal(mp3.subarray(0, 3).toString('ascii'), 'ID3');
      assert(mp3.length > 10000);
      cast[id] = cues;
    },
  });
}
assert.equal(cast.length, DB.classes.filter((c) => !c.recruit).length);
for (const [id, hero] of DB.classes.entries()) {
  if (hero.recruit) continue;
  const styles = DB.styles({ id });
  const cues = cast[id];
  assert.equal(cues.length, hero.skills.length + styles.length - 1);
  let end = 0;
  for (const [i, [offset, length]] of cues.entries()) {
    assert(offset >= end && length > 0.2 && length < 2.5);
    end = offset + length;
    const skill = i < hero.skills.length ? i : 0;
    const style = skill === 0 ? styles[i === 0 ? 0 : i - hero.skills.length + 1] : undefined;
    const party = DB.classes
      .map((c, j) => j)
      .filter((j) => j !== id)
      .slice(0, 3);
    party.splice(2, 0, id);
    const g = DB.start(party, { saboteur: true });
    DB.enter(g, 0);
    g.order = [2, ...g.order.filter((j) => j !== 2)];
    const h = DB.current(g);
    h.champions = [1, 1, 1];
    h.nodes = [1, 1, 1, 1, 1, 1];
    const fx = DB.act(g, skill, style);
    assert.equal(g.heroes[fx.source].id, id);
    assert.equal(fx.skill, skill);
    assert.equal(fx.type, style || hero.skills[skill][1]);
    total++;
  }
}
console.log('OK', total, 'recorded commands across', cast.length, 'heroes');
