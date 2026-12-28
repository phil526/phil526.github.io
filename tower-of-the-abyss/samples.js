/* Recorded battle sounds (ChatGPT, sfx/*.mp3): weapon swings and hits, spell
   casts and impacts, monster attacks. Each action picks a variation and
   nudges its pitch so repeated hits never sound identical. Until a sound has
   loaded (or if it fails), foley.js's synthesised version plays instead. */
function createSamples(ctx, output) {
  'use strict';
  const sets = {
    slash: 3,
    dagger: 2,
    pierce: 2,
    blunt: 3,
    gold: 1,
    crit: 2,
    block: 2,
    shatter: 2,
    whoosh: 1,
    cast: 3,
    fire: 2,
    ice: 2,
    thunder: 2,
    light: 2,
    dark: 2,
    pulse: 1,
    venom: 2,
    thorn: 1,
    heal: 2,
    buff: 2,
    rally: 1,
    guard: 1,
    boost: 1,
    duo: 1,
    claw: 3,
    bite: 1,
    slam: 2,
    growl: 4,
    hurt: 1,
    boss_roar: 1,
    boss_slam: 1,
    // Kenney "Impact Sounds" (CC0): layered under the hits for weight
    // (Philip 28 Dec: sword clangs and impactful hits on spells and melee).
    clang: 5,
    thump: 5,
    armor: 3,
  };
  const buffers = {};
  let loading = null;
  function load() {
    if (loading) return loading;
    const jobs = [];
    for (const [set, n] of Object.entries(sets))
      for (let i = 1; i <= n; i++) {
        const name = set + '_' + i;
        jobs.push(
          fetch('sfx/' + name + '.mp3?v=abyss28')
            .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
            .then((data) => new Promise((ok, no) => ctx.decodeAudioData(data, ok, no)))
            .then((buffer) => (buffers[name] = buffer))
            .catch(() => {}),
        );
      }
    return (loading = Promise.all(jobs));
  }
  let turn = 0;
  const pick = (set) => {
    const n = sets[set] || 0;
    for (let k = 0; k < n; k++) {
      const name = set + '_' + (1 + ((turn + k) % n));
      if (buffers[name]) return buffers[name];
    }
    return null;
  };
  const has = (set) => !!pick(set);
  function play(set, at, level = 1, pan = 0, pitch = 0.05, rate = 1) {
    const buffer = pick(set);
    if (!buffer) return false;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.playbackRate.value = rate * (1 + (Math.random() * 2 - 1) * pitch);
    const vol = ctx.createGain();
    vol.gain.value = level;
    let tail = vol;
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = pan;
      vol.connect(p);
      tail = p;
    }
    tail.connect(output);
    src.connect(vol);
    src.onended = () => {
      src.disconnect();
      tail.disconnect();
    };
    src.start(Math.max(ctx.currentTime, at));
    return true;
  }
  const spells = {
    Fire: 'fire',
    Ice: 'ice',
    Thunder: 'thunder',
    Light: 'light',
    Dark: 'dark',
    Pulse: 'pulse',
    Venom: 'venom',
    Thorn: 'thorn',
    Heal: 'heal',
    Buff: 'buff',
    Rally: 'rally',
    Guard: 'guard',
  };
  const heroWeapons = { Slash: 'slash', Claw: 'slash', Piercing: 'pierce', Dagger: 'dagger', Blunt: 'blunt', Gold: 'gold' };
  const foeWeapons = { Slash: 'claw', Claw: 'claw', Piercing: 'bite', Dagger: 'bite', Blunt: 'slam', Gold: 'gold' };
  // Returns true when recorded sounds covered the action.
  function action(fx, duration, kind) {
    if (fx.source < 0) return false;
    const { hits } = fx;
    const enemy = fx.source >= 4;
    const damage = hits.some((h) => h[2] === 'hurt' || h[2] === 'crit');
    const blocked = hits.some((h) => h[1] === 'Block');
    const critical = hits.some((h) => h[2] === 'crit');
    const broke = hits.some((h) => h[1] === 'Break!');
    if (hits.some((h) => h[2] === 'dot') && !damage && !blocked) return false;
    // A basic attack is a weapon swing whatever its timbre says.
    if (!enemy && fx.name === 'Strike') kind = fx.type;
    const weapon = (enemy ? foeWeapons : heroWeapons)[kind];
    const spell = spells[kind];
    const main = blocked && !damage ? 'block' : weapon || spell;
    if (!main || !has(main)) return false;
    turn++;
    const start = ctx.currentTime + 0.005;
    const contact = start + (duration / 1000) * 0.46;
    const pan = (enemy ? 0.25 : -0.25) + (Math.random() - 0.5) * 0.1;
    const area = hits.filter((h) => h[2] === 'hurt' || h[2] === 'crit').length >= 3;
    if (fx.boost) play('boost', start, 0.8, -pan, 0.02);
    if (enemy && (spell || area || turn % 2)) play('growl', start, 0.55, pan, 0.08);
    if (spell && !enemy && !['Guard', 'Rally'].includes(kind)) play('cast', start, 0.6, -pan, 0.04);
    if (weapon && !enemy) play('whoosh', contact - 0.16, 0.55, -pan, 0.08);
    if (enemy && area && fx.boss && has('boss_slam')) play('boss_slam', contact, 1, 0, 0.02);
    else play(main, contact, critical ? 1.05 : 0.95, pan * -1, weapon ? 0.07 : 0.04);
    // Impact layers: a body thump on every connecting hit (one per target,
    // a beat apart), a sword clang on weapon specials, crits and blocks, and a
    // deep thump under spells landing.
    const struck = hits.filter((h) => h[2] === 'hurt' || h[2] === 'crit').length;
    const special = !enemy && fx.skill > 0 && fx.name !== 'Strike';
    if (blocked) {
      turn++;
      play('clang', contact, 0.55, pan * -1, 0.06);
      play('armor', contact + 0.02, 0.35, pan * -1, 0.05);
    }
    for (let k = 0; k < Math.min(3, struck); k++) {
      turn++;
      const at = contact + k * 0.07;
      if (weapon) {
        play('thump', at + 0.005, (enemy ? 0.42 : 0.55) * (k ? 0.7 : 1), pan * -1, 0.08, enemy ? 0.85 : 1);
        if (!enemy && (special || critical || turn % 3 === 0)) play('clang', at, special ? 0.42 : 0.3, pan * -1, 0.08);
        if (!enemy && special && fx.type === 'Blunt') play('armor', at + 0.01, 0.4, pan * -1, 0.06);
      } else if (spell && !['Heal', 'Buff', 'Rally', 'Guard'].includes(kind)) {
        play('thump', at + 0.01, (k ? 0.38 : 0.5) * (enemy ? 0.8 : 1), pan * -1, 0.05, 0.7);
      }
    }
    if (critical) play('crit', contact + 0.01, 0.75, pan * -1, 0.04);
    if (critical && !enemy) play('hurt', contact + 0.12, 0.6, pan * -1, 0.1);
    if (broke) play('shatter', contact + 0.06, 0.8, pan * -1, 0.03);
    if (fx.duo != null) play('duo', contact + 0.05, 1, 0, 0.02);
    return true;
  }
  return { load, play, action, has };
}
