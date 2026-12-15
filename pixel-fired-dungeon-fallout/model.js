/* Dungeon Fallout • data and turn rules. All run state is JSON serializable. */
const DB = (() => {
  const classes = [
    {
      name: 'Warrior',
      role: 'Heavy hitter',
      color: '#ff8171',
      hp: 48,
      mp: 12,
      art: [0, 111, 434, 486],
      skills: [
        ['Cleave', 'Slash', 0, 12],
        ['Sunder', 'Slash', 4, 19, 'expose'],
        ['War Cry', 'Buff', 5, 0, 'rally'],
      ],
    },
    {
      name: 'Knight',
      role: 'Tank',
      color: '#73beff',
      hp: 60,
      mp: 12,
      art: [434, 111, 437, 486],
      skills: [
        ['Shield Bash', 'Blunt', 0, 9],
        ['Intercept', 'Blunt', 3, 14, 'taunt'],
        ['Bulwark', 'Buff', 5, 0, 'ward'],
      ],
    },
    {
      name: 'Priest',
      role: 'Healer',
      color: '#ffdc7b',
      hp: 36,
      mp: 18,
      art: [876, 111, 405, 486],
      skills: [
        ['Smite', 'Light', 0, 9],
        ['Blessing', 'Heal', 5, 0, 'heal'],
        ['Sunburst', 'Light', 4, 17, 'drain'],
      ],
    },
    {
      name: 'Thief',
      role: 'Saboteur',
      color: '#78eda4',
      hp: 39,
      mp: 14,
      art: [1283, 111, 416, 486],
      skills: [
        ['Quick Stab', 'Dagger', 0, 11],
        ['Venom', 'Dagger', 4, 14, 'poison'],
        ['Nightfall', 'Dark', 4, 17, 'weaken'],
      ],
    },
    {
      name: 'Mage',
      role: 'Spellcaster',
      color: '#d19bff',
      hp: 33,
      mp: 18,
      art: [1718, 111, 454, 486],
      skills: [
        ['Arcane Bolt', 'Dark', 0, 11],
        ['Fireball', 'Fire', 5, 23, 'burn'],
        ['Frostbite', 'Ice', 4, 16, 'weaken'],
      ],
    },
  ];
  // Slot 3 always defends. The final two skills become available independently.
  const learned = [
    [
      ['Blood Edge', 'Slash', 6, 22, 'drain'],
      ['Earthsplitter', 'Blunt', 6, 24, 'weaken'],
    ],
    [
      ['Aegis Blow', 'Blunt', 6, 15, 'ward'],
      ['Judgment', 'Light', 5, 21, 'taunt'],
    ],
    [
      ['Starfall', 'Light', 6, 21, 'expose'],
      ['Sanctuary', 'Buff', 6, 0, 'ward'],
    ],
    [
      ['Backstab', 'Dagger', 5, 22, 'expose'],
      ['Black Lotus', 'Dark', 6, 18, 'poison'],
    ],
    [
      ['Thunderclap', 'Light', 5, 22, 'weaken'],
      ['Meteor', 'Fire', 7, 30, 'expose'],
    ],
  ];
  classes.forEach((c, id) => c.skills.push(['Defend', 'Guard', 0, 0, 'guard'], ...learned[id]));
  const stats = [
    { name: 'HP', desc: '+5 maximum HP', max: 5 },
    { name: 'MP', desc: '+2 maximum MP', max: 5 },
    { name: 'Power', desc: '+1 base damage', max: 4 },
    { name: 'Armor', desc: 'Take 1 less damage per hit', max: 3 },
  ];
  const statCost = (profile, idx) => 10 + 6 * (profile.stats[idx] || 0);
  const unlocks = [
    ['Heal weakest ally 9 HP.', 'Weaken by 35%.'],
    ['Shield all for 5.', 'Taunt and halve hit.'],
    ['Expose for +25%.', 'Shield all for 14.'],
    ['Expose for +25%.', 'Add 9 poison.'],
    ['Weaken by 35%.', 'Expose for +25%.'],
  ];
  const trees = classes.map((c, id) =>
    [1, 2, 4, 5, 4, 5].map((slot, i) => {
      const [name, type, mp, base, effect] = c.skills[slot];
      const unlock = i === 2 || i === 3;
      const upgrade = base
        ? '+' + (i < 2 ? 3 : 4) + ' base damage per rank.'
        : effect === 'rally'
          ? '+10% attack boost per rank.'
          : effect === 'ward'
            ? '+3 shield per hero per rank.'
            : '+3 healing per hero per rank.';
      return {
        name: name + (i >= 4 ? '+' : ''),
        desc: unlock
          ? mp + ' MP · ' + (base ? base + ' ' + type + '. ' : '') + unlocks[id][i - 2]
          : upgrade,
        max: unlock ? 1 : 2,
        cost: i < 2 ? 1 : i < 4 ? 2 : 3,
        requires: i < 2 ? [] : [i - 2],
        skill: slot,
      };
    }),
  );
  function actions(h) {
    if (!h) return [];
    const slots = [0, 1, 2, 3];
    if (h.nodes?.[2]) slots.push(4);
    if (h.nodes?.[3]) slots.push(5);
    return slots;
  }
  const weapons = [
    ['Iron Blade', 'Emberbrand'],
    ['War Hammer', 'Dawn Maul'],
    ['Pilgrim Staff', 'Sun Scepter'],
    ['Twin Knives', 'Nightfang'],
    ['Willow Wand', 'Star Rod'],
  ];
  const catalog = weapons.flatMap((pair, owner) =>
    pair.map((name, tier) => {
      const power = tier ? 4 : 2;
      return {
        id: 'w' + owner + (tier ? 'b' : 'a'),
        name,
        owner,
        power,
        price: tier ? 68 : 15,
        sell: tier ? 30 : 7,
        desc: '+' + power + ' Power for ' + classes[owner].name + '.',
      };
    }),
  );
  for (const [id, name, sell] of [
    ['amber', 'River Amber', 10],
    ['opal', 'Moon Opal', 16],
    ['ruby', 'Fire Ruby', 24],
    ['crown', 'Ancient Crown', 45],
  ])
    catalog.push({
      id,
      name,
      owner: null,
      price: sell * 2,
      sell,
      desc: 'Treasure worth ' + sell + ' gold.',
      power: 0,
    });
  const itemById = new Map(catalog.map((item) => [item.id, item]));
  const places = {
    battle: ['Battle', 'Defeat the patrol for gold and a new passive ability.'],
    treasure: ['Treasure Room', 'Beat the guards for loot and a relic that lasts this run.'],
    event: ['Event', 'Take a chance on a mystery. You might find help, trouble or a fight.'],
    fountain: ['Healing Fountain', 'Restore 60% HP and MP, even for fallen heroes. No fight or loot.'],
    hard: ['Hard Battle', 'Face an elite squad for extra gold and a rare passive ability.'],
    shop: ['Shop', 'Spend gold on supplies. You can leave without buying anything.'],
    boss: ['Boss', 'Defeat the Cinder Drake to clear the zone. Its weaknesses shift at half HP.'],
  };
  const foes = {
    slime: ['Moss Slime', ['Slash', 'Fire'], 'Blunt', 'Acid Rain', 'Slow'],
    bat: ['Duskwing', ['Dagger', 'Ice'], 'Dark', 'Sonic Wave', 'Hex'],
    knight: ['Hollow Knight', ['Blunt', 'Light'], 'Slash', 'Soul Rend', 'Frail'],
    wisp: ['Pyre Wisp', ['Dark', 'Dagger'], 'Fire', 'Flare', 'Hex'],
    mimic: ['King Mimic', ['Blunt', 'Fire'], 'Dagger', 'Gold Rush', 'Frail'],
    drake: ['Cinder Drake', ['Ice', 'Dagger'], 'Fire', 'Inferno', 'Frail'],
  };
  const stock = {
    potion: ['Potion', 'potion', 15, 'Restore 28 HP to one hero.'],
    ether: ['Ether', 'ether', 12, 'Restore 10 MP to one hero.'],
    wings: ['Sun Feather', 'star', 24, 'Revive one hero at half HP.'],
  };
  const rooms = [
    ['treasure', 'battle', 'hard'],
    ['event', 'hard', 'fountain'],
    ['shop', 'treasure', 'event'],
    ['hard', 'battle', 'shop'],
    ['fountain', 'hard', 'treasure'],
    ['boss'],
  ];
  const stories = [
    [
      'A coin in the dark',
      'A coin with two faces spins above a well. Catch it for 40 gold or suffer a curse that costs the party 8 HP.',
      'Catch the coin',
      'coin',
    ],
    [
      'The sleeping coffer',
      'A silver coffer snores in a pool of light. It might hold 35 gold and a potion, or a very hungry mimic.',
      'Open the coffer',
      'chest',
    ],
    [
      'Ashen altar',
      'A voice offers to sharpen every attack by 2 for this run. The price is 10 HP from each hero.',
      'Make the pact',
      'altar',
    ],
    [
      'An old pilgrim',
      'A pilgrim offers you a flask of starlight. Accept to restore all MP, or follow his lantern into battle for a rare reward.',
      'Follow the light',
      'pilgrim',
    ],
  ];
  const passives = [
    [
      ['Battleborn', 'armor', 3],
      ['Steel Edge', 'power', 4],
      ['Battle Lust', 'leech', 4],
    ],
    [
      ['Iron Will', 'armor', 4],
      ['Bastion', 'fortify', 5],
      ['Vanguard', 'vitality', 20],
    ],
    [
      ['Mercy', 'healing', 5],
      ['Holy Light', 'power', 4],
      ['Inner Peace', 'regen', 2],
    ],
    [
      ['Toxic Touch', 'toxic', 3],
      ['Keen Edge', 'power', 4],
      ['Night Blood', 'leech', 4],
    ],
    [
      ['Kindling', 'fire', 35],
      ['Star Power', 'power', 4],
      ['Mana Flow', 'regen', 2],
    ],
  ];
  const gear = [
    [
      ['Flamebrand', 'power', 5],
      ['Wolf Plate', 'armor', 4],
    ],
    [
      ['Tower Shield', 'fortify', 7],
      ['Iron Helm', 'armor', 5],
    ],
    [
      ['Sun Chalice', 'healing', 6],
      ['Moon Veil', 'regen', 3],
    ],
    [
      ['Adder Fang', 'toxic', 4],
      ['Leech Ring', 'leech', 5],
    ],
    [
      ['Ruby Wand', 'fire', 50],
      ['Oracle Orb', 'power', 5],
    ],
  ];
  const conditions = {
    guard: 'Guard',
    ward: 'Ward',
    rally: 'Power',
    taunt: 'Taunt',
    Frail: 'Frail',
    Hex: 'Hex',
    Slow: '−2 MP',
    poison: 'Poison',
    burn: 'Burn',
    expose: 'Exposed',
    weaken: 'Weak',
  };
  const choose = (a) => a[Math.floor(Math.random() * a.length)];
  // Decide the whole encounter at map creation. Opening a node never rerolls its occupants.
  function patrol(foe, type, floor) {
    if (!foe) return [];
    if (type === 'boss') return [foe];
    const pack = [foe];
    let pool = ['slime', 'bat', 'wisp', 'knight'];
    if (floor === 1 && type === 'treasure') pool = ['wisp', 'knight'];
    if (floor === 1 && type === 'battle') pool = ['slime', 'bat'];
    while (pack.length < (type === 'hard' ? 3 : 2))
      pack.push(choose(pool.filter((id) => !pack.includes(id))));
    return pack;
  }
  const gain = (h, stat, n) => {
    let before = h[stat];
    h[stat] = Math.max(0, Math.min(h['max' + stat], before + n));
    return h[stat] - before;
  };
  function values(profile) {
    const base = classes[profile.id];
    const [hp, mp, power, armor] = profile.stats;
    return [
      base.hp + hp * 5,
      base.mp + mp * 2,
      power + (itemById.get(profile.weapon)?.power || 0),
      armor,
    ];
  }
  // Profiles are permanent. Run heroes carry a copy of the last applied upgrades,
  // so reloading or swapping weapons cannot erase temporary perks or refill health.
  function syncHero(h, profile) {
    const old = h.stats || [0, 0, 0, 0];
    const ranks = profile.stats;
    const weaponBonus = (id) => itemById.get(id)?.power || 0;
    const hp = 5 * (ranks[0] - old[0]);
    const mp = 2 * (ranks[1] - old[1]);
    h.maxhp += hp;
    h.maxmp += mp;
    if (hp && h.hp) gain(h, 'hp', hp);
    if (mp) gain(h, 'mp', mp);
    h.power += ranks[2] - old[2] + weaponBonus(profile.weapon) - weaponBonus(h.weapon);
    h.armor += ranks[3] - old[3];
    h.level = profile.level;
    h.stats = [...ranks];
    h.nodes = [...profile.nodes];
    h.weapon = profile.weapon;
  }
  const natural = (n) => (Number.isSafeInteger(n) && n > 0 ? n : 0);
  const record = (value) => value && typeof value === 'object' && !Array.isArray(value);
  function lodge(data, g) {
    if (!record(data.lodge)) data.lodge = { gold: g ? 0 : data.wins ? 25 : 15 };
    const home = data.lodge;
    home.gold = natural(home.gold);
    if (!record(home.bag)) home.bag = {};
    for (const key of Object.keys(home.bag)) {
      if (!itemById.has(key) || !natural(home.bag[key])) delete home.bag[key];
    }
    if (!Array.isArray(home.heroes)) home.heroes = [];
    home.heroes.length = classes.length;
    for (let id = 0; id < classes.length; id++) {
      if (!record(home.heroes[id])) home.heroes[id] = {};
      const p = home.heroes[id];
      p.id = id;
      p.xp = natural(p.xp);
      p.ap = natural(p.ap);
      p.stats = stats.map((def, i) => Math.min(def.max, natural(p.stats?.[i])));
      p.nodes = trees[id].map((def, i) => Math.min(def.max, natural(p.nodes?.[i])));
      trees[id].forEach((def, i) => {
        if (def.requires.some((req) => !p.nodes[req])) p.nodes[i] = 0;
      });
      p.level = 1 + p.stats.reduce((sum, n) => sum + n, 0);
      if (itemById.get(p.weapon)?.owner !== id || !home.bag[p.weapon]) p.weapon = null;
    }
    if (g) {
      // The legacy altar choice gave the party two power without storing a flag.
      g.altar ??= g.heroes.some(
        (h) =>
          !h.stats &&
          h.power >
            h.perks.filter((perk) => perk.key === 'power').reduce((sum, perk) => sum + perk.n, 0),
      );
      for (const h of g.heroes) syncHero(h, home.heroes[h.id]);
      if (g.screen === 'reward' && !g.haul) awardHaul(g, home);
    }
    return home;
  }
  function spend(data, g, heroID, kind, idx) {
    const home = lodge(data, g);
    const p = home.heroes[heroID];
    if (!Number.isInteger(heroID) || !p || !Number.isInteger(idx))
      return 'Select a hero and an upgrade.';
    const isStat = kind === 'stats';
    const def = isStat ? stats[idx] : kind === 'nodes' ? trees[heroID][idx] : null;
    if (!def) return 'Select an upgrade.';
    if (p[kind][idx] >= def.max) return 'Already at maximum rank.';
    if (!isStat) {
      const missing = def.requires.find((i) => !p.nodes[i]);
      if (missing !== undefined) return 'Learn ' + trees[heroID][missing].name + ' first.';
    }
    const resource = isStat ? 'xp' : 'ap',
      cost = isStat ? statCost(p, idx) : def.cost;
    if (p[resource] < cost)
      return 'Need ' + (cost - p[resource]) + ' more ' + resource.toUpperCase() + '.';
    p[resource] -= cost;
    p[kind][idx]++;
    if (isStat) p.level++;
    const hero = g?.heroes.find((h) => h.id === heroID);
    if (hero) syncHero(hero, p);
    return '';
  }
  function trade(data, g, id, mode) {
    const item = itemById.get(id);
    if (!item) return 'Choose an item.';
    const home = lodge(data, g),
      purse = g || home;
    const count = home.bag[id] || 0;
    const owner = item.owner === null ? null : home.heroes[item.owner];
    const equipped = owner?.weapon === id;
    if (mode === 'buy') {
      if (purse.gold < item.price) return 'Not enough gold.';
      purse.gold -= item.price;
      home.bag[id] = count + 1;
    } else if (mode === 'sell') {
      if (!count) return 'You do not own this item.';
      if (equipped && count === 1) return 'Unequip this weapon before selling it.';
      purse.gold += item.sell;
      if (count === 1) delete home.bag[id];
      else home.bag[id] = count - 1;
    } else if (mode === 'equip' || mode === 'unequip') {
      if (!owner) return 'Treasures cannot be equipped.';
      if (!count) return 'You do not own this weapon.';
      if (mode === 'unequip' && !equipped) return 'This weapon is not equipped.';
      if (mode === 'equip' && equipped) return 'Already equipped.';
      owner.weapon = mode === 'equip' ? id : null;
      const hero = g?.heroes.find((h) => h.id === item.owner);
      if (hero) syncHero(hero, owner);
    } else return 'Choose a trade.';
    return '';
  }
  const start = (party, meta = {}) => {
    const heroes = party.map((id) => {
      const c = classes[id];
      return {
        id,
        hp: c.hp,
        maxhp: c.hp,
        mp: c.mp,
        maxmp: c.mp,
        buffs: {},
        perks: [],
        power: 0,
        armor: 0,
        regen: 0,
        healing: 0,
        fortify: 0,
        leech: 0,
        fire: 0,
        toxic: 0,
      };
    });
    if (meta.heirloom) {
      const hero = heroes.find((h) => h.id === meta.heirloom.id);
      if (hero) grant(hero, meta.heirloom.perk);
    }
    const grid = rooms.map((row, i) =>
      row.map((type, j) => {
        const foe =
          type === 'boss'
            ? 'drake'
            : type === 'hard'
              ? choose(['knight', 'mimic', 'wisp'])
              : ['battle', 'treasure'].includes(type)
                ? choose(i === 0 ? ['slime', 'bat'] : ['bat', 'slime', 'knight', 'wisp'])
                : null;
        return { type, foe, foes: patrol(foe, type, i + 1), i, j };
      }),
    );
    const home = lodge(meta);
    const carried = home.gold;
    home.gold = 0;
    for (const h of heroes) syncHero(h, home.heroes[h.id]);
    return {
      screen: 'map',
      altar: false,
      heroes,
      grid,
      path: [],
      gold: carried,
      items: { potion: meta.tonic ? 3 : 2, ether: meta.best >= 3 ? 1 : 0, wings: 1 },
      events: [],
      kills: 0,
      rounds: 0,
    };
  };
  const available = (g, node) =>
    node.i === g.path.length && (!node.i || node.i === 5 || Math.abs(g.path.at(-1) - node.j) <= 1);
  const room = (g) => g.grid[g.path.length - 1][g.path.at(-1)];
  // Enemy slots stay fixed even after a defeat so animations and turn previews never drift.
  function target(g, slot) {
    if (!Number.isInteger(slot) || !(g.enemies?.[slot - 4]?.hp > 0)) return false;
    g.target = slot;
    g.enemy = g.enemies[slot - 4];
    return true;
  }
  function restore(g) {
    if (!g) return g;
    // Preserve existing saves' encounters and turn queues, including old solo fights.
    for (const node of g.grid.flat()) node.foes ??= node.foe ? [node.foe] : [];
    if (!g.enemies && g.enemy) g.enemies = [g.enemy];
    if (g.enemies?.length) {
      // JSON duplicates the selected enemy. Reconnect it to the canonical array entry.
      const live = g.enemies.findIndex((enemy) => enemy.hp > 0);
      if (live >= 0) {
        if (!target(g, g.target)) target(g, live + 4);
      } else {
        g.target ??= 4;
        g.enemy = g.enemies[g.target - 4];
      }
    }
    return g;
  }
  const recover = (g, frac) =>
    g.heroes.forEach((h) => {
      gain(h, 'hp', Math.ceil(h.maxhp * frac));
      gain(h, 'mp', Math.ceil(h.maxmp * frac));
    });
  const availableStories = (g) => stories.map((_, i) => i).filter((i) => !g.events.includes(i));
  function enter(g, j) {
    const node = g.grid[g.path.length]?.[j];
    if (!node || !available(g, node)) return;
    g.path.push(j);
    const { type, foe } = node;
    g.screen = type;
    if (foe) fight(g, node.foes, type);
    if (type === 'fountain') recover(g, 0.6);
    if (type === 'event') g.events.push(choose(availableStories(g)));
  }
  function resolveEvent(g, yes) {
    const id = stories[g.events.at(-1)][3];
    g.screen = 'story';
    const cost = (n) =>
      g.heroes.forEach((h) => {
        if (h.hp) h.hp = Math.max(1, h.hp - n);
      });
    if (!yes) {
      if (id === 'pilgrim') {
        g.heroes.forEach((h) => (h.mp = h.maxmp));
        return (g.result = 'You share the flask. Everyone recovers all MP.');
      }
      return (g.result = 'You leave the mystery undisturbed. The path ahead is clear.');
    }
    if (id === 'altar') {
      cost(10);
      g.altar = true;
      g.heroes.forEach((h) => (h.power += 2));
      return (g.result = 'The altar flares red. Each hero loses up to 10 HP and gains +2 attack.');
    }
    if (id === 'coin') {
      if (Math.random() < 0.5) {
        g.gold += 40;
        return (g.result = 'The coin splits into a shower of gold. You gain 40 gold.');
      }
      cost(8);
      return (g.result = 'The coin crumbles to ash. Your party loses up to 8 HP each.');
    }
    if (id === 'chest' && Math.random() < 0.5) {
      g.gold += 35;
      g.items.potion++;
      return (g.result = 'You find a potion and 35 gold tucked beneath the velvet lining.');
    }
    fight(g, id === 'chest' ? ['mimic'] : ['knight', 'bat'], id === 'chest' ? 'treasure' : 'hard');
  }
  function fight(g, ids, type) {
    const floor = g.path.length,
      elite = type === 'hard',
      boss = type === 'boss';
    const hp = boss ? 385 : Math.round((73 + floor * 21) * (elite ? 1.42 : 1)),
      atk = boss ? 21 : Math.round((11 + floor * 2) * (elite ? 1.35 : 1));
    // Divide encounter health across the squad. Smaller foes hit hard enough that
    // choosing between the leader's weaknesses and removing a fast attacker matters.
    const shares = [
      null,
      [[1, 1]],
      [
        [0.54, 0.77],
        [0.4, 0.65],
      ],
      [
        [0.43, 0.66],
        [0.28, 0.5],
        [0.22, 0.45],
      ],
    ];
    g.enemies = ids.map((id, index) => {
      const [health, power] = shares[ids.length][index];
      const maxhp = Math.round(hp * health);
      return {
        id,
        type,
        hp: maxhp,
        maxhp,
        atk: Math.round(atk * power),
        buffs: {},
        enraged: false,
      };
    });
    g.screen = 'combat';
    target(g, 4);
    g.round = 1;
    g.log = '';
    g.rounds++;
    const shield = g.heroes.reduce((n, a) => n + a.fortify, 0);
    g.heroes.forEach((h) => {
      h.buffs = shield ? { ward: shield } : {};
    });
    g.order = order(g, 1);
    g.next = order(g, 2);
  }
  function order(g, r) {
    const actors = g.heroes.map((h, i) => i).filter((i) => g.heroes[i].hp > 0);
    // Rotating initiative keeps the faster party slot from always opening.
    for (let i = 0; i < (r - 1) % 4 && actors.length; i++) actors.push(actors.shift());
    // Insert from the back so an earlier enemy does not displace a later one's hero count.
    const positions = g.enemies.map((_, i) => ({
      slot: 4 + i,
      afterHeroes: Math.min(actors.length, r === 1 ? 4 - i : 1 + ((r + i) % 3)),
    }));
    positions.sort((a, b) => b.afterHeroes - a.afterHeroes);
    for (const { slot, afterHeroes } of positions)
      if (g.enemies[slot - 4].hp > 0) actors.splice(afterHeroes, 0, slot);
    return actors;
  }
  function areaAttack(g, slot) {
    const round = g.round + (g.order.includes(slot) ? 0 : 1);
    const elite = ['boss', 'hard'].includes(g.enemies[slot - 4].type);
    // Only one enemy per round can use a group attack. The leader goes first in elite fights.
    const cycle = Math.max(2, g.enemies.length);
    return (round - (elite ? 1 : 2) + cycle) % cycle === slot - 4;
  }
  function intent(g, slot = g.target) {
    const e = g.enemies[slot - 4];
    const round = g.round + (g.order.includes(slot) ? 0 : 1);
    const aoe = areaAttack(g, slot);
    const taunt = g.heroes.findIndex((h) => h.buffs.taunt && h.hp);
    // Intercept redirects exactly the first upcoming single strike in initiative order.
    const intercepted =
      taunt >= 0 && !aoe && [...g.order, ...g.next].find((id) => id >= 4 && !areaAttack(g, id)) === slot;
    const live = g.heroes.map((h, i) => i).filter((i) => g.heroes[i].hp);
    const victim = intercepted ? taunt : live[(round + g.path.length - 2 + slot - 4) % live.length];
    const damage = Math.ceil(
      e.atk * (aoe ? 0.63 : 1) * (e.buffs.weaken ? 0.65 : 1) * (e.enraged ? 1.2 : 1),
    );
    return {
      aoe,
      victim,
      damage,
      name: aoe ? foes[e.id][3] : 'Strike',
      status: aoe ? foes[e.id][4] : null,
    };
  }
  const weak = (e) => (e.enraged ? ['Slash', 'Light'] : foes[e.id][1]);
  const resist = (e) => (e.enraged ? 'Dark' : foes[e.id][2]);
  const current = (g) => g.heroes[g.order[0]];
  function skill(g, n) {
    const h = current(g),
      e = g.enemy;
    const [name, type, cost, base = 0, effect] = classes[h.id].skills[n];
    // Learned abilities are upgraded in nodes 4 and 5. Basic attack and Defend have no ranks.
    const rank = n === 0 || n === 3 ? 0 : h.nodes?.[n < 3 ? n - 1 : n] || 0;
    const extraDamage = rank * (n >= 4 ? 4 : 3);
    const rally = 35 + 10 * rank;
    const heal = 11 + h.healing + 3 * rank;
    const ward = (n === 4 ? 5 : n === 5 ? 14 : 10) + (base ? 0 : 3 * rank);
    const poison = n === 5 ? 9 : 7;
    const boosted = h.buffs.rally === 1 ? 35 : h.buffs.rally || 0; // Legacy saves used a boolean flag.
    const good = weak(e).includes(type),
      bad = resist(e) === type;
    const damage = base
      ? Math.round(
          (base + h.power + extraDamage) *
            (good ? 1.5 : bad ? 0.7 : 1) *
            (1 + boosted / 100) *
            (h.buffs.Hex ? 0.75 : 1) *
            (e.buffs.expose ? 1.25 : 1) *
            (type === 'Fire' ? 1 + h.fire / 100 : 1),
        )
      : 0;
    const tip =
      {
        expose: 'Expose for 25% more damage until this enemy acts.',
        rally: 'Boost the party’s next attacks by ' + rally + '%.',
        taunt: 'Draw the next single hit. Halve its damage.',
        ward: 'Give each hero ' + ward + ' shield for this fight.',
        heal: 'Heal the party for ' + heal + ' HP each.',
        drain: 'Heal the weakest living ally for ' + (9 + h.healing) + ' HP.',
        poison: 'Add ' + poison + ' poison for 3 enemy actions.',
        weaken: 'Weaken this enemy’s next attack by 35%.',
        burn: 'Deal 5 burn damage for 2 enemy actions.',
        guard: 'Halve the next hit. Recover 4 MP.',
      }[effect] || 'Recover 2 MP.';
    return { name, type, cost, damage, effect, tip, good, bad, rally, ward, heal, poison };
  }
  const advance = (g) => {
    g.order.shift();
    const living = (slot) => (slot >= 4 ? g.enemies[slot - 4] : g.heroes[slot]).hp > 0;
    g.order = g.order.filter(living);
    g.next = g.next.filter(living);
    if (!g.order.length) {
      g.round++;
      g.rounds++;
      g.order = g.next;
      g.next = order(g, g.round + 1);
    }
  };
  function endStep(g, e) {
    if (e.hp <= 0) {
      e.hp = 0;
      const next = g.enemies.findIndex((foe) => foe.hp > 0);
      if (next < 0) return 'won';
      if (e === g.enemy) target(g, 4 + next);
    }
    if (g.heroes.every((h) => h.hp === 0)) return 'lost';
    if (e.id === 'drake' && !e.enraged && e.hp <= e.maxhp / 2) {
      e.enraged = true;
      g.log = 'Enraged! Now weak to Slash & Light.';
    }
    advance(g);
    return 'next';
  }
  function act(g, n) {
    const h = current(g),
      e = g.enemy,
      b = e.buffs;
    if (!h || !h.hp || !actions(h).includes(n)) return;
    const s = skill(g, n);
    if (h.mp < s.cost) return;
    const fx = { source: g.order[0], hits: [], sound: 'hit', name: s.name, type: s.type };
    const heal = (ally, n) => {
      if (ally.hp) {
        let a = gain(ally, 'hp', n);
        if (a) fx.hits.push([g.heroes.indexOf(ally), '+' + a, 'heal']);
      }
    };
    gain(h, 'mp', s.cost ? -s.cost : n === 3 ? 4 : 2);
    if (s.damage) {
      e.hp -= s.damage;
      fx.hits.push([
        g.target,
        (s.good ? 'Weak! ' : s.bad ? 'Resist ' : '') + '−' + s.damage,
        s.good ? 'crit' : 'hurt',
      ]);
      if (h.leech) heal(h, h.leech);
      if (h.toxic) {
        b.poison = (b.poison || 0) + h.toxic;
        e.poisonTurns = 3;
      }
      delete h.buffs.rally;
      if (['Dark', 'Light', 'Fire', 'Ice'].includes(s.type)) fx.sound = 'magic';
    } else fx.sound = s.effect === 'heal' ? 'heal' : 'guard';
    switch (s.effect) {
      case 'expose':
        b.expose = 1;
        break;
      case 'rally':
        g.heroes.forEach((a, i) => {
          if (a.hp) {
            a.buffs.rally = s.rally;
            fx.hits.push([i, 'Power', 'buff']);
          }
        });
        break;
      case 'taunt':
        h.buffs.taunt = 1;
        break;
      case 'ward':
        g.heroes.forEach((a, i) => {
          if (a.hp) {
            a.buffs.ward = (a.buffs.ward || 0) + s.ward;
            fx.hits.push([i, '+' + s.ward, 'buff']);
          }
        });
        break;
      case 'heal':
        g.heroes.forEach((a) => heal(a, s.heal));
        break;
      case 'drain':
        heal(
          g.heroes.filter((a) => a.hp).sort((a, b) => a.hp / a.maxhp - b.hp / b.maxhp)[0],
          9 + h.healing,
        );
        break;
      case 'poison':
        b.poison = (b.poison || 0) + s.poison;
        e.poisonTurns = 3;
        break;
      case 'burn':
        b.burn = 5;
        e.burnTurns = 2;
        break;
      case 'weaken':
        b.weaken = 1;
        break;
      case 'guard':
        h.buffs.guard = 1;
        fx.hits.push([g.order[0], 'Guard', 'buff']);
        break;
    }
    endHero(g, h);
    g.log = classes[h.id].name + ' used ' + s.name + '.';
    fx.result = endStep(g, e);
    return fx;
  }
  function endHero(g, h) {
    if (h.regen) gain(h, 'mp', h.regen);
    delete h.buffs.Hex;
    delete h.buffs.Slow;
  }
  function enemyAct(g) {
    const slot = g.order[0];
    const e = g.enemies[slot - 4];
    if (!e?.hp) return;
    const b = e.buffs,
      move = intent(g, slot);
    const fx = { source: slot, hits: [], sound: 'hurt', name: move.name };
    const dot = (b.poison || 0) + (b.burn || 0);
    if (dot) {
      e.hp -= dot;
      fx.hits.push([slot, '−' + dot, 'dot']);
    }
    if (e.hp > 0) {
      g.heroes.forEach((h, i) => {
        if (!h.hp || (!move.aoe && i !== move.victim)) return;
        const a = h.buffs;
        const hit = Math.max(
          0,
          Math.ceil(move.damage * (a.guard || (!move.aoe && a.taunt) ? 0.5 : 1) * (a.Frail ? 1.25 : 1)) -
            h.armor,
        );
        const dealt = Math.max(0, hit - (a.ward || 0));
        if (a.ward) a.ward = Math.max(0, a.ward - hit);
        if (!a.ward) delete a.ward;
        delete a.guard;
        delete a.Frail;
        if (!move.aoe) delete a.taunt;
        gain(h, 'hp', -dealt);
        if (move.status && dealt && h.hp) {
          a[move.status] = 1;
          if (move.status === 'Slow') gain(h, 'mp', -2);
        }
        if (!h.hp) h.buffs = {};
        fx.hits.push([i, dealt ? '−' + dealt : 'Block', dealt ? 'hurt' : 'buff']);
      });
      g.log = foes[e.id][0] + ' used ' + move.name + '.';
    } else g.log = foes[e.id][0] + ' fell to lingering damage.';
    delete b.expose;
    delete b.weaken;
    if (b.poison && !--e.poisonTurns) delete b.poison;
    if (b.burn && !--e.burnTurns) delete b.burn;
    fx.result = endStep(g, e);
    return fx;
  }
  function canUse(g, key, h) {
    return (
      g.items[key] > 0 &&
      (key === 'wings' ? h.hp === 0 : h.hp > 0 && (key === 'ether' ? h.mp < h.maxmp : h.hp < h.maxhp))
    );
  }
  function use(g, key, i) {
    const h = g.heroes[i];
    if (!canUse(g, key, h)) return;
    g.items[key]--;
    const amount = gain(
      h,
      key === 'ether' ? 'mp' : 'hp',
      key === 'potion' ? 28 : key === 'ether' ? 10 : Math.ceil(h.maxhp / 2),
    );
    if (g.screen !== 'combat') return true;
    if (key === 'wings' && !g.next.includes(i)) g.next.push(i);
    g.log = stock[key][0] + ' restored ' + amount + (key === 'ether' ? ' MP.' : ' HP.');
    // Items are quick actions, limited by the supply in the bag.
    return {
      source: -1,
      hits: [[i, '+' + amount, 'heal']],
      sound: 'heal',
      name: stock[key][0],
      result: 'next',
    };
  }
  function perkText(type, n) {
    return {
      armor: 'Take ' + n + ' less damage per hit.',
      power: 'Deal +' + n + ' base damage with every attack.',
      leech: 'Recover ' + n + ' HP whenever you attack.',
      fortify: 'Give the party ' + n + ' shield at the start of battle.',
      vitality: 'Gain ' + n + ' maximum HP and heal ' + n + ' HP.',
      healing: 'Restore ' + n + ' more HP with healing spells.',
      regen: 'Recover ' + n + ' MP after each action.',
      toxic: 'Each attack adds ' + n + ' poison for 3 enemy actions.',
      fire: 'Increase Fire damage by ' + n + '%.',
    }[type];
  }
  function awardHaul(g, home) {
    const type = g.enemy.type;
    const boss = type === 'boss';
    const rare = boss || type === 'hard';
    const xp = boss ? 24 : rare ? 18 : 12;
    const ap = xp / 6;
    const owner = choose(g.heroes).id;
    const weapon = 'w' + owner + (rare || (type === 'treasure' && Math.random() < 0.4) ? 'b' : 'a');
    const treasure = boss ? 'crown' : rare ? 'ruby' : choose(['amber', 'opal']);
    const items = [weapon, treasure];
    if (home) {
      for (const h of g.heroes) {
        const profile = home.heroes[h.id];
        profile.xp += xp;
        profile.ap += ap;
      }
      for (const id of items) home.bag[id] = (home.bag[id] || 0) + 1;
    }
    g.haul = { xp, ap, items };
  }
  function reward(g, data) {
    if (g.screen === 'reward' || !g.enemy) return;
    const type = g.enemy.type,
      rare = ['hard', 'boss'].includes(type);
    g.heroes.forEach((h) => {
      h.buffs = {};
      if (!h.hp) h.hp = 1;
    });
    g.kills++;
    g.goldGain = rare ? 32 : 18;
    g.gold += g.goldGain;
    g.loot = g.heroes.map((h) => {
      const pool = (type === 'treasure' ? gear : passives)[h.id];
      const fresh = pool.filter(([name]) => !h.perks.some((p) => p.name === name));
      const [name, key, v] = choose(fresh.length ? fresh : pool);
      return {
        name,
        key,
        n: rare ? Math.ceil(v * 1.5) : v,
        kind: type === 'treasure' ? 'Equipment' : rare ? 'Rare passive' : 'Passive',
      };
    });
    g.screen = 'reward';
    if (data) lodge(data, g);
    else awardHaul(g);
  }
  function grant(h, perk) {
    const { key, n } = perk;
    h.perks.push(perk);
    if (key === 'vitality') {
      h.maxhp += n;
      h.hp += n;
    } else h[key] += n;
  }
  function claim(g, i) {
    if (i === -1) recover(g, 0.3);
    else grant(g.heroes[i], g.loot[i]);
    g.screen = g.enemy.type === 'boss' ? 'victory' : 'map';
    delete g.enemy;
    delete g.enemies;
    delete g.target;
    delete g.loot;
    delete g.haul;
  }
  return {
    classes,
    places,
    foes,
    stock,
    rooms,
    stories,
    conditions,
    lodge,
    values,
    trade,
    catalog,
    stats,
    statCost,
    trees,
    spend,
    actions,
    start,
    restore,
    target,
    enter,
    available,
    room,
    resolveEvent,
    intent,
    weak,
    resist,
    current,
    skill,
    act,
    enemyAct,
    canUse,
    use,
    perkText,
    reward,
    claim,
  };
})();
