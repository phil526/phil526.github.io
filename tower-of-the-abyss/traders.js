/* The travelling markets use the run's purse. Unworn trinkets travel with
   the party, never with the permanent equipment stored at the inn. */
const Traders = (() => {
  'use strict';

  const slots = ['Weapon', 'Armor', 'Spirit', 'Relic'];
  // Rows follow DB.classes. The boon belongs to the class and slot, so swapping
  // in another trinket changes the base effect without stacking the boon.
  const boons = [
    [
      '+4 Slash damage',
      'Take 3 less damage below half HP',
      'War Cry grants 15% more attack',
      '+6 damage against exposed foes',
    ],
    [
      '+4 Blunt damage',
      'Take 4 less damage when guarding or taunting',
      'Bulwark grants 4 extra shield',
      'Intercept grants 6 shield',
    ],
    [
      '+4 Light damage',
      'Take 4 less damage from area attacks',
      'Blessing restores 4 extra HP',
      'Pray restores 2 extra MP',
    ],
    [
      '+4 Piercing damage',
      'Take 3 less damage from poisoned foes',
      'Venom inflicts 3 extra poison',
      'Steal takes 8 extra gold',
    ],
    ['+4 Fire damage', 'Take 4 less damage at 6+ MP', 'Mana Drain restores 3 extra MP', '+5 Ice damage'],
    [
      '+4 damage against poisoned foes',
      'Take 3 less damage from weakened foes',
      'Toxic Dart inflicts 2 extra poison',
      'Detonate deals 4× poison damage',
    ],
    ['+4 Piercing damage', 'Take 3 less damage below half HP', '+3 damage with MP skills', '+5 damage against bosses'],
    [
      '+4 Light damage',
      'Take 4 less damage when guarding or taunting',
      '+3 damage with MP skills',
      '+5 damage against bosses',
    ],
    ['+4 Fire damage', 'Take 3 less damage below half HP', '+3 damage with MP skills', '+5 damage against bosses'],
    ['+4 Dark damage', 'Take 4 less damage from area attacks', '+3 damage with MP skills', '+5 damage against bosses'],
  ];
  // Each row of four follows the slot order in the shop. The two markets
  // share motifs but have distinct prices, effects and silhouettes.
  const symbols = [
    ['0', 4],
    ['armor'],
    ['mp'],
    ['3', 2],
    ['power'],
    ['hp'],
    ['0', 2],
    ['0', 3],
    ['2', 3],
    ['2', 1],
    ['3', 4],
    ['1', 2],
    ['2', 0],
    ['1', 4],
    ['5', 2],
    ['5', 3],
  ];
  const tints = [
    '#ff7930',
    '#72befe',
    '#9de2ff',
    '#ffcf75',
    '#ffae79',
    '#ff6586',
    '#82e4a0',
    '#97ee76',
    '#97edaa',
    '#ffe4a8',
    '#d98aff',
    '#ff9db6',
    '#ff8261',
    '#89e5ff',
    '#ffd27a',
    '#7eea9f',
  ];
  const extraTints = ['#ff6a2a', '#ffcc55', '#a8ecff', '#ffb25a', '#e9f3ff', '#9be37c', '#b8a6ff', '#ff9a4a'];
  const regular = [
    ['ember', 'Ember Fang', 12, { flame: 3 }, '+3 Fire damage on every hit.'],
    ['bastion', 'Oak Guard', 14, { armor: 2 }, '+2 armor against every hit.'],
    ['dewdrop', 'Dewdrop', 16, { regen: 1 }, 'Recover 1 MP after each action.'],
    ['lantern', 'First Light', 18, { fortify: 3 }, 'All heroes start each battle with 3 shield.'],
    ['claw', 'Wolf Claw', 16, { power: 2 }, '+2 base damage on every hit.'],
    ['rose', 'Red Rose', 18, { leech: 2 }, 'Recover 2 HP on each damaging attack.'],
    ['petal', 'Sun Petal', 12, { healing: 4 }, 'Healing spells restore 4 extra HP.'],
    ['adder', 'Adder Eye', 20, { toxic: 2 }, 'Each hit adds 2 poison for 3 enemy actions.'],
    ['asp', 'Asp Tooth', 18, { power: 1, toxic: 1 }, '+1 base damage and 1 poison per hit.'],
    ['dawn', 'Dawn Mail', 16, { armor: 1, fortify: 2 }, '+1 armor. Party starts with 2 shield.'],
    ['coal', 'Rune Coal', 16, { fire: 15, dark: 15 }, '+15% Fire and Dark damage.'],
    ['seed', 'Life Seed', 16, { healing: 2, leech: 1 }, '+2 healing. Recover 1 HP per attack.'],
    ['ash', 'Ash Thorn', 16, { flame: 2, leech: 1 }, '+2 Fire per hit. Recover 1 HP per attack.'],
    ['hide', 'Frost Hide', 16, { armor: 1, ice: 15 }, '+1 armor and +15% Ice damage.'],
    ['bell', 'Bellflower', 14, { healing: 2, fortify: 2 }, '+2 healing. Party starts with 2 shield.'],
    ['coil', 'Coil Ring', 18, { flame: 1, toxic: 1 }, '+1 Fire damage and 1 poison per hit.'],
    // Debuffs on hit and buffs at the start of battle (27 Dec).
    ['cinder', 'Cinder Brand', 18, { scorch: 3 }, 'Hits set the foe burning: 3 a turn for 2 turns.'],
    ['lion', 'Lion Crest', 16, { goad: 1, armor: 1 }, 'Start each battle taunting, so foes aim at you. +1 armor.'],
    ['rime', 'Rime Charm', 18, { frost: 20 }, 'Hits chill the foe: its next attack deals 20% less.'],
    ['horn', 'War Horn', 16, { valor: 30 }, 'Start each battle with Power: your first hit deals 30% more.'],
    ['shatter', 'Shatter Fang', 20, { sunder: 1 }, 'MP skills expose the foe: it takes 25% more damage.'],
    ['moss', 'Moss Mail', 16, { mend: 3, armor: 1 }, 'Start each battle with Regen 3 for 3 turns. +1 armor.'],
    ['sap', 'Sapping Thorn', 18, { sap: 1 }, 'Basic attacks weaken the foe: it deals 35% less.'],
    ['kindle', 'Kindle Bell', 18, { scorch: 2, valor: 15 }, 'Hits burn 2 a turn. First hit each battle +15%.'],
  ];
  const cursed = [
    ['hellfire', 'Hellfire', 20, { flame: 8, armor: -2 }, '+8 Fire damage on every hit.'],
    ['thorns', 'Thorn Plate', 22, { armor: 5, power: -2 }, '+5 armor against every hit.'],
    ['phantom', 'Ghost Well', 22, { regen: 3, armor: -2 }, 'Recover 3 MP after each action.'],
    ['dusk', 'Last Light', 26, { fortify: 9, power: -2 }, 'All heroes start each battle with 9 shield.'],
    ['fury', 'Fury Mark', 24, { power: 6, armor: -3 }, '+6 base damage on every hit.'],
    ['fang', 'Blood Oath', 24, { leech: 6, armor: -2 }, 'Recover 6 HP on each damaging attack.'],
    ['blossom', 'Pale Rose', 18, { healing: 9, power: -2 }, 'Healing spells restore 9 extra HP.'],
    ['venom', 'King Cobra', 26, { toxic: 5, power: -2 }, 'Each hit adds 5 poison for 3 enemy actions.'],
    [
      'vile',
      'Vile Tooth',
      26,
      { power: 3, toxic: 2, armor: -3 },
      '+3 base damage and 2 poison per hit.',
    ],
    [
      'grave',
      'Grave Mail',
      24,
      { armor: 3, fortify: 4, power: -2 },
      '+3 armor. Party starts with 4 shield.',
    ],
    ['void', 'Void Coal', 22, { fire: 35, dark: 35, armor: -2 }, '+35% Fire and Dark damage.'],
    [
      'soul',
      'Soul Seed',
      20,
      { healing: 5, leech: 3, armor: -2 },
      '+5 healing. Recover 3 HP per attack.',
    ],
    [
      'talon',
      'Ash Talon',
      26,
      { flame: 5, leech: 3, armor: -3 },
      '+5 Fire per hit. Recover 3 HP per attack.',
    ],
    ['wyrm', 'Wyrm Hide', 24, { armor: 3, ice: 35, power: -2 }, '+3 armor and +35% Ice damage.'],
    ['hex', 'Hex Bell', 24, { regen: 2, healing: 5, armor: -2 }, '+5 healing. Recover 2 MP per action.'],
    [
      'coilcrown',
      'Coil Crown',
      26,
      { flame: 4, toxic: 2, power: -2 },
      '+4 Fire damage and 2 poison per hit.',
    ],
    ['pyre', 'Pyre Brand', 24, { scorch: 7, hexed: -1 }, 'Hits burn 7 a turn for 2 turns.'],
    ['martyr', 'Martyr Plate', 24, { goad: 1, armor: 4, frail: -1 }, 'Start each battle taunting. +4 armor.'],
    ['glacier', 'Glacier Heart', 24, { frost: 45, regen: -1 }, 'Hits chill the foe: its next attack deals 45% less.'],
    ['bloodhorn', 'Blood Horn', 24, { valor: 70, frail: -1 }, 'Start each battle with Power: first hit +70%.'],
    ['ruin', 'Ruin Edge', 26, { sunder: 1, power: 2, hexed: -1 }, 'MP skills expose the foe. +2 base damage.'],
    ['gravemoss', 'Grave Moss', 24, { mend: 7, power: -2 }, 'Start each battle with Regen 7 for 3 turns.'],
    ['wither', 'Wither Root', 24, { sap: 1, toxic: 2, armor: -2 }, 'Basic attacks weaken the foe. 2 poison per hit.'],
    ['emberskull', 'Ember Skull', 26, { scorch: 4, frost: 25, frail: -1 }, 'Hits burn 4 a turn and chill the foe 25%.'],
  ];
  const charms = [regular, cursed].flatMap((rows, tier) =>
    rows.map(([id, name, price, stats, desc], i) => ({
      id,
      name,
      price,
      stats,
      desc,
      slot: i % slots.length,
      cursed: tier === 1,
      symbol: symbols[i % symbols.length],
      tint: tints[i] || extraTints[(i - tints.length) % extraTints.length],
    })),
  );
  const find = (id) => charms.find((c) => c.id === id);
  const worn = (h, i) => {
    const c = find(h?.charms?.[i]);
    return c?.slot === i ? c : null;
  };
  const supplies = () =>
    Object.entries(DB.stock).map(([id, [name, icon, price, desc]]) => ({
      id,
      name,
      price,
      desc,
      icon,
      consumable: true,
    }));
  const visitKey = (g) => [g.floor, g.zone, g.path?.join('.')].join('/');
  const pick = (items) => items[Math.floor(Math.random() * items.length)];
  // Remember just the latest shelf per merchant, separately from their UI.
  // A reload must restore the same offers. On the next visit each column
  // leads with a trinket that wasn't in either row on the previous visit.
  function stock(g, evil = false) {
    const market = evil ? 'bazaar' : 'cart';
    const key = visitKey(g);
    if (!g.traderStock || typeof g.traderStock !== 'object' || Array.isArray(g.traderStock))
      g.traderStock = {};
    const last = g.traderStock[market];
    const ids = Array.isArray(last?.ids) ? last.ids : [];
    const valid =
      ids.length === slots.length * 2 &&
      new Set(ids).size === ids.length &&
      ids.every((id, i) => {
        const item = find(id);
        return item?.cursed === !!evil && item.slot === i % slots.length;
      });
    if (valid && last.key === key) return ids.map(find);
    const shelf = [];
    for (let i = 0; i < slots.length; i++) {
      const pool = charms.filter((item) => item.cursed === !!evil && item.slot === i);
      const first = pick(valid ? pool.filter((item) => !ids.includes(item.id)) : pool);
      shelf[i] = first;
      shelf[i + slots.length] = pick(pool.filter((item) => item !== first));
    }
    g.traderStock[market] = { key, ids: shelf.map((item) => item.id) };
    return shelf;
  }
  const stored = (g) => charms.filter((c) => g.charmBag?.[c.id] > 0);
  // Trinket sets: two or more pieces of one set worn by the same hero add a
  // bonus, and a third piece adds more.
  const sets = {
    ember: { name: 'Ember', ids: ['ember', 'cinder', 'coal', 'kindle', 'pyre', 'hellfire'], two: { flame: 2 }, three: { scorch: 2 } },
    frost: { name: 'Frost', ids: ['hide', 'rime', 'wyrm', 'glacier', 'emberskull'], two: { armor: 1, frost: 15 }, three: { ice: 20 } },
    wild: { name: 'Wildwood', ids: ['claw', 'rose', 'petal', 'seed', 'moss'], two: { power: 1, healing: 2 }, three: { leech: 2 } },
    dawn: { name: 'Dawn', ids: ['bastion', 'dawn', 'bell', 'lantern', 'lion'], two: { fortify: 3 }, three: { armor: 2 } },
    serpent: { name: 'Serpent', ids: ['asp', 'adder', 'coil', 'sap', 'venom', 'wither'], two: { toxic: 2 }, three: { power: 2 } },
    blood: { name: 'Blood Moon', ids: ['fury', 'fang', 'vile', 'bloodhorn', 'talon', 'ruin'], two: { leech: 3 }, three: { power: 3 } },
  };
  const setOf = (id) => Object.values(sets).find((s) => s.ids.includes(id));
  function setsOf(h) {
    const count = {};
    for (let i = 0; i < slots.length; i++) {
      const s = setOf(worn(h, i)?.id);
      if (s) count[s.name] = (count[s.name] || 0) + 1;
    }
    return Object.values(sets)
      .filter((s) => count[s.name] >= 2)
      .map((s) => ({ set: s, count: count[s.name], text: s.name + ' set ' + count[s.name] + ': ' + concise({ stats: setStats(s, count[s.name]) }) }));
  }
  function setStats(s, n) {
    const out = { ...s.two };
    if (n >= 3) for (const [k, v] of Object.entries(s.three)) out[k] = (out[k] || 0) + v;
    return out;
  }
  // The forge raises a worn trinket's level (max 2): each level adds half its
  // good stats again. Switches (sunder, sap, goad) and curses stay as they are.
  const switches = ['sunder', 'sap', 'goad', 'hexed', 'frail'];
  const forged = (h, i) => Math.max(0, Math.min(2, h?.forge?.[i] || 0));
  function forge(g) {
    let raised = 0;
    for (const h of g.heroes) {
      h.forge ||= slots.map(() => 0);
      for (let i = 0; i < slots.length; i++)
        if (worn(h, i) && h.forge[i] < 2) {
          h.forge[i]++;
          raised++;
        }
    }
    DB.refresh(g);
    return raised;
  }
  function bonuses(h) {
    const value = {
      armor: 0,
      fire: 0,
      flame: 0,
      power: 0,
      healing: 0,
      regen: 0,
      leech: 0,
      toxic: 0,
      fortify: 0,
      ice: 0,
      dark: 0,
      scorch: 0,
      frost: 0,
      sunder: 0,
      sap: 0,
      valor: 0,
      mend: 0,
      goad: 0,
      hexed: 0,
      frail: 0,
    };
    slots.forEach((_, i) => {
      const level = forged(h, i);
      for (const [key, amount] of Object.entries(worn(h, i)?.stats || {}))
        value[key] += amount > 0 && level && !switches.includes(key) ? Math.round(amount * (1 + 0.5 * level)) : amount;
    });
    for (const { set, count } of setsOf(h))
      for (const [key, amount] of Object.entries(setStats(set, count))) value[key] += amount;
    return value;
  }
  // Effects that are a switch rather than a number read as plain words.
  const flags = {
    sunder: 'MP skills expose',
    sap: 'attacks weaken',
    goad: 'start taunting',
    hexed: 'start Hexed',
    frail: 'start Frail',
  };
  const concise = (item) =>
    Object.entries(item.stats)
      .map(([k, v]) => {
        if (flags[k]) return (['hexed', 'frail'].includes(k) ? '−' : '+') + flags[k];
        if (k === 'scorch') return '+' + v + ' burn per hit';
        if (k === 'frost') return '+' + v + '% chill per hit';
        if (k === 'valor') return '+' + v + '% first hit';
        if (k === 'mend') return '+' + v + ' regen at start';
        const name = {
          armor: 'armor',
          power: 'power',
          flame: 'Fire',
          fire: 'Fire',
          ice: 'Ice',
          dark: 'Dark',
          healing: 'healing',
          regen: 'MP per action',
          leech: 'HP per attack',
          toxic: 'poison',
          fortify: 'party shield',
        }[k];
        const unit = ['fire', 'ice', 'dark'].includes(k) ? '% ' : ' ';
        return (v > 0 ? '+' : '−') + Math.abs(v) + unit + name;
      })
      .join(', ');
  function slotInfo(h) {
    return slots.map((slot, i) => {
      const item = worn(h, i);
      return {
        name: item?.name || '',
        slot,
        item,
        desc: item
          ? concise(item) + (forged(h, i) ? ' · Forged +' + forged(h, i) : '') + (setOf(item.id) ? ' · ' + setOf(item.id).name + ' set' : '')
          : '',
        boon: boons[h.id]?.[i] || '',
      };
    });
  }
  function inventory(h) {
    return slotInfo(h).flatMap(({ slot, name, desc }) =>
      name ? [slot + ' · ' + name + ' (' + desc + ')'] : [],
    );
  }

  // The cursor is temporary. Equipping from the party menu between rooms
  // must never generate an extra stock roll.
  const visits = new WeakMap();
  function visit(g, evil) {
    const key = visitKey(g) + '/' + !!evil;
    let v = visits.get(g);
    if (!v || v.key !== key) {
      v = { key, hero: 0, tab: 'stock', inspect: false };
      visits.set(g, v);
    }
    if (!g.heroes[v.hero]) v.hero = 0;
    return v;
  }
  const offers = (g, v, evil) => (v.tab === 'stock' ? [...stock(g, evil), ...supplies()] : stored(g));
  function selected(g, v, evil) {
    if (v.inspect) {
      const c = find(v.id);
      if (c && worn(g.heroes[v.hero], c.slot) === c) return c;
      v.inspect = false;
    }
    const list = offers(g, v, evil);
    const item = list.find((o) => o.id === v.id) || list[0];
    v.id = item?.id;
    return item;
  }
  const quote = (item) =>
    item.cursed
      ? item.stats.armor < 0
        ? '−' + Math.abs(item.stats.armor) + ' armor.'
        : '−' + Math.abs(item.stats.power) + ' base damage.'
      : '';
  function act(g, id, evil = false) {
    const v = visit(g, evil);
    const h = g.heroes[v.hero];
    const reply = (msg = '', focus = id) => ({ msg, focus });
    const [prefix, action, key] = String(id).split('-');
    if (prefix !== 'trader') return reply();
    if (action === 'stock' || action === 'pouch') {
      v.tab = action;
      v.inspect = false;
      v.id = offers(g, v, evil)[0]?.id;
      return reply();
    }
    if (action === 'hero') {
      const i = Number(key);
      if (Number.isInteger(i) && g.heroes[i]) {
        v.hero = i;
        if (v.inspect) {
          const other = worn(g.heroes[i], find(v.id)?.slot);
          v.inspect = !!other;
          v.id = other?.id || offers(g, v, evil)[0]?.id;
        }
      }
      return reply();
    }
    if (action === 'offer') {
      if (offers(g, v, evil).some((c) => c.id === key)) {
        v.id = key;
        v.inspect = false;
      }
      return reply();
    }
    if (action === 'slot') {
      const i = Number(key);
      if (!Number.isInteger(i) || i < 0 || i >= slots.length) return reply();
      const c = worn(h, i);
      v.inspect = !!c;
      if (c) v.id = c.id;
      else {
        const choice = offers(g, v, evil).find((o) => o.slot === i);
        if (!choice) v.tab = 'stock';
        v.id = (choice || stock(g, evil)[i]).id;
      }
      return reply();
    }
    if (action !== 'pay') return reply();
    const item = selected(g, v, evil);
    // Check the exact offer again on click. A stale input cannot buy another item.
    if (!item || key !== item.id) return reply('Choose an item first.', 'trader-stock');
    const useBag = v.tab === 'pouch';
    const paying = !v.inspect && !useBag;
    if (!item.consumable && !v.inspect && worn(h, item.slot) === item)
      return reply('Already equipped. Select a different hero.');
    if (paying && !(g.gold >= item.price))
      return reply('You need ' + (item.price - g.gold) + ' more gold.');
    if (item.consumable) {
      if (!paying) return reply();
      g.gold -= item.price;
      g.items[item.id] = (g.items[item.id] || 0) + 1;
      return reply(item.name + ' added to your supply bag.');
    }
    if (!Array.isArray(h.charms)) h.charms = slots.map(() => null);
    const c = worn(h, item.slot);
    const bag = (g.charmBag ||= {});
    if (v.inspect) {
      if (c !== item) return reply();
      bag[item.id] = (bag[item.id] || 0) + 1;
      h.charms[item.slot] = null;
      if (h.forge) h.forge[item.slot] = 0;
      v.tab = 'pouch';
      v.inspect = false;
      DB.refresh(g);
      return reply(item.name + ' moved to spare trinkets.', 'trader-offer-' + item.id);
    }
    if (useBag) {
      if (!(bag[item.id] > 0)) return reply('No spare copies left.', 'trader-pouch');
      if (--bag[item.id] === 0) delete bag[item.id];
    } else g.gold -= item.price;
    if (c) bag[c.id] = (bag[c.id] || 0) + 1;
    h.charms[item.slot] = item.id;
    if (h.forge) h.forge[item.slot] = 0;
    DB.refresh(g);
    const outcome = DB.classes[h.id].name + ' equipped ' + item.name + '.';
    if (useBag && !bag[item.id]) {
      v.id = stored(g)[0]?.id;
      if (!v.id) {
        v.tab = 'stock';
        return reply(outcome, 'trader-stock');
      }
      return reply(outcome, 'trader-offer-' + v.id);
    }
    return reply(outcome, 'trader-hero-' + v.hero);
  }

  function illustration(item) {
    if (item.consumable) {
      const bottle = item.id === 'ether' ? '#6acffe' : '#fd6878';
      const core =
        item.id === 'wings'
          ? '<path d="M14 78Q11 51 31 31L31 43Q40 13 87 9L79 39 61 51 74 49Q58 78 14 78Z" fill="#e7b354" stroke="#ffdf93" stroke-width="3"/><path d="M14 78Q58 62 83 17Q26 47 14 78Z" fill="#ffe8a3"/><path d="M6 89L70 29" stroke="#fff8c9" stroke-width="5"/><path d="M20 10L23 21 35 24 23 27 20 38 17 27 5 24 17 21ZM70 65L73 74 82 77 73 80 70 89 67 80 58 77 67 74Z" fill="#ffdf79"/>'
          : '<path d="M38 10H58V31Q84 46 77 70Q74 86 48 88Q22 86 19 70Q12 46 38 31Z" fill="#202037" stroke="#ccecff" stroke-width="4"/><path d="M23 53Q45 60 68 45C99 98 11 96 23 53Z" fill="' +
            bottle +
            '"/><path d="M23 54Q40 58 66 45Q60 64 25 66Z" fill="#ffffff59"/><path d="M34 8H62V22H34Z" fill="#ebb569" stroke="#ffe5a0" stroke-width="3"/><path d="M30 49L38 41 M28 57L29 64" stroke="#fffede" stroke-linecap="round" stroke-width="5"/>';
      return '<svg class="tr-illustration" aria-hidden="true" viewBox="0 0 96 96">' + core + '</svg>';
    }
    const crest = item.cursed
      ? '<path d="M49 17L58 10 65 18 78 10 75 27Q94 29 97 8Q114 39 89 55L100 72 86 69 80 85 63 78 50 98 37 78 20 85 14 69 0 72 11 55Q-14 39 3 8Q6 29 25 27L22 10 36 18 44 10Z" fill="#551832" stroke="#f39775" stroke-width="2"/><path d="M2 15Q6 38 25 30L11 42ZM98 15Q94 38 75 30L89 42Z" fill="#ff976c"/>'
      : '<path d="M50 2L61 17 79 10 80 28 97 37 87 54 95 69 75 73 68 90 50 98 32 90 25 73 5 69 13 54 3 37 20 28 21 10 39 17Z" fill="#93521e" stroke="#fce09f" stroke-width="2"/><path d="M6 38L23 36 14 49ZM94 38L77 36 86 49ZM50 5L44 16H56Z" fill="#fff6d7"/>';
    const glyph = talentArt(...item.symbol).replace(
      '<svg ',
      '<svg x="15" y="15" width="70" height="70" ',
    );
    return (
      '<svg viewBox="-6 -2 112 106" aria-hidden="true" class="tr-illustration" style="color:' +
      item.tint +
      '">' +
      crest +
      '<circle cx="50" cy="50" r="38" fill="#10111c" stroke="' +
      (item.cursed ? '#ff8e85' : '#f9d680') +
      '" stroke-width="3"/>' +
      '<circle cx="50" cy="50" r="33" fill="currentColor" fill-opacity=".16" stroke="currentColor" stroke-opacity=".77"/>' +
      glyph +
      '<path d="M50 81L57 89 50 97 43 89Z" fill="currentColor" stroke="#fece81" stroke-width="2"/><path d="M24 14L26 22 34 24 26 26 24 34 22 26 14 24 22 22Z" fill="#fffadd"/></svg>'
    );
  }
  const coins = (n) => '<span class="tr-coins">' + icon('gold') + n + '</span>';
  const slotTitle = (o) => slots[o.slot] + ' trinket';
  const kind = (o) => (o.consumable ? 'Consumable' : slotTitle(o));
  const tabTitle = (v, evil) =>
    v.tab === 'pouch' ? 'Spare trinkets' : evil ? 'Cursed trinkets' : 'Trinkets';
  function view(g, button, evil = false) {
    const v = visit(g, evil);
    const hero = g.heroes[v.hero];
    const heroSlots = slotInfo(hero);
    const role = DB.classes[hero.id];
    const item = selected(g, v, evil);
    const isBag = v.tab === 'pouch';
    const quantity = stored(g).reduce((n, c) => n + g.charmBag[c.id], 0);
    const buyable = !v.inspect && !isBag;
    const btn = (id, text, css, on = false, attrs = '') =>
      button(
        'trader-' + id,
        text,
        'tr-btn ' + css + (on ? ' tr-on' : ''),
        attrs + (on ? ' aria-pressed="true"' : ''),
      );
    const title = evil ? 'Blood Moon Bazaar' : 'The Gilded Cart';
    const catalog = isBag ? stored(g) : stock(g, evil);
    const tile = (o) =>
      btn(
        'offer-' + o.id,
        illustration(o) +
          '<span class="tr-item-name">' +
          o.name +
          '</span>' +
          (isBag ? '<small>× ' + g.charmBag[o.id] + '</small>' : coins(o.price)),
        'tr-tile' + (o.cursed ? ' tr-cursed' : ''),
        !v.inspect && o.id === item?.id,
        'title="' +
          kind(o) +
          ' · ' +
          (o.consumable
            ? o.desc
            : concise(o) + ' · ' + role.name + ' bonus · ' + heroSlots[o.slot].boon) +
          '"',
      );
    const tabs =
      '<div class="tr-tabs">' +
      btn('stock', 'Market', 'tr-tab', !isBag) +
      btn('pouch', 'Spare trinkets · ' + quantity, 'tr-tab', isBag) +
      '</div>';
    const shelf =
      '<div class="tr-stock tr-panel">' +
      corners() +
      tabs +
      (isBag && catalog.length === 0
        ? '<div class="tr-empty">' +
          uiIcon('bag') +
          '<h2>No spare trinkets</h2><p>Unequip a trinket to move it here. Another hero can wear it for free.</p></div>'
        : '<div class="tr-caption">' +
          tabTitle(v, evil) +
          (isBag ? '' : '<span class="tr-rotation">New stock each visit</span>') +
          '</div><div class="tr-grid' +
          (isBag ? ' tr-spares' : '') +
          '">' +
          catalog.map(tile).join('') +
          '</div>') +
      (!isBag
        ? '<div class="tr-caption">Consumables</div><div class="tr-consumables">' +
          supplies().map(tile).join('') +
          '</div>'
        : '') +
      '</div>';
    const portraits = g.heroes
      .map((h, i) => {
        const role = DB.classes[h.id];
        const portrait = face(h.id);
        return btn(
          'hero-' + i,
          '<span class="tr-portrait">' + portrait + '</span><span>' + role.name + '</span>',
          'tr-hero',
          i === v.hero,
        );
      })
      .join('');
    const equipment = heroSlots
      .map(({ slot, item: equipped, name, desc, boon }, i) => {
        const info =
          slot +
          ' · ' +
          (equipped ? name + ' · ' + desc : 'Empty slot') +
          ' · ' +
          role.name +
          ' bonus · ' +
          boon;
        const pic = equipped ? illustration(equipped) : uiIcon(['Slash', 'Guard', 'Light', 'Dark'][i]);
        return btn(
          'slot-' + i,
          '<span class="tr-slot-pic">' + pic + '</span><small>' + slot + '</small>',
          'tr-slot' + (equipped ? ' tr-worn' : ''),
          item?.slot === i,
          'title="' + info + '" aria-label="' + info + '"',
        );
      })
      .join('');
    const bonus =
      item && !item.consumable
        ? '<div class="tr-boon" aria-live="polite" style="--accent:' +
          role.color +
          '">' +
          '<div class="tr-caption">' +
          role.name +
          ' bonus</div>' +
          '<p>' +
          heroSlots[item.slot].boon +
          '</p></div>'
        : '<div class="tr-caption">Choose a hero</div>';
    const heroes =
      bonus +
      '<div class="tr-portraits" role="group" aria-label="Choose a hero">' +
      portraits +
      '</div>' +
      '<div class="tr-gear">' +
      equipment +
      '</div>';
    let detail = '';
    if (item) {
      const same = worn(hero, item.slot) === item;
      const insufficient = buyable && g.gold < item.price;
      const tag = item.consumable ? 'Consumable' : kind(item) + (item.cursed ? ' · Cursed' : '');
      const offer =
        '<div class="tr-detail">' +
        illustration(item) +
        '<div><small>' +
        tag +
        '</small><h2>' +
        item.name +
        '</h2><p>' +
        item.desc +
        (item.cursed ? ' <strong>' + quote(item) + '</strong>' : '') +
        '</p></div></div>';
      const displaced = worn(hero, item.slot);
      const contents = item.consumable
        ? '<div class="tr-caption">Supply bag</div><div class="tr-supplies">' +
          supplies()
            .map(
              (c) =>
                '<div>' +
                illustration(c) +
                '<span>' +
                c.name +
                ' × ' +
                (g.items[c.id] || 0) +
                '</span></div>',
            )
            .join('') +
          '</div>'
        : heroes;
      const note = item.consumable
        ? 'Use from your bag without spending a turn.'
        : v.inspect
          ? 'Unequip to move this trinket to your spares.'
          : same
            ? 'Choose a different hero to equip another copy.'
            : displaced
              ? 'Moves ' + displaced.name + ' to your spares.'
              : 'Choose a hero to equip this trinket for the run.';
      const label = v.inspect
        ? 'Unequip'
        : same
          ? 'Already equipped'
          : isBag
            ? 'Equip'
            : (item.consumable ? 'Buy' : 'Buy & equip') + ' ' + coins(item.price);
      const pay = btn(
        'pay-' + item.id,
        label,
        'tr-buy' + ((same && !v.inspect) || insufficient ? ' tr-poor' : ''),
        false,
        (same && !v.inspect) || insufficient ? 'aria-disabled="true"' : '',
      );
      detail = offer + contents + '<p class="tr-note">' + note + '</p>' + pay;
    } else {
      detail =
        '<div class="tr-empty tr-intro">' +
        uiIcon('party') +
        '<h2>Party equipment</h2></div>' +
        heroes +
        '<p class="tr-note">Select a slot to inspect it.</p>';
    }
    return (
      '<div class="tr-scene' +
      (evil ? ' tr-evil' : '') +
      '"><div class="tr-wrap">' +
      '<div class="tr-heading"><small>' +
      (evil ? 'Evil shop' : 'Good shop') +
      ' · Floor ' +
      (g.floor || 1) +
      '</small>' +
      '<h1>' +
      royalLine() +
      title +
      royalLine() +
      '</h1></div>' +
      '<div class="tr-main">' +
      shelf +
      '<div class="tr-selection tr-panel">' +
      corners() +
      detail +
      '</div></div>' +
      '<div class="tr-footer"><p>' +
      (evil
        ? 'Cursed trinkets grant more power at a cost.'
        : 'Each hero has four trinket slots. Each slot unlocks a class bonus.') +
      '</p>' +
      button('leave', (evil ? 'Back to map' : 'Enter floor') + uiIcon('arrow'), 'tr-btn tr-leave') +
      '</div></div></div>'
    );
  }
  return {
    view,
    act,
    stock,
    catalog: charms,
    bonuses,
    sets,
    setOf,
    setsOf,
    forge,
    forged,
    inventory,
    slotInfo,
    illustration,
    worn,
    stored,
  };
})();
