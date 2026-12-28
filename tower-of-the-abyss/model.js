/* Spire of the Fallen Star (was Tales of the Abyss) • data and turn rules. All run state is JSON serializable. */
const DB = (() => {
  const classes = [
    {
      name: 'Warrior',
      hero: 'Kaito Homura',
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
      hero: 'Takeru Aoshiro',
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
      hero: 'Hikari Amane',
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
      hero: 'Ren Kazehaya',
      role: 'Rogue',
      color: '#78eda4',
      hp: 39,
      mp: 14,
      art: [1283, 111, 416, 486],
      skills: [
        ['Quick Stab', 'Piercing', 0, 11],
        ['Venom', 'Piercing', 4, 14, 'poison'],
        ['Nightfall', 'Dark', 4, 17, 'weaken'],
      ],
    },
    {
      name: 'Mage',
      hero: 'Shion Yozakura',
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
    {
      name: 'Saboteur',
      hero: 'Asagi Kurobane',
      role: 'Alchemist',
      color: '#50e8dc',
      hp: 40,
      mp: 16,
      skills: [
        ['Toxic Dart', 'Piercing', 0, 9, 'dart'],
        ['Venom Flask', 'Piercing', 4, 13, 'poison'],
        ['Fireburst', 'Fire', 4, 17, 'burn'],
      ],
    },
    // Inn recruits sit between two of the founding classes (parents).
    {
      name: 'Ronin',
      hero: 'Jin Kagerou',
      role: 'Wandering duelist',
      color: '#9aa8ff',
      hp: 42,
      mp: 14,
      parents: [0, 3],
      recruit: { cost: 6, unlock: 0 },
      skills: [
        ['Iaido', 'Slash', 0, 12],
        ['Mist Cut', 'Piercing', 4, 16, 'expose'],
        ['Moonlit Draw', 'Slash', 5, 21, 'drain'],
      ],
    },
    {
      name: 'Templar',
      hero: 'Tsubaki Hoshimori',
      role: 'Holy knight',
      color: '#ff9fb4',
      hp: 52,
      mp: 15,
      parents: [1, 2],
      recruit: { cost: 7, unlock: 1 },
      skills: [
        ['Holy Lance', 'Light', 0, 10],
        ['Sacred Aegis', 'Buff', 5, 0, 'ward'],
        ['Radiant Pillar', 'Light', 5, 18, 'taunt'],
      ],
    },
    {
      name: 'Spellblade',
      hero: 'Raiga Kurenai',
      role: 'Rune fighter',
      color: '#ff6a5c',
      hp: 41,
      mp: 16,
      parents: [0, 4],
      recruit: { cost: 8, unlock: 2 },
      skills: [
        ['Rune Slash', 'Slash', 0, 12],
        ['Flame Edge', 'Fire', 4, 18, 'burn'],
        ['Frost Edge', 'Ice', 4, 16, 'weaken'],
      ],
    },
    {
      name: 'Onmyoji',
      hero: 'Yuki Kitsunebi',
      role: 'Talisman mystic',
      color: '#a8e6ff',
      hp: 35,
      mp: 18,
      parents: [2, 4],
      recruit: { cost: 9, unlock: 3 },
      skills: [
        ['Talisman', 'Dark', 0, 10],
        ['Spirit Ward', 'Heal', 5, 0, 'heal'],
        ['Foxfire', 'Fire', 4, 18, 'burn'],
      ],
    },
  ];
  for (const c of classes) c.given = c.hero.split(' ')[0];
  // Slot 3 always defends. Training unlocks 4 and 5 independently.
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
      ['Backstab', 'Piercing', 5, 22, 'expose'],
      ['Black Lotus', 'Dark', 6, 18, 'poison'],
    ],
    [
      ['Thunderclap', 'Light', 5, 22, 'weaken'],
      ['Meteor', 'Fire', 7, 30, 'expose'],
    ],
    [
      ['Acid Mist', 'Dark', 5, 19, 'expose'],
      ['Flare Trap', 'Fire', 6, 22, 'weaken'],
    ],
    [
      ['Kagerou Flash', 'Slash', 6, 24, 'expose'],
      ['Thousand Petals', 'Piercing', 6, 20, 'poison'],
    ],
    [
      ['Judgment Lance', 'Light', 6, 22, 'weaken'],
      ['Sanctum', 'Buff', 6, 0, 'ward'],
    ],
    [
      ['Thunder Rune', 'Light', 6, 23, 'weaken'],
      ['Inferno Blade', 'Fire', 7, 29, 'burn'],
    ],
    [
      ['Shikigami', 'Dark', 6, 21, 'weaken'],
      ['Nine Flames', 'Fire', 7, 26, 'burn'],
    ],
  ];
  const strikes = [
    ['Slash', 'Piercing', 'Blunt'],
    ['Blunt'],
    ['Light', 'Blunt'],
    ['Piercing', 'Slash'],
    ['Dark', 'Fire', 'Ice'],
    ['Piercing', 'Fire'],
    ['Slash', 'Piercing'],
    ['Light', 'Blunt'],
    ['Slash', 'Fire', 'Ice'],
    ['Dark', 'Light', 'Fire'],
  ];
  const styles = (h) => strikes[h.id].slice();
  const signatures = [
    ['Second Wind', 'Heal', 3, 0, 'renew'],
    ['Shield Wall', 'Guard', 5, 0, 'cover'],
    ['Pray', 'Heal', 4, 0, 'pray'],
    ['Steal', 'Piercing', 2, 9, 'steal'],
    ['Mana Drain', 'Dark', 0, 8, 'mana'],
    ['Detonate', 'Fire', 4, 14, 'detonate'],
    ['Shadow Step', 'Piercing', 2, 10, 'steal'],
    ['Oath of Light', 'Heal', 4, 0, 'pray'],
    ['Rune Drain', 'Dark', 0, 9, 'mana'],
    ['Paper Barrier', 'Guard', 5, 0, 'cover'],
  ];
  // Each boss clear grants one choice per hero. Repeated choices strengthen the move.
  const champions = [
    [
      ['Whirlwind', 'Slash', 6, 22, 'all'],
      ['Heartseeker', 'Piercing', 5, 33, 'drain'],
      ['Shatter', 'Blunt', 5, 29, 'expose'],
    ],
    [
      ['Mass Provoke', 'Guard', 5, 0, 'provoke'],
      ['Iron Bastion', 'Guard', 4, 0, 'bastion'],
      ['Challenge', 'Blunt', 4, 29, 'challenge'],
    ],
    [
      ['Shield Spell', 'Buff', 5, 0, 'barrier'],
      ['Regen Spell', 'Heal', 6, 0, 'regen'],
      ['Cleanse', 'Heal', 4, 0, 'cleanse'],
    ],
    [
      ['Blade Rain', 'Piercing', 5, 20, 'all'],
      ['Nightshade', 'Dark', 5, 24, 'poison'],
      ['Shadow Cut', 'Slash', 4, 26, 'weaken'],
    ],
    [
      ['Firestorm', 'Fire', 7, 24, 'all'],
      ['Deep Freeze', 'Ice', 6, 37, 'weaken'],
      ['Thunder', 'Light', 5, 31, 'expose'],
    ],
    [
      ['Venom Storm', 'Piercing', 5, 13, 'cloud'],
      ['Chain Blast', 'Fire', 6, 24, 'all'],
      ['Black Powder', 'Dark', 5, 30, 'detonate'],
    ],
    [
      ['Hundred Cuts', 'Slash', 6, 21, 'all'],
      ['Crimson Moon', 'Slash', 5, 32, 'drain'],
      ['Wind Scar', 'Piercing', 5, 27, 'expose'],
    ],
    [
      ['Holy Bastion', 'Guard', 4, 0, 'bastion'],
      ['Blessed Shield', 'Buff', 5, 0, 'barrier'],
      ['Grand Cross', 'Light', 6, 24, 'all'],
    ],
    [
      ['Storm Blades', 'Light', 7, 23, 'all'],
      ['Glacier Edge', 'Ice', 6, 35, 'weaken'],
      ['Phoenix Slash', 'Fire', 6, 30, 'expose'],
    ],
    [
      ['Spirit Storm', 'Fire', 7, 23, 'all'],
      ['Renewal Rite', 'Heal', 6, 0, 'regen'],
      ['Purify', 'Heal', 4, 0, 'cleanse'],
    ],
  ];
  classes.forEach((c, id) =>
    c.skills.push(['Defend', 'Guard', 0, 0, 'guard'], ...learned[id], signatures[id], ...champions[id]),
  );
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
    ['Expose for +25%.', 'Weaken by 35%.'],
    ['Expose for +25%.', 'Add 9 poison.'],
    ['Weaken by 35%.', 'Shield all for 14.'],
    ['Weaken by 35%.', 'Burn for 2 actions.'],
    ['Weaken by 35%.', 'Burn for 2 actions.'],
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
    slots.push(6);
    h.champions?.forEach((rank, i) => {
      if (rank > 0) slots.push(7 + i);
    });
    return slots;
  }
  const weapons = [
    ['Iron Blade', 'Emberbrand'],
    ['War Hammer', 'Dawn Maul'],
    ['Pilgrim Staff', 'Sun Scepter'],
    ['Twin Knives', 'Nightfang'],
    ['Willow Wand', 'Star Rod'],
    ['Spark Kit', 'Blast Kit'],
    ['Drifter Katana', 'Kagerou Blade'],
    ['Chapel Lance', 'Camellia Spear'],
    ['Rune Sabre', 'Stormbrand'],
    ['Paper Charms', 'Fox Talismans'],
  ];
  const catalog = weapons.flatMap((pair, owner) =>
    pair.map((name, tier) => {
      const power = tier ? 4 : 2;
      return {
        id: 'w' + owner + (tier ? 'b' : 'a'),
        zone: 0,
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
      zone: 0,
      name,
      owner: null,
      price: sell * 2,
      sell,
      desc: 'Treasure worth ' + sell + ' gold.',
      power: 0,
    });
  // Merchant stock, rewards and inventory share these permanent item IDs.
  const regionalGoods = [
    [
      ['Thornblade', 'Root Maul', 'Bloom Staff', 'Briar Fangs', 'Vine Wand', 'Briar Kit', 'Thorn Katana', 'Briar Lance', 'Bramble Sabre', 'Leaf Charms'],
      ['Honey Amber', 'Jade Seed', 'Rose Crown'],
    ],
    [
      ['Icebrand', 'Glacier Maul', 'Snow Staff', 'Frost Fangs', 'Crystal Rod', 'Frost Kit', 'Rime Katana', 'Glacier Lance', 'Frost Sabre', 'Snow Charms'],
      ['Frost Pearl', 'Blue Geode', 'Ice Diadem'],
    ],
    [
      ['Riftblade', 'Void Hammer', 'Astral Staff', 'Moon Fangs', 'Nova Wand', 'Rift Kit', 'Eclipse Katana', 'Astral Lance', 'Nova Sabre', 'Star Charms'],
      ['Dark Prism', 'Star Glass', 'Eclipse Halo'],
    ],
    [
      ['Tidebrand', 'Coral Maul', 'Pearl Staff', 'Reef Fangs', 'Wave Wand', 'Brine Kit', 'Undertow Katana', 'Coral Lance', 'Tide Sabre', 'Shrine Charms'],
      ['Sea Pearl', 'Tide Jade', 'Mizuchi Scale'],
    ],
    [
      ['Thunderbrand', 'Storm Maul', 'Bolt Staff', 'Spark Fangs', 'Thunder Rod', 'Volt Kit', 'Raijin Katana', 'Storm Lance', 'Bolt Sabre', 'Thunder Charms'],
      ['Storm Glass', 'Oni Horn', 'Raikou Drum'],
    ],
    [
      ['Blossom Blade', 'Petal Maul', 'Sakura Staff', 'Fox Fangs', 'Spirit Wand', 'Lantern Kit', 'Sakura Katana', 'Petal Lance', 'Blossom Sabre', 'Kitsune Charms'],
      ['Ghost Petal', 'Fox Bell', 'Nine-Tail Fan'],
    ],
    [
      ['Abyssbrand', 'Doom Maul', 'Void Staff', 'Abyss Fangs', 'Oblivion Rod', 'Abyss Kit', 'Abyss Katana', 'Doom Lance', 'Void Sabre', 'Abyss Charms'],
      ['Abyss Pearl', 'Void Crown', 'Sovereign Heart'],
    ],
  ];
  regionalGoods.forEach(([gear, treasure], index) => {
    const zone = index + 1;
    const power = 4 + zone;
    const price = 68 + zone * 24;
    gear.forEach((name, owner) =>
      catalog.push({
        id: 'z' + zone + 'w' + owner,
        zone,
        name,
        owner,
        power,
        price,
        sell: Math.floor(price * 0.4),
        desc: '+' + power + ' Power for ' + classes[owner].name + '.',
      }),
    );
    treasure.forEach((name, rank) => {
      const sell = [12, 24, 45][rank] + [5, 8, 15][rank] * zone;
      catalog.push({
        id: 'z' + zone + 't' + rank,
        zone,
        name,
        owner: null,
        power: 0,
        price: sell * 2,
        sell,
        desc: 'Treasure worth ' + sell + ' gold.',
      });
    });
  });
  // Every advanced weapon has an inn-only alternative that trades one point
  // of power for one armor. They use the same equip, sell and save paths.
  const wardedNames = [
    ['Hearthsteel', 'Bell Hammer', 'Oath Staff', 'Fox Knives', 'Wisp Wand', 'Brass Kit', 'Hearth Katana', 'Oath Lance', 'Ember Sabre', 'Hearth Charms'],
    ['Oakheart', 'Moss Maul', 'Ash Staff', 'Hedge Fangs', 'Fern Wand', 'Bark Kit', 'Oak Katana', 'Moss Lance', 'Fern Sabre', 'Bark Charms'],
    ['Icebound', 'Hail Maul', 'Rime Staff', 'Sleet Fangs', 'Polar Rod', 'Snow Kit', 'Hail Katana', 'Sleet Lance', 'Polar Sabre', 'Hail Charms'],
    ['Veilblade', 'Star Maul', 'Dusk Staff', 'Void Fangs', 'Dawn Rod', 'Shade Kit', 'Veil Katana', 'Dusk Lance', 'Shade Sabre', 'Veil Charms'],
    ['Shellguard', 'Clam Maul', 'Kelp Staff', 'Gill Fangs', 'Foam Rod', 'Salt Kit', 'Shell Katana', 'Kelp Lance', 'Foam Sabre', 'Salt Charms'],
    ['Stormward', 'Gale Maul', 'Cloud Staff', 'Gust Fangs', 'Static Rod', 'Fuse Kit', 'Gale Katana', 'Cloud Lance', 'Gust Sabre', 'Static Charms'],
    ['Lanternguard', 'Willow Maul', 'Incense Staff', 'Moth Fangs', 'Wisp Rod', 'Ash Kit', 'Willow Katana', 'Incense Lance', 'Moth Sabre', 'Wisp Charms'],
    ['Nightward', 'Chain Maul', 'Hollow Staff', 'Grave Fangs', 'Umbra Rod', 'Ruin Kit', 'Chain Katana', 'Hollow Lance', 'Umbra Sabre', 'Grave Charms'],
  ];
  wardedNames.forEach((row, zone) =>
    row.forEach((name, owner) => {
      const base = zone ? 'z' + zone + 'w' + owner : 'w' + owner + 'b';
      const power = 3 + zone;
      const price = 48 + 20 * zone;
      catalog.push({
        id: 'guard' + base,
        base,
        owner,
        zone,
        name,
        power,
        armor: 1,
        price,
        sell: Math.floor(price * 0.4),
        desc: '+' + power + ' Power and +1 armor for ' + classes[owner].name + '.',
      });
    }),
  );
  const itemById = new Map(catalog.map((item) => [item.id, item]));
  const places = {
    battle: ['Battle', 'Defeat the patrol for gold and a new passive ability.'],
    treasure: ['Treasure Room', 'Beat the guards for loot and a relic that lasts this run.'],
    event: ['Event', 'Take a chance on a mystery. You might find help, trouble or a fight.'],
    fountain: ['Campfire', 'Rest to restore 60% HP and MP, train for +1 attack, or forge your trinkets. Change formation here too.'],
    hard: ['Hard Battle', 'Face an elite squad for extra gold and a rare passive ability.'],
    shop: ['Evil shop', 'Buy supplies or trade power for a curse at the Blood Moon Bazaar.'],
    boss: ['Boss', 'Clear the floor to level up every hero and earn crystals.'],
  };
  const foes = {
    slime: ['Moss Slime', ['Slash', 'Fire'], 'Blunt', 'Acid Rain', 'Slow'],
    bat: ['Duskwing', ['Piercing', 'Ice'], 'Dark', 'Sonic Wave', 'Hex'],
    knight: ['Hollow Knight', ['Blunt', 'Light'], 'Slash', 'Soul Rend', 'Frail'],
    wisp: ['Pyre Wisp', ['Dark', 'Piercing'], 'Fire', 'Flare', 'Hex'],
    mimic: ['King Mimic', ['Blunt', 'Fire'], 'Piercing', 'Gold Rush', 'Frail'],
    drake: ['Cinder Drake', ['Ice', 'Piercing'], 'Fire', 'Inferno', 'Frail'],
    cap: ['Sporecap', ['Fire', 'Slash'], 'Dark', 'Spore Cloud', 'Hex'],
    hornet: ['Thorn Wasp', ['Piercing', 'Ice'], 'Blunt', 'Needle Rain', 'Frail'],
    boar: ['Briar Boar', ['Blunt', 'Light'], 'Piercing', 'Stampede', 'Slow'],
    regent: ['Thorn Regent', ['Fire', 'Piercing'], 'Dark', 'Briar Storm', 'Hex'],
    wolf: ['Rime Wolf', ['Fire', 'Slash'], 'Ice', 'Frozen Howl', 'Frail'],
    owl: ['Ice Owl', ['Piercing', 'Dark'], 'Ice', 'Snow Blind', 'Hex'],
    guard: ['Glacier Guard', ['Blunt', 'Light'], 'Slash', 'Cold Snap', 'Slow'],
    titan: ['Frost Titan', ['Fire', 'Blunt'], 'Ice', 'Whiteout', 'Slow'],
    shade: ['Dusk Shade', ['Light', 'Blunt'], 'Dark', 'Dusk Veil', 'Hex'],
    eye: ['Rift Eye', ['Piercing', 'Fire'], 'Light', 'Rift Pulse', 'Slow'],
    hound: ['Void Hound', ['Slash', 'Ice'], 'Fire', 'Void Cry', 'Frail'],
    seraph: ['Void Seraph', ['Light', 'Ice'], 'Dark', 'Starfall Rift', 'Frail'],
    crab: ['Reef Crab', ['Blunt', 'Light'], 'Slash', 'Tidal Pinch', 'Frail'],
    monk: ['Drowned Monk', ['Light', 'Fire'], 'Dark', 'Undertow', 'Slow'],
    jelly: ['Lantern Jelly', ['Piercing', 'Slash'], 'Ice', 'Static Bloom', 'Hex'],
    mizuchi: ['Mizuchi', ['Light', 'Blunt'], 'Ice', 'Tidal Wrath', 'Slow'],
    hawk: ['Storm Hawk', ['Piercing', 'Ice'], 'Light', 'Gale Dive', 'Frail'],
    brute: ['Oni Brute', ['Light', 'Piercing'], 'Blunt', 'Club Quake', 'Slow'],
    spark: ['Spark Wisp', ['Ice', 'Dark'], 'Fire', 'Chain Spark', 'Hex'],
    raikou: ['Raikou', ['Ice', 'Piercing'], 'Light', 'Thunder God', 'Frail'],
    lantern: ['Paper Lantern', ['Ice', 'Slash'], 'Fire', 'Will-o-Burn', 'Hex'],
    samurai: ['Bone Samurai', ['Blunt', 'Light'], 'Slash', 'Grave Iai', 'Frail'],
    fox: ['Fox Spirit', ['Light', 'Piercing'], 'Dark', 'Fox Haze', 'Slow'],
    kuzunoha: ['Kuzunoha', ['Light', 'Ice'], 'Fire', 'Nine Tails', 'Hex'],
    voidknight: ['Void Knight', ['Light', 'Blunt'], 'Dark', 'Oblivion Cut', 'Frail'],
    maw: ['Abyss Maw', ['Fire', 'Light'], 'Piercing', 'Devour', 'Slow'],
    wraith: ['Chained Wraith', ['Light', 'Fire'], 'Ice', 'Soul Chains', 'Hex'],
    sovereign: ['Abyss Sovereign', ['Light', 'Slash'], 'Dark', 'Abyssal Ruin', 'Frail'],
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
  // The selected realm is copied to the run. Reopening a save never rerolls its grid.
  // The weak/resist fields describe each boss's second phase. Opening traits live in foes.
  const zones = [
    {
      name: 'Ember Keep',
      boss: 'drake',
      foes: ['slime', 'bat', 'knight', 'wisp', 'mimic'],
      hp: 1,
      atk: 1,
      armor: 0,
      gold: 18,
      xp: 12,
      ap: 2,
      rooms,
      phase: 'Deals 20% more damage.',
      weak: ['Slash', 'Light'],
      resist: 'Dark',
    },
    {
      name: 'Briar Hollow',
      boss: 'regent',
      foes: ['cap', 'hornet', 'boar'],
      hp: 1.26,
      atk: 1.17,
      armor: 1,
      gold: 24,
      xp: 16,
      ap: 3,
      phase: 'Regrows 8 HP after each attack.',
      weak: ['Slash', 'Blunt'],
      resist: 'Ice',
      rooms: [
        ['hard', 'battle', 'treasure'],
        ['fountain', 'event', 'hard'],
        ['treasure', 'shop', 'battle'],
        ['hard', 'event', 'fountain'],
        ['shop', 'treasure', 'hard'],
        ['boss'],
      ],
    },
    {
      name: 'Rimevault',
      boss: 'titan',
      foes: ['wolf', 'owl', 'guard'],
      hp: 1.53,
      atk: 1.33,
      armor: 2,
      gold: 30,
      xp: 20,
      ap: 4,
      phase: 'Gains 3 more armor.',
      weak: ['Dark', 'Light'],
      resist: 'Slash',
      rooms: [
        ['treasure', 'battle', 'hard'],
        ['shop', 'hard', 'event'],
        ['battle', 'fountain', 'treasure'],
        ['event', 'treasure', 'hard'],
        ['hard', 'shop', 'fountain'],
        ['boss'],
      ],
    },
    {
      name: 'Eclipse Spire',
      boss: 'seraph',
      foes: ['shade', 'eye', 'hound'],
      hp: 1.8,
      atk: 1.55,
      armor: 3,
      gold: 36,
      xp: 24,
      ap: 5,
      phase: 'Hits the entire party every turn.',
      weak: ['Slash', 'Piercing'],
      resist: 'Light',
      rooms: [
        ['hard', 'battle', 'treasure'],
        ['event', 'treasure', 'shop'],
        ['hard', 'battle', 'fountain'],
        ['shop', 'hard', 'event'],
        ['fountain', 'treasure', 'hard'],
        ['boss'],
      ],
    },
    {
      name: 'Drowned Shrine',
      boss: 'mizuchi',
      title: 'Tide Serpent',
      foes: ['crab', 'monk', 'jelly'],
      hp: 1.96,
      atk: 1.63,
      armor: 4,
      gold: 42,
      xp: 28,
      ap: 6,
      phase: 'Regrows 12 HP after each attack.',
      rage: { regrow: 12 },
      weak: ['Light', 'Piercing'],
      resist: 'Ice',
      rooms: [
        ['hard', 'battle', 'treasure'],
        ['fountain', 'hard', 'event'],
        ['treasure', 'battle', 'shop'],
        ['hard', 'fountain', 'event'],
        ['shop', 'hard', 'treasure'],
        ['boss'],
      ],
    },
    {
      name: 'Thunder Crags',
      boss: 'raikou',
      title: 'Storm Oni',
      foes: ['hawk', 'brute', 'spark'],
      hp: 2.12,
      atk: 1.71,
      armor: 5,
      gold: 48,
      xp: 32,
      ap: 7,
      phase: 'Deals 25% more damage.',
      rage: { dmg: 1.25 },
      weak: ['Ice', 'Dark'],
      resist: 'Light',
      rooms: [
        ['treasure', 'battle', 'hard'],
        ['event', 'shop', 'hard'],
        ['battle', 'hard', 'fountain'],
        ['treasure', 'event', 'hard'],
        ['fountain', 'shop', 'hard'],
        ['boss'],
      ],
    },
    {
      name: 'Ghost Sakura',
      boss: 'kuzunoha',
      title: 'Nine-Tailed Fox',
      foes: ['lantern', 'samurai', 'fox'],
      hp: 2.28,
      atk: 1.79,
      armor: 6,
      gold: 54,
      xp: 36,
      ap: 8,
      phase: 'Gains 3 armor and regrows 10 HP after each attack.',
      rage: { armor: 3, regrow: 10 },
      weak: ['Light', 'Blunt'],
      resist: 'Fire',
      rooms: [
        ['hard', 'battle', 'treasure'],
        ['hard', 'event', 'fountain'],
        ['shop', 'battle', 'hard'],
        ['event', 'hard', 'treasure'],
        ['hard', 'fountain', 'shop'],
        ['boss'],
      ],
    },
    {
      name: 'Abyssal Throne',
      boss: 'sovereign',
      title: 'Ruler of the Abyss',
      foes: ['voidknight', 'maw', 'wraith'],
      hp: 2.36,
      atk: 1.86,
      armor: 7,
      gold: 64,
      xp: 42,
      ap: 9,
      phase: 'Hits the entire party every turn.',
      rage: { area: true },
      weak: ['Light', 'Fire'],
      resist: 'Dark',
      rooms: [
        ['treasure', 'battle', 'hard'],
        ['event', 'hard', 'shop'],
        ['hard', 'treasure', 'fountain'],
        ['shop', 'hard', 'event'],
        ['fountain', 'hard', 'treasure'],
        ['boss'],
      ],
    },
  ];
  const zoneId = (value) => (Number.isInteger(value) && zones[value] ? value : 0);
  const bossTraits = new Map(zones.map((zone) => [zone.boss, zone]));
  const stories = [
    [
      'A coin in the dark',
      'A coin with two faces spins above a well. Catch it for 40 gold or suffer a curse that costs the party 8 HP.',
      'Catch the coin',
      'coin',
    ],
    [
      'The sleeping coffer',
      'A silver coffer snores in a pool of light. It might hold 35 gold and a potion, or wake a very hungry guardian.',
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
      'Drink the flask',
    ],
    [
      'A wounded climber',
      'A climber from another party lies against the wall, clutching his side. Share a potion, or take his pack and leave him to the tower.',
      'Share a potion',
      'wounded',
      'Take his pack',
    ],
    [
      'Mirror of the keeper',
      'A black mirror shows this realm’s keeper, waiting. Gaze into it to learn the keeper’s weaknesses, at the cost of 6 HP from each hero.',
      'Gaze into it',
      'mirror',
    ],
    [
      'The rope bridge',
      'A bridge of frayed rope spans a chasm. Cross together and risk a fall for the gold on the far side, or pay the ferryman 15 gold.',
      'Cross together',
      'bridge',
      'Pay the ferryman',
    ],
    [
      'The weeping blade',
      'A sword in the stone weeps black tears. Whoever draws it gains +4 attack for this run, and loses a fifth of their max HP.',
      'Draw the blade',
      'blade',
    ],
    [
      'A shrine to the lost',
      'Names are carved into a quiet shrine. Leave 20 gold to rest here and recover 40% HP and MP, or read the names and walk on.',
      'Leave an offering',
      'shrine',
      'Read the names',
    ],
    [
      'The dice of the deep',
      'A grinning merchant rattles bone dice. Bet 20 gold: double sixes pay 50, anything else and he keeps it. Odds look even.',
      'Bet 20 gold',
      'dice',
      'Decline',
    ],
  ];
  // A hero's own quest: three scenes after boss wins (1, 3 and 5 realms
  // cleared, with that hero standing), then a perk for every later climb.
  const quests = [
    ['Homura’s Oath', 'power', 3, '+3 attack'],
    ['Aoshiro Wall', 'armor', 3, '+3 armor'],
    ['Amane Grace', 'healing', 4, '+4 healing'],
    ['Kazehaya Step', 'power', 2, '+2 attack and +2 armor', 'armor', 2],
    ['Yozakura Bloom', 'focus', 10, '+10 max MP'],
    ['Kurobane Venom', 'toxic', 3, '+3 poison on every dose'],
  ];
  const QUEST_AT = [1, 3, 5];
  const FRAGMENTS = 8;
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
    [
      ['Catalyst', 'toxic', 3],
      ['Volatile Mix', 'fire', 35],
      ['Quick Fuse', 'power', 4],
    ],
  ];
  // Recruits blend the passive pools of the two classes they sit between.
  for (const c of classes.slice(passives.length))
    passives.push([passives[c.parents[0]][0], passives[c.parents[1]][1], passives[c.parents[0]][2]]);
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
    [
      ['Viper Flask', 'toxic', 4],
      ['Ember Pouch', 'fire', 50],
    ],
  ];
  for (const c of classes.slice(gear.length)) gear.push([gear[c.parents[0]][0], gear[c.parents[1]][1]]);
  // Columns follow the same class order as the skill list. A key identifies
  // the underlying effect, even if a treasure and a passive have different names.
  function addCards(deck, key, amount, names) {
    names.forEach((name, id) => deck[id].push([name, key, amount]));
    for (let id = names.length; id < classes.length; id++)
      deck[id].push([names[classes[id].parents[id % 2]], key, amount]);
  }
  addCards(passives, 'exploit', 6, [
    'Fault Line',
    'Breach',
    'Revelation',
    'Soft Spot',
    'True Sight',
    'Assay',
  ]);
  addCards(passives, 'opener', 6, [
    'First Strike',
    'Vanguard Rush',
    'Daybreak',
    'Ambush',
    'First Spark',
    'Short Fuse',
  ]);
  addCards(passives, 'finisher', 7, [
    'Last Cut',
    'Final Blow',
    'Last Rites',
    'Cull',
    'Eventide',
    'Flashpoint',
  ]);
  addCards(passives, 'focus', 6, [
    'Inner Flame',
    'Deep Oath',
    'Still Waters',
    'Clear Mind',
    'Star Well',
    'Blue Serum',
  ]);
  addCards(passives, 'recover', 10, [
    'Catch Breath',
    'Entrench',
    'Haven',
    'Lay Low',
    'Meditation',
    'First Aid',
  ]);
  addCards(passives, 'resolve', 4, [
    'Defiance',
    'Hold Fast',
    'Sanctum',
    'Evasion',
    'Mistform',
    'Iron Skin',
  ]);
  addCards(passives, 'counterguard', 7, [
    'Brace',
    'Rampart',
    'Halo',
    'Smoke Screen',
    'Spellguard',
    'Stone Balm',
  ]);
  addCards(passives, 'hunter', 8, [
    'Giant Slayer',
    'Oathbound',
    'Exorcist',
    'Kingsbane',
    'Eclipse',
    'Siegecraft',
  ]);
  const specialties = [
    [
      ['Honed Steel', 'slash', 30],
      ['Battle Hymn', 'rally', 15],
      ['Split Armor', 'exposed', 8],
    ],
    [
      ['Heavy Hand', 'blunt', 30],
      ['Iron Ring', 'bulwark', 4],
      ['Field Medic', 'elixir', 14],
    ],
    [
      ['Radiance', 'light', 30],
      ['Devotion', 'prayer', 2],
      ['Holy Water', 'elixir', 14],
    ],
    [
      ['Needle Point', 'piercing', 30],
      ['Light Fingers', 'theft', 8],
      ['Shadow Dance', 'dark', 30],
    ],
    [
      ['Wintertide', 'ice', 35],
      ['Night Sky', 'dark', 30],
      ['Wildfire', 'burn', 4],
    ],
    [
      ['Steel Tip', 'piercing', 30],
      ['Toxic Shock', 'venom', 6],
      ['Slow Burn', 'burn', 4],
    ],
  ];
  specialties.forEach((cards, id) => passives[id].push(...cards));
  for (let id = specialties.length; id < classes.length; id++) {
    const [a, b] = classes[id].parents;
    passives[id].push(specialties[a][0], specialties[b][0], specialties[b][2]);
  }
  addCards(gear, 'startWard', 12, [
    'Lion Crest',
    'Gate Key',
    'Ivory Seal',
    'Black Cloak',
    'Star Mirror',
    'Glass Plate',
  ]);
  addCards(gear, 'mending', 9, [
    'Red Banner',
    'Oak Sigil',
    'Dawn Bell',
    'Jade Pin',
    'Moonstone',
    'Life Flask',
  ]);
  addCards(gear, 'edge', 5, [
    'Rune Edge',
    'King’s Maul',
    'Sun Rod',
    'Dusk Blade',
    'Spell Prism',
    'Spark Coil',
  ]);
  addCards(gear, 'mantle', 5, [
    'Bear Pelt',
    'Iron Cape',
    'Silk Robe',
    'Crow Mantle',
    'Astral Veil',
    'Lead Apron',
  ]);
  addCards(gear, 'sight', 9, [
    'Hawk Eye',
    'Falcon Visor',
    'Sun Lens',
    'Glass Eye',
    'Seer Stone',
    'Brass Scope',
  ]);
  addCards(gear, 'recharge', 3, [
    'Sage Ring',
    'Azure Crest',
    'Tide Pearl',
    'Blue Thread',
    'Rune Loop',
    'Mana Cell',
  ]);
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
    chill: 'Chill',
    weaken: 'Weak',
    regen: 'Regen',
    provoke: 'Provoke',
    challenge: 'Challenge',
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
      armor + (itemById.get(profile.weapon)?.armor || 0),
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
    h.armor +=
      ranks[3] -
      old[3] +
      (itemById.get(profile.weapon)?.armor || 0) -
      (itemById.get(h.weapon)?.armor || 0);
    h.level = profile.level + (h.towerLevels || 0);
    h.stats = [...ranks];
    h.nodes = [...profile.nodes];
    h.weapon = profile.weapon;
  }
  const natural = (n) => (Number.isSafeInteger(n) && n > 0 ? n : 0);
  const record = (value) => value && typeof value === 'object' && !Array.isArray(value);
  const saveFor = new WeakMap();
  const unlocked = (data, id) =>
    id < 5 || (id === 5 ? data?.saboteur === true : Array.isArray(data?.recruits) && data.recruits.includes(id));
  function refresh(g) {
    if (!g || typeof Traders === 'undefined' || !Traders.bonuses) return;
    const keys = [
      'power',
      'armor',
      'healing',
      'regen',
      'leech',
      'fortify',
      'toxic',
      'fire',
      'ice',
      'dark',
      'flame',
      'scorch',
      'frost',
      'sunder',
      'sap',
      'valor',
      'mend',
      'goad',
      'hexed',
      'frail',
    ];
    for (const h of g.heroes) {
      const bonus = Traders.bonuses(h) || {};
      const old = h.traderBonus || {};
      for (const key of keys) h[key] = (h[key] || 0) + (bonus[key] || 0) - (old[key] || 0);
      h.traderBonus = { ...bonus };
    }
  }
  function lodge(data, g) {
    data.crystals = natural(data.crystals);
    data.poisonKills = natural(data.poisonKills);
    data.recruits = Array.isArray(data.recruits)
      ? [...new Set(data.recruits.filter((id) => classes[id]?.recruit))]
      : [];
    data.highest = Math.min(3, Math.max(natural(data.highest), g?.floor || 1));
    // Older saves start their bestiary with the foes of every realm already cleared.
    if (!record(data.bestiary)) {
      data.bestiary = {};
      zones.forEach((z, i) => {
        if (natural(data.clears?.[i]) > 0)
          for (const id of [...z.foes, z.boss]) data.bestiary[id] = [...(foes[id]?.[1] || [])];
      });
    }
    if (!record(data.lodge)) data.lodge = { gold: g ? 0 : data.wins ? 25 : 15 };
    const home = data.lodge;
    if (!Number.isSafeInteger(home.marketSeed)) home.marketSeed = Math.floor(Math.random() * 4294967296);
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
      saveFor.set(g, data);
      // The legacy altar choice gave the party two power without storing a flag.
      g.altar ??= g.heroes.some(
        (h) =>
          !h.stats &&
          h.power >
            h.perks.filter((perk) => perk.key === 'power').reduce((sum, perk) => sum + perk.n, 0),
      );
      for (const h of g.heroes) syncHero(h, home.heroes[h.id]);
      refresh(g);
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
  // Roll a stable order for each shelf and take a moving window from it.
  // Advancing a room changes the featured classes without menu rerolls.
  function innStock(data, g, zone) {
    const home = data.lodge || lodge(data, g);
    const day = natural(data.runs) * 19 + (g ? (g.floor - 1) * 6 + g.path.length : -1);
    let seed = (home.marketSeed + (zone + 1) * 2654435761) >>> 0;
    function rotation(options) {
      for (let i = options.length - 1; i > 0; i--) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        const j = Math.floor((seed / 4294967296) * (i + 1));
        [options[i], options[j]] = [options[j], options[i]];
      }
      const start = (day + options.length) % options.length;
      return options.slice(start).concat(options.slice(0, start));
    }
    const goods = catalog.filter((o) => o.zone === zone);
    const deals = rotation(goods.filter((o) => o.base && unlocked(data, o.owner))).slice(0, 2);
    const staples = goods.filter(
      (o) =>
        o.owner !== null &&
        !o.base &&
        (zone || o.id.endsWith('a') || !deals.some((d) => d.base === o.id)),
    );
    const treasure = rotation(goods.filter((o) => o.owner === null)).slice(0, -1);
    return [...staples, ...deals, ...treasure];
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
  function buildGrid(zoneIndex) {
    const zone = zoneId(zoneIndex);
    const realm = zones[zone];
    return realm.rooms.map((row, i) =>
      row.map((type, j) => {
        if (zone) {
          let pack = [];
          if (type === 'boss') pack = [realm.boss];
          if (type === 'battle' && i === 0) pack = realm.foes.slice(0, 2);
          else if (['hard', 'battle', 'treasure'].includes(type)) {
            const pool = [...realm.foes];
            const count = type === 'hard' ? 3 : 2;
            // The third species guards the loot. The remaining positions vary each run.
            if (type === 'treasure') pack.push(pool.pop());
            while (pack.length < count)
              pack.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
          }
          return { type, foe: pack[0] || null, foes: pack, i, j };
        }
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
        champions: [0, 0, 0],
        towerLevels: 0,
      };
    });
    if (meta.heirloom) {
      const hero = heroes.find((h) => h.id === meta.heirloom.id);
      if (hero) grant(hero, meta.heirloom.perk);
    }
    const zone = zoneId(meta.zone);
    const grid = buildGrid(zone);
    const home = lodge(meta);
    for (const h of heroes) syncHero(h, home.heroes[h.id]);
    for (const h of heroes) if (natural(meta.quests?.[h.id]) >= 3) questPerk(h);
    const g = {
      screen: 'map',
      zone,
      floor: 1,
      poisonKills: 0,
      bankedPoison: 0,
      altar: false,
      heroes,
      grid,
      path: [],
      gold: meta.wins ? 25 : 15,
      items: { potion: meta.tonic ? 3 : 2, ether: meta.best >= 3 ? 1 : 0, wings: 1 },
      events: [],
      kills: 0,
      rounds: 0,
      // Abyss Rank (after a summit): tougher foes, better gold. Fixed for the climb.
      rank: Math.min(5, natural(meta.rank)),
    };
    saveFor.set(g, meta);
    if (typeof TowerExtras !== 'undefined') TowerExtras.init?.(g, meta);
    refresh(g);
    return g;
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
    g.zone = zoneId(g.zone);
    g.floor = Math.min(3, natural(g.floor) || 1);
    g.poisonKills = natural(g.poisonKills);
    g.bankedPoison = natural(g.bankedPoison);
    for (const h of g.heroes) {
      h.champions ??= [0, 0, 0];
      h.towerLevels ??= 0;
    }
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
    // Prior versions could save a reward page containing already-owned cards.
    // Preserve all existing stat gains and repair just the invalid offers.
    if (g.screen === 'reward' && g.enemy) g.loot = deal(g, g.loot);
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
    g.goldGain = foe ? 0 : 6;
    g.gold += g.goldGain;
    if (foe) fight(g, node.foes, type);
    if (type === 'fountain') g.camped = '';
    if (type === 'event') g.events.push(choose(availableStories(g)));
  }
  // Campfire: one choice per fire. Rest heals (and lifts the fallen), training
  // adds attack for the rest of the climb, the forge levels every worn trinket.
  function camp(g, choice) {
    if (g.screen !== 'fountain' || g.camped) return false;
    if (choice === 'rest') recover(g, 0.6);
    else if (choice === 'train') g.heroes.forEach((h) => (h.power += 1));
    else if (choice === 'forge') {
      if (typeof Traders === 'undefined' || !Traders.forge(g)) return false;
    } else return false;
    g.camped = choice;
    return true;
  }
  // Swap two heroes' places in the formation between fights (slots 0-1 front, 2-3 back).
  function regroup(g, a, b) {
    if (g.screen === 'combat' || !g.heroes[a] || !g.heroes[b] || a === b) return false;
    [g.heroes[a], g.heroes[b]] = [g.heroes[b], g.heroes[a]];
    return true;
  }
  // Bestiary: a foe's weaknesses stay hidden until a hit finds one, or Ren
  // (the Thief) studies it with any skill.
  function known(g, id) {
    const book = saveFor.get(g)?.bestiary || g.bestiary || {};
    return book[id] || [];
  }
  function learn(g, id, types) {
    const meta = saveFor.get(g);
    const book = meta ? (meta.bestiary ||= {}) : (g.bestiary ||= {});
    const list = (book[id] ||= []);
    let fresh = false;
    for (const t of types)
      if (!list.includes(t)) {
        list.push(t);
        fresh = true;
      }
    return fresh;
  }
  function questPerk(h) {
    const [, key, n, , key2, n2] = quests[h.id] || [];
    for (const [k, v] of [[key, n], [key2, n2]]) {
      if (!k) continue;
      if (k === 'focus') {
        h.maxmp += v;
        h.mp += v;
      } else h[k] = (h[k] || 0) + v;
    }
  }
  // After a boss win a standing founding hero may take the next step of
  // their quest. Returns [[heroId, step]] (step 1-3) for the scene, or [].
  function quest(g, data = saveFor.get(g)) {
    if (!data || g.enemy?.type !== 'boss') return [];
    const clears = Array.isArray(data.clears) ? data.clears : [];
    const realms = clears.filter((n) => n > 0).length + (natural(clears[g.zone]) > 0 ? 0 : 1);
    data.quests ||= {};
    // One scene per win: the standing hero furthest behind on their quest.
    const ready = g.heroes
      .filter((h) => h.hp && quests[h.id])
      .map((h) => [h.id, natural(data.quests[h.id])])
      .filter(([, done]) => done < 3 && realms >= QUEST_AT[done])
      .sort((a, b) => a[1] - b[1]);
    if (!ready.length) return [];
    const [id, done] = ready[0];
    data.quests[id] = done + 1;
    return [[id, done + 1]];
  }
  // Treasure-room guards carry star fragments (8 in all); each opens a journal page.
  function fragment(g, data = saveFor.get(g)) {
    if (!data || g.enemy?.type !== 'treasure') return 0;
    const have = natural(data.fragments);
    if (have >= FRAGMENTS) return 0;
    data.fragments = have + 1;
    return data.fragments;
  }
  function resolveEvent(g, yes) {
    const id = stories[g.events.at(-1)][3];
    g.screen = 'story';
    const cost = (n) =>
      g.heroes.forEach((h) => {
        if (h.hp) h.hp = Math.max(1, h.hp - n);
      });
    const meta = saveFor.get(g);
    if (!yes) {
      if (id === 'pilgrim') {
        g.heroes.forEach((h) => (h.mp = h.maxmp));
        return (g.result = 'You share the flask. Everyone recovers all MP.');
      }
      if (id === 'wounded') {
        g.items.potion++;
        g.gold += 15;
        g.greed = natural(g.greed) + 1;
        return (g.result = 'You take his pack: a potion and 15 gold. He doesn’t call after you.');
      }
      if (id === 'bridge') {
        if (g.gold >= 15) {
          g.gold -= 15;
          return (g.result = 'The ferryman poles you across in silence. 15 gold well spent.');
        }
        cost(6);
        return (g.result = 'You can’t pay, so you climb down and around. Each hero loses up to 6 HP.');
      }
      if (id === 'shrine')
        return (g.result =
          'The oldest names are worn smooth. One near the top reads “Bram”, with three more beside it.');
      return (g.result = 'You leave the mystery undisturbed. The path ahead is clear.');
    }
    if (id === 'wounded') {
      if (g.items.potion > 0) g.items.potion--;
      else cost(5);
      g.mercy = natural(g.mercy) + 1;
      if (meta) meta.crystals = natural(meta.crystals) + 1;
      return (g.result =
        'He drinks and his colour returns. “Take this,” he says, pressing a crystal into your hand. +1 crystal.');
    }
    if (id === 'mirror') {
      cost(6);
      const boss = zones[g.zone].boss;
      learn(g, boss, foes[boss][1]);
      return (g.result =
        'The keeper turns to look at you. You see it clearly now: weak to ' + foes[boss][1].join(' and ') + '.');
    }
    if (id === 'bridge') {
      if (Math.random() < 0.5) {
        cost(9);
        return (g.result = 'A rope snaps! Everyone makes it across, bruised. Each hero loses up to 9 HP.');
      }
      g.gold += 30;
      return (g.result = 'You cross without a slip and find 30 gold in a dead climber’s satchel.');
    }
    if (id === 'blade') {
      const h = g.heroes.filter((x) => x.hp).sort((a, b) => b.maxhp - a.maxhp)[0] || g.heroes[0];
      const loss = Math.floor(h.maxhp / 5);
      h.maxhp -= loss;
      h.hp = Math.max(1, Math.min(h.hp, h.maxhp));
      h.power += 4;
      return (g.result =
        classes[h.id].given + ' draws the blade. +4 attack for this run, but ' + loss + ' max HP is gone.');
    }
    if (id === 'shrine') {
      if (g.gold < 20) return (g.result = 'You have nothing to leave. You bow your heads and walk on.');
      g.gold -= 20;
      recover(g, 0.4);
      return (g.result = 'You leave 20 gold. A warm light settles on the party: 40% HP and MP restored.');
    }
    if (id === 'dice') {
      if (g.gold < 20) return (g.result = '“No coin, no game,” he laughs, and vanishes into the wall.');
      if (Math.random() < 0.5) {
        g.gold += 30;
        return (g.result = 'Double sixes! He pays 50 with a sour face. +30 gold.');
      }
      g.gold -= 20;
      return (g.result = 'Snake eyes. He pockets your 20 gold and grins wider.');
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
    const local = zones[g.zone].foes;
    // For an event battle the map only revealed the mystery until the player committed.
    const chest = g.zone ? [local[2]] : ['mimic'];
    const patrol = g.zone ? [local[2], local[1]] : ['knight', 'bat'];
    // A revealed fight pays combat gold instead of the quiet room allowance.
    if (g.goldGain === 6) {
      g.gold -= 6;
      g.goldGain = 0;
    }
    fight(g, id === 'chest' ? chest : patrol, id === 'chest' ? 'treasure' : 'hard');
  }
  function fight(g, ids, type) {
    g.poisonBefore = natural(g.poisonKills);
    const floor = g.path.length,
      elite = type === 'hard',
      boss = type === 'boss';
    const realm = zones[g.zone];
    const tier = g.floor - 1;
    const hp =
        realm.hp *
        [1, 1.32, 1.7][tier] *
        (boss ? 385 : Math.round((73 + floor * 21) * (elite ? 1.42 : 1))),
      atk =
        realm.atk *
        [1, 1.18, 1.38][tier] *
        (boss ? 21 : Math.round((11 + floor * 2) * (elite ? 1.35 : 1)));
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
      const rank = natural(g.rank);
      const maxhp = Math.round(hp * health * (1 + 0.15 * rank));
      const guard = (boss ? 4 + tier : elite ? 3 : 2) + Math.floor(rank / 2);
      return {
        id,
        type,
        hp: maxhp,
        maxhp,
        atk: Math.round(atk * power * (1 + 0.1 * rank)),
        armor: realm.armor + tier,
        buffs: {},
        enraged: false,
        // Break shield: weakness hits chip it; at zero the foe loses its next turn.
        shield: guard,
        maxShield: guard,
      };
    });
    g.screen = 'combat';
    target(g, 4);
    g.round = 1;
    g.log = '';
    g.rounds++;
    const shield = g.heroes.reduce((n, a) => n + a.fortify, 0);
    g.heroes.forEach((h) => {
      const ward = shield + (h.startWard || 0);
      h.buffs = ward ? { ward } : {};
      h.bp = 1;
      // Trinkets that open each battle with a buff, or (cursed ones) a debuff.
      if (h.valor > 0) h.buffs.rally = Math.max(2, h.valor);
      if (h.mend > 0) {
        h.buffs.regen = h.mend;
        h.regenTurns = 3;
      }
      if (h.goad > 0) h.buffs.taunt = 1;
      // Cursed trinkets store their self-debuff as a negative value.
      if (h.hexed < 0) h.buffs.Hex = 1;
      if (h.frail < 0) h.buffs.Frail = 1;
      if (h.hp && h.mending) gain(h, 'hp', h.mending);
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
  // Formation: slots 0-1 stand in the front row, 2-3 in the back row (like the
  // reference clip's 2 + 2 line-up). The front hits harder with weapons and draws
  // single attacks; the back is shielded while the front still stands, spells
  // land a little harder there, but swung weapons lose reach (throwers excepted).
  const ROW = {
    frontWeapon: 1.1,
    backWeapon: 0.75,
    backSpell: 1.1,
    backGuard: 0.75,
    pull: true,
  };
  const physical = (type) => ['Slash', 'Blunt', 'Piercing'].includes(type);
  const thrower = (h) => [3, 5].includes(h.id);
  const rowOf = (g, h) => (g.heroes.indexOf(h) < 2 ? 'front' : 'back');
  const frontStands = (g) => g.heroes.slice(0, 2).some((h) => h.hp > 0);
  function rowDamage(g, h, type) {
    const back = rowOf(g, h) === 'back';
    if (physical(type)) return back ? (thrower(h) ? 1 : ROW.backWeapon) : ROW.frontWeapon;
    return back ? ROW.backSpell : 1;
  }
  // Deterministic (so the intent preview matches the hit) but mixed, so every
  // hero can be singled out even when group attacks fall on alternate rounds.
  const turnPick = (k, slot) =>
    ROW.pull ? (Math.imul(k + 11, 2654435761) ^ Math.imul(slot, 40503)) >>> 7 : k;
  const rowGuard = (g, h) => (rowOf(g, h) === 'back' && frontStands(g) ? ROW.backGuard : 1);
  function areaAttack(g, slot) {
    const actor = g.enemies[slot - 4];
    if (actor.enraged && (actor.id === 'seraph' || bossTraits.get(actor.id)?.rage?.area)) return true;
    const round = g.round + (g.order.includes(slot) ? 0 : 1);
    const elite = ['boss', 'hard'].includes(g.enemies[slot - 4].type);
    // Only one enemy per round can use a group attack. The leader goes first in elite fights.
    const cycle = Math.max(2, g.enemies.length);
    return (round - (elite ? 1 : 2) + cycle) % cycle === slot - 4;
  }
  function intent(g, slot = g.target) {
    const e = g.enemies[slot - 4];
    const round = g.round + (g.order.includes(slot) ? 0 : 1);
    const marked =
      e.buffs.provoke || e.buffs.challenge ? g.heroes.findIndex((h) => h.hp && h.id === 1) : -1;
    const aoe = marked < 0 && areaAttack(g, slot);
    const taunt = g.heroes.findIndex((h) => h.buffs.taunt && h.hp);
    // Intercept redirects exactly the first upcoming single strike in initiative order.
    const intercepted =
      taunt >= 0 && !aoe && [...g.order, ...g.next].find((id) => id >= 4 && !areaAttack(g, id)) === slot;
    const live = g.heroes.map((h, i) => i).filter((i) => g.heroes[i].hp);
    // The front row soaks single strikes: each standing front-liner appears twice in the rotation.
    const front = live.filter((i) => i < 2);
    const pool = front.length && ROW.pull ? [...live, ...front] : live;
    const victim =
      marked >= 0
        ? marked
        : intercepted
          ? taunt
          : pool[turnPick(round + g.path.length - 2 + slot - 4, slot) % pool.length];
    const damage = Math.ceil(
      e.atk * (aoe ? 0.63 : 1) * (e.buffs.weaken ? 0.65 : 1) * (1 - (e.buffs.chill || 0) / 100) *
        (e.id === 'drake' && e.enraged ? 1.2 : 1) *
        (e.enraged ? bossTraits.get(e.id)?.rage?.dmg || 1 : 1),
    );
    return {
      aoe,
      victim,
      damage,
      name: aoe ? foes[e.id][3] : 'Strike',
      status: aoe ? foes[e.id][4] : null,
    };
  }
  const weak = (e) => (e.enraged ? bossTraits.get(e.id).weak : foes[e.id][1]);
  const resist = (e) => (e.enraged ? bossTraits.get(e.id).resist : foes[e.id][2]);
  const current = (g) => g.heroes[g.order[0]];
  // Conditional class bonuses are calculated on demand, including in the preview.
  // Resolve the item against its real slot so stale save IDs cannot grant a perk.
  const hasTrinket = (h, slot) => typeof Traders !== 'undefined' && !!Traders.worn?.(h, slot);
  function trinketArmor(h, e, move) {
    if (!hasTrinket(h, 1)) return 0;
    switch (classes[h.id].parents?.[0] ?? h.id) {
      case 0:
        return h.hp * 2 < h.maxhp ? 3 : 0;
      case 1:
        return h.buffs.guard || h.buffs.taunt || e.buffs.provoke || e.buffs.challenge ? 4 : 0;
      case 2:
        return move.aoe ? 4 : 0;
      case 3:
        return e.buffs.poison ? 3 : 0;
      case 4:
        return h.mp >= 6 ? 4 : 0;
      case 5:
        return e.buffs.weaken ? 3 : 0;
      default:
        return 0;
    }
  }
  // A single calculation powers the target preview and every hit, including
  // secondary targets of an area attack. Flat bonuses apply after resistance.
  function bonusHit(g, h, e, cost, weakness) {
    return (
      (weakness ? h.exploit || 0 : 0) +
      (g.round === 1 ? h.opener || 0 : 0) +
      (e.hp * 2 <= e.maxhp ? h.finisher || 0 : 0) +
      (e.type === 'boss' ? h.hunter || 0 : 0) +
      (e.buffs.expose ? h.exposed || 0 : 0) +
      (e.buffs.poison ? h.venom || 0 : 0) +
      (cost ? h.edge || 0 : 0) +
      (e.hp === e.maxhp ? h.sight || 0 : 0)
    );
  }
  function skill(g, n, style, foe = g.enemy) {
    const h = current(g),
      e = foe;
    const [title, original, cost, base = 0, effect] = classes[h.id].skills[n];
    const type = n === 0 && strikes[h.id].includes(style) ? style : original;
    const name =
      type === original
        ? title
        : { Piercing: 'Thrust', Blunt: 'Bash', Slash: 'Slash', Fire: 'Fire Bolt', Ice: 'Ice Bolt' }[
            type
          ] || title;
    // Learned abilities are upgraded in nodes 4 and 5. Basic attack and Defend have no ranks.
    const rank =
      n >= 7
        ? Math.max(0, (h.champions[n - 7] || 1) - 1)
        : n === 0 || n === 3 || n === 6
          ? 0
          : h.nodes?.[n < 3 ? n - 1 : n] || 0;
    const extraDamage = rank * (n >= 7 ? 8 : n >= 4 ? 4 : 3);
    const spirit = hasTrinket(h, 2);
    const relic = hasTrinket(h, 3);
    const weaponHit =
      hasTrinket(h, 0) &&
      (h.id === 5 ? !!e.buffs.poison : type === ['Slash', 'Blunt', 'Light', 'Piercing', 'Fire', '', 'Piercing', 'Light', 'Fire', 'Dark'][h.id])
        ? 4
        : 0;
    const relicHit =
      (relic && h.id === 0 && e.buffs.expose ? 6 : relic && h.id === 4 && type === 'Ice' ? 5 : 0) +
      (classes[h.id].recruit ? (spirit && cost ? 3 : 0) + (relic && e.type === 'boss' ? 5 : 0) : 0);
    const rally = 35 + (h.rally || 0) + 10 * rank + (spirit && h.id === 0 ? 15 : 0);
    const heal = 11 + h.healing + 3 * rank + (spirit && h.id === 2 ? 4 : 0);
    const ward =
      (n === 4 ? 5 : n === 5 ? 14 : 10) +
      (base ? 0 : 3 * rank) +
      (h.id === 1 && n === 2 ? (spirit ? 4 : 0) + (h.bulwark || 0) : 0);
    const poison =
      (spirit && h.id === 3 && n === 1 ? 3 : spirit && h.id === 5 && n === 0 ? 2 : 0) +
      (effect === 'dart'
        ? 3
        : effect === 'cloud'
          ? 5 + 3 * rank
          : n >= 7
            ? 11 + 3 * rank
            : n === 5
              ? 9
              : 7);
    const multiplier = relic && h.id === 5 ? 4 : 3;
    const detonation = effect === 'detonate' ? (e.buffs.poison || 0) * multiplier : 0;
    const boosted = h.buffs.rally === 1 ? 35 : h.buffs.rally || 0; // Legacy saves used a boolean flag.
    const good = weak(e).includes(type),
      bad = resist(e) === type;
    const raw = base
      ? Math.round(
          (base + h.power + extraDamage) *
            (good ? 1.5 : bad ? 0.7 : 1) *
            (1 + boosted / 100) *
            (h.buffs.Hex ? 0.75 : 1) *
            (e.buffs.expose ? 1.25 : 1) *
            rowDamage(g, h, type) *
            (1 + (h[type.toLowerCase()] || 0) / 100),
        )
      : 0;
    // Armor reduces direct damage. Poison and burn bypass it.
    const flame = Math.round(
      (h.flame || 0) * (weak(e).includes('Fire') ? 1.5 : resist(e) === 'Fire' ? 0.7 : 1),
    );
    const damage = base
      ? Math.max(
          1,
          raw -
            (e.armor || 0) +
            flame +
            detonation +
            weaponHit +
            relicHit +
            bonusHit(g, h, e, cost, good),
        )
      : 0;
    const stolen = 8 + (h.theft || 0) + g.floor * 2 + (relic && h.id === 3 ? 8 : 0);
    const prayMP = (relic && h.id === 2 ? 4 : 2) + (h.prayer || 0);
    const burn = 5 + (h.burn || 0);
    const basicMP = 2 + (h.recharge || 0);
    const drainMP = spirit && h.id === 4 ? 9 : 6;
    const interceptWard = relic && h.id === 1 && n === 1 ? 6 : 0;
    const shield = 18 + rank * 6;
    const recovery = 9 + h.healing + 4 * rank;
    const area = effect === 'all' || effect === 'cloud';
    const tip =
      {
        expose: 'Expose for 25% more damage until this enemy acts.',
        rally: 'Boost the party’s next attacks by ' + rally + '%.',
        taunt: 'Draw and halve the next single hit.' + (interceptWard ? ' Gain 6 shield.' : ''),
        ward: 'Give each hero ' + ward + ' shield for this fight.',
        heal: 'Heal the party for ' + heal + ' HP each.',
        drain: 'Heal the weakest living ally for ' + (9 + h.healing) + ' HP.',
        poison: 'Add ' + poison + ' poison for 3 enemy actions.',
        weaken: 'Weaken this enemy’s next attack by 35%.',
        burn: 'Deal ' + burn + ' burn damage for 2 enemy actions.',
        guard:
          'Halve the next hit. Recover 4 MP.' +
          (h.recover ? ' Heal ' + h.recover + ' HP.' : '') +
          (h.counterguard ? ' Gain ' + h.counterguard + ' shield.' : ''),
        renew: 'Restore 16 HP and halve the next hit.',
        cover: 'Halve the next hit against each hero.',
        pray: 'Restore ' + (5 + h.healing) + ' HP and ' + prayMP + ' MP to each living hero.',
        steal: e.stolen
          ? 'Already looted. Deal damage only.'
          : 'Take ' + stolen + ' gold once from this enemy.',
        mana: 'Recover ' + drainMP + ' MP.',
        dart: 'Add ' + poison + ' poison for 3 enemy actions. Recover ' + basicMP + ' MP.',
        detonate: 'Consume poison for ' + detonation + ' bonus damage (' + multiplier + '× poison).',
        all: 'Strike every enemy. Damage shown is for the target.',
        cloud: 'Hit all foes. Add ' + poison + ' poison for 3 enemy actions.',
        provoke: 'Draw all foes’ next attacks. Gain ' + shield + ' shield.',
        bastion: 'Gain ' + shield * 2 + ' shield and guard.',
        challenge: 'Gain ' + (6 + 6 * rank) + ' shield. Draw and halve the next hit.',
        barrier: 'Grant each hero ' + shield + ' shield.',
        regen: 'Restore ' + recovery + ' HP per hero for 3 turns.',
        cleanse: 'Remove all party debuffs. Heal ' + (recovery + 4) + ' HP each.',
      }[effect] || 'Recover ' + basicMP + ' MP.';
    // Status combos, break and boost all apply after the base calculation, so
    // the preview and the real hit always agree.
    const combo = base ? comboFor(h, e, type) : '';
    let total = damage;
    if (combo === 'shatter') total += 6 + 2 * (e.buffs.burn || 0) + Math.round((e.buffs.chill || 0) / 5);
    if (total && e.broken) total = Math.round(total * 1.5);
    const boost = Math.max(0, Math.min(3, g.boost || 0, h.bp || 0));
    const more = (v) => (boost && v ? Math.round(v * (1 + 0.5 * boost)) : v);
    return {
      name,
      type,
      cost,
      damage: more(total),
      combo,
      boost,
      effect,
      tip,
      good,
      bad,
      rally: more(rally),
      ward: more(ward),
      heal: more(heal),
      poison: more(poison),
      shield: more(shield),
      recovery: more(recovery),
      area,
      stolen,
      prayMP,
      drainMP,
      interceptWard,
      burn,
      basicMP,
      rank,
    };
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
    if (e.type === 'boss' && !e.enraged && e.hp <= e.maxhp * (natural(g.rank) >= 3 ? 0.6 : 0.5)) {
      e.enraged = true;
      if (e.id === 'titan') e.armor += 3;
      e.armor += bossTraits.get(e.id)?.rage?.armor || 0;
      g.log = 'Enraged! Now weak to ' + weak(e).join(' & ') + '.';
      // From the third realm on, half HP wakes a stronger second form.
      if (zones.indexOf(bossTraits.get(e.id)) >= 2) {
        e.form = 2;
        e.atk = Math.round(e.atk * 1.2);
        e.hp = Math.min(e.maxhp, e.hp + Math.round(e.maxhp * 0.1));
        e.maxShield = (e.maxShield || 4) + 2;
        e.shield = e.maxShield;
        e.broken = 0;
        g.log = 'Second form! ' + foes[e.id][0] + ' grows stronger. Now weak to ' + weak(e).join(' & ') + '.';
      }
    }
    advance(g);
    return 'next';
  }
  // Burn meeting ice (or chill meeting fire) shatters for bonus damage; a hit
  // on a poisoned, exposed foe spreads the poison to the rest of the pack.
  function comboFor(h, e, type) {
    const b = e?.buffs || {};
    if (b.burn && (type === 'Ice' || h.frost > 0)) return 'shatter';
    if (b.chill && (type === 'Fire' || h.scorch > 0 || h.flame > 0)) return 'shatter';
    if (b.poison && b.expose) return 'spread';
    return '';
  }
  // Trinket debuffs that land with every damaging hit.
  function inflict(h, victim, s) {
    const b = victim.buffs;
    if (h.scorch > 0 && (b.burn || 0) <= h.scorch) {
      b.burn = h.scorch;
      victim.burnTurns = 2;
    }
    if (h.frost > 0) b.chill = Math.min(60, Math.max(b.chill || 0, h.frost));
    if (h.sunder > 0 && s.cost) b.expose = 1;
    if (h.sap > 0 && !s.cost) b.weaken = 1;
  }
  function act(g, n, style) {
    const h = current(g),
      e = g.enemy,
      b = e.buffs;
    if (!h || !h.hp || !actions(h).includes(n)) return;
    const s = skill(g, n, style);
    if (h.mp < s.cost) return;
    const fx = { source: g.order[0], skill: n, hits: [], sound: 'hit', name: s.name, type: s.type };
    const heal = (ally, n) => {
      if (ally.hp) {
        let a = gain(ally, 'hp', n);
        if (a) fx.hits.push([g.heroes.indexOf(ally), '+' + a, 'heal']);
      }
    };
    gain(h, 'mp', s.cost ? -s.cost : n === 3 ? 4 : s.effect === 'mana' ? s.drainMP : s.basicMP);
    if (s.boost) {
      h.bp -= s.boost;
      fx.boost = s.boost;
    }
    g.boost = 0;
    if (s.damage) {
      const victims = s.area ? [e, ...g.enemies.filter((a) => a !== e && a.hp)] : [e];
      for (const victim of victims) {
        const hit = victim === e ? s : skill(g, n, style, victim);
        victim.hp = Math.max(0, victim.hp - hit.damage);
        fx.hits.push([
          4 + g.enemies.indexOf(victim),
          (hit.good ? 'Weak! ' : hit.bad ? 'Resist ' : '') + '−' + hit.damage,
          hit.good ? 'crit' : 'hurt',
        ]);
        if (s.effect === 'detonate') {
          delete victim.buffs.poison;
          delete victim.poisonTurns;
        }
        const dose =
          (['poison', 'dart', 'cloud'].includes(s.effect) ? s.poison : 0) + Math.max(0, h.toxic);
        if (dose && victim.hp) {
          victim.buffs.poison = (victim.buffs.poison || 0) + dose;
          victim.poisonTurns = 3;
        }
        const at = 4 + g.enemies.indexOf(victim);
        if (hit.good) learn(g, victim.id, [s.type]);
        if (classes[h.id]?.name === 'Thief' && learn(g, victim.id, [...weak(victim), ...foes[victim.id][1]]))
          fx.hits.push([at, 'Scanned', 'note']);
        if (hit.combo === 'shatter') {
          delete victim.buffs.burn;
          delete victim.buffs.chill;
          fx.hits.push([at, 'Shatter!', 'note']);
        } else if (hit.combo === 'spread' && victim.hp) {
          for (const other of g.enemies)
            if (other !== victim && other.hp) {
              other.buffs.poison = Math.max(other.buffs.poison || 0, victim.buffs.poison);
              other.poisonTurns = 3;
            }
          fx.hits.push([at, 'Spread', 'note']);
        }
        if (hit.good && victim.hp && victim.shield > 0 && !victim.broken && !--victim.shield) {
          victim.broken = 1;
          fx.hits.push([at, 'Break!', 'note']);
        }
        if (victim.hp) inflict(h, victim, s);
      }
      if (h.leech > 0) heal(h, h.leech);
      delete h.buffs.rally;
      if (['Dark', 'Light', 'Fire', 'Ice'].includes(s.type)) fx.sound = 'magic';
    } else fx.sound = s.type === 'Heal' ? 'heal' : 'guard';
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
        if (s.interceptWard) {
          h.buffs.ward = (h.buffs.ward || 0) + s.interceptWard;
          fx.hits.push([g.order[0], '+' + s.interceptWard, 'buff']);
        }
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
      case 'burn':
        b.burn = s.burn;
        e.burnTurns = 2;
        break;
      case 'weaken':
        b.weaken = 1;
        break;
      case 'guard':
        h.buffs.guard = 1;
        if (h.recover) heal(h, h.recover);
        if (h.counterguard) h.buffs.ward = (h.buffs.ward || 0) + h.counterguard;
        fx.hits.push([g.order[0], 'Guard', 'buff']);
        break;
      case 'renew':
        heal(h, 16);
        h.buffs.guard = 1;
        break;
      case 'steal':
        if (!e.stolen) {
          e.stolen = true;
          g.gold += s.stolen;
          fx.hits.push([g.order[0], '+' + s.stolen + 'G', 'buff']);
        }
        break;
      case 'mana':
        fx.hits.push([g.order[0], 'MP', 'buff']);
        break;
      case 'challenge':
        b.challenge = 1;
        h.buffs.ward = (h.buffs.ward || 0) + 6 + 6 * s.rank;
        fx.hits.push([g.order[0], '+' + (6 + 6 * s.rank), 'buff']);
        break;
      case 'provoke':
      case 'bastion': {
        const shield = s.effect === 'bastion' ? s.shield * 2 : s.shield;
        h.buffs.ward = (h.buffs.ward || 0) + shield;
        fx.hits.push([g.order[0], '+' + shield, 'buff']);
        if (s.effect === 'bastion') h.buffs.guard = 1;
        else
          g.enemies.forEach((enemy) => {
            if (enemy.hp) enemy.buffs.provoke = 1;
          });
        break;
      }
      case 'cleanse':
      case 'cover':
      case 'pray':
      case 'barrier':
      case 'regen':
        g.heroes.forEach((ally, i) => {
          if (!ally.hp) return;
          let label;
          switch (s.effect) {
            case 'cleanse':
              for (const key of ['Frail', 'Hex', 'Slow']) delete ally.buffs[key];
              heal(ally, s.recovery + 4);
              return;
            case 'cover':
              ally.buffs.guard = 1;
              label = 'Guard';
              break;
            case 'pray':
              heal(ally, 5 + h.healing);
              gain(ally, 'mp', s.prayMP);
              return;
            case 'barrier':
              ally.buffs.ward = (ally.buffs.ward || 0) + s.shield;
              label = '+' + s.shield;
              break;
            case 'regen':
              ally.buffs.regen = s.recovery;
              ally.regenTurns = 3;
              label = 'Regen';
              break;
          }
          fx.hits.push([i, label, 'buff']);
        });
        break;
    }
    endHero(g, h);
    if (h.buffs.regen) {
      heal(h, h.buffs.regen);
      if (!--h.regenTurns) delete h.buffs.regen;
    }
    g.log = classes[h.id].given + ' used ' + s.name + '.';
    fx.result = endStep(g, e);
    return fx;
  }
  // Duo techniques: pairs who have won three fights together share a joint
  // attack. It costs two boost points from each of them and no MP.
  const duos = [
    [0, 1, 'Twin Vanguard', 'Slash', 40, false],
    [0, 4, 'Flame Edge', 'Fire', 42, false],
    [0, 3, 'Crossfang', 'Piercing', 40, false],
    [1, 2, 'Holy Bulwark', 'Light', 26, true],
    [2, 4, 'Starlit Requiem', 'Light', 28, true],
    [3, 5, 'Shadow Snare', 'Dark', 40, false],
    [1, 7, 'Aegis Charge', 'Blunt', 40, false],
    [6, 8, 'Storm Iai', 'Slash', 27, true],
    [7, 9, 'Moonward Seal', 'Light', 27, true],
    [4, 9, 'Spirit Blaze', 'Fire', 28, true],
  ];
  const bondKey = (a, b) => Math.min(a, b) + '-' + Math.max(a, b);
  const BOND = 3;
  function bond(g, data = saveFor.get(g)) {
    if (!data) return [];
    data.bonds ||= {};
    const fresh = [];
    for (const [a, b, name] of duos) {
      const ha = g.heroes.find((h) => h.id === a),
        hb = g.heroes.find((h) => h.id === b);
      if (!ha?.hp || !hb?.hp) continue;
      const k = bondKey(a, b);
      data.bonds[k] = natural(data.bonds[k]) + 1;
      if (data.bonds[k] === BOND) fresh.push(name);
    }
    return fresh;
  }
  function duoFor(g) {
    const h = current(g);
    if (!h || g.screen !== 'combat') return null;
    const bonds = (saveFor.get(g) || g).bonds || {};
    for (const [a, b, name, type, power, area] of duos) {
      if (h.id !== a && h.id !== b) continue;
      const partner = g.heroes.findIndex((p) => p.id === (h.id === a ? b : a));
      const p = g.heroes[partner];
      if (!p?.hp || natural(bonds[bondKey(a, b)]) < BOND) continue;
      const ready = (h.bp || 0) >= 2 && (p.bp || 0) >= 2;
      return { name, type, power, area, partner, ready, partnerName: classes[p.id].given };
    }
    return null;
  }
  function duoHit(g, d, h, p, e) {
    const good = weak(e).includes(d.type),
      bad = resist(e) === d.type;
    const raw = (d.power + h.power + p.power) * (good ? 1.5 : bad ? 0.7 : 1) * (e.buffs.expose ? 1.25 : 1);
    const dmg = Math.max(1, Math.round(raw) - (e.armor || 0));
    return { damage: e.broken ? Math.round(dmg * 1.5) : dmg, good, bad };
  }
  function duoPreview(g) {
    const d = duoFor(g);
    if (!d) return null;
    return { ...d, ...duoHit(g, d, current(g), g.heroes[d.partner], g.enemy) };
  }
  function duo(g) {
    const d = duoFor(g),
      h = current(g),
      e = g.enemy;
    if (!d?.ready) return;
    const p = g.heroes[d.partner];
    h.bp -= 2;
    p.bp -= 2;
    const fx = { source: g.order[0], duo: d.partner, hits: [], sound: 'hit', name: d.name, type: d.type };
    const victims = d.area ? g.enemies.filter((a) => a.hp) : [e];
    for (const victim of victims) {
      const hit = duoHit(g, d, h, p, victim);
      const at = 4 + g.enemies.indexOf(victim);
      victim.hp = Math.max(0, victim.hp - hit.damage);
      fx.hits.push([at, (hit.good ? 'Weak! ' : hit.bad ? 'Resist ' : '') + '−' + hit.damage, hit.good ? 'crit' : 'hurt']);
      if (hit.good) learn(g, victim.id, [d.type]);
      // A duo technique always chips two shield pips.
      if (victim.hp && victim.shield > 0 && !victim.broken) {
        victim.shield = Math.max(0, victim.shield - 2);
        if (!victim.shield) {
          victim.broken = 1;
          fx.hits.push([at, 'Break!', 'note']);
        }
      }
    }
    endHero(g, h);
    g.log = classes[h.id].given + ' and ' + classes[p.id].given + ' unleash ' + d.name + '!';
    fx.result = endStep(g, e);
    return fx;
  }
  function endHero(g, h) {
    h.bp = Math.min(5, (h.bp || 0) + 1);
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
      // Poison ticks first. A direct hit or a kill completed by burn never grants poison credit.
      if ((b.poison || 0) >= e.hp) g.poisonKills++;
      e.hp -= dot;
      fx.hits.push([slot, '−' + dot, 'dot']);
    }
    if (e.hp > 0 && e.broken) {
      // A broken foe spends its turn recovering, then its shield is restored.
      e.broken = 0;
      e.shield = e.maxShield;
      fx.name = 'Broken';
      fx.hits.push([slot, 'Stunned', 'note']);
      g.log = foes[e.id][0] + ' is broken and loses its turn.';
    } else if (e.hp > 0) {
      g.heroes.forEach((h, i) => {
        if (!h.hp || (!move.aoe && i !== move.victim)) return;
        const a = h.buffs;
        const hit = Math.max(
          0,
          Math.ceil(
            move.damage *
              (a.guard || (!move.aoe && (a.taunt || b.challenge)) ? 0.5 : 1) *
              (a.Frail ? 1.25 : 1) *
              rowGuard(g, h),
          ) -
            h.armor -
            trinketArmor(h, e, move) -
            (move.aoe ? h.mantle || 0 : 0) -
            (h.hp * 2 <= h.maxhp ? h.resolve || 0 : 0),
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
      const regrow = e.id === 'regent' ? 8 : bossTraits.get(e.id)?.rage?.regrow;
      if (regrow && e.enraged) {
        const restored = gain(e, 'hp', regrow);
        if (restored) fx.hits.push([slot, '+' + restored, 'heal']);
      }
    } else g.log = foes[e.id][0] + ' fell to lingering damage.';
    delete b.expose;
    delete b.weaken;
    delete b.chill;
    delete b.provoke;
    delete b.challenge;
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
      key === 'potion' ? 28 + (h.elixir || 0) : key === 'ether' ? 10 : Math.ceil(h.maxhp / 2),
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
      exploit: 'Deal +' + n + ' damage on weakness hits.',
      opener: 'Deal +' + n + ' damage in the first round of battle.',
      finisher: 'Deal +' + n + ' damage to foes at half HP or less.',
      focus: 'Gain ' + n + ' maximum MP and restore ' + n + ' MP.',
      recover: 'Defend also restores ' + n + ' HP.',
      resolve: 'Take ' + n + ' less damage at half HP or less.',
      counterguard: 'Defend also grants ' + n + ' shield.',
      hunter: 'Deal +' + n + ' damage to bosses.',
      slash: 'Increase Slash damage by ' + n + '%.',
      blunt: 'Increase Blunt damage by ' + n + '%.',
      piercing: 'Increase Piercing damage by ' + n + '%.',
      light: 'Increase Light damage by ' + n + '%.',
      ice: 'Increase Ice damage by ' + n + '%.',
      dark: 'Increase Dark damage by ' + n + '%.',
      rally: 'War Cry boosts damage by an extra ' + n + ' percentage points.',
      exposed: 'Deal +' + n + ' damage to exposed foes.',
      bulwark: 'Bulwark grants ' + n + ' more shield per hero.',
      elixir: 'Potions heal this hero for ' + n + ' extra HP.',
      prayer: 'Pray restores ' + n + ' extra MP to each hero.',
      theft: 'Steal takes ' + n + ' extra gold.',
      burn: 'Burn deals ' + n + ' more damage per tick.',
      venom: 'Deal +' + n + ' damage to poisoned foes.',
      startWard: 'Start each battle with ' + n + ' shield.',
      mending: 'Recover ' + n + ' HP at the start of battle.',
      edge: 'Deal +' + n + ' damage with attacks that cost MP.',
      mantle: 'Take ' + n + ' less damage from area attacks.',
      sight: 'Deal +' + n + ' damage to foes at full HP.',
      recharge: 'Basic attacks restore ' + n + ' extra MP.',
    }[type];
  }
  function awardHaul(g, home) {
    const type = g.enemy.type;
    const boss = type === 'boss';
    const rare = boss || type === 'hard';
    const realm = zones[g.zone];
    const bonus = boss ? 2 : rare ? 1 : 0;
    const xp = realm.xp + 6 * bonus;
    const ap = realm.ap + bonus;
    const owner = choose(g.heroes).id;
    const weapon = g.zone
      ? 'z' + g.zone + 'w' + owner
      : 'w' + owner + (rare || (type === 'treasure' && Math.random() < 0.4) ? 'b' : 'a');
    const treasure = g.zone
      ? 'z' + g.zone + 't' + (boss ? 2 : rare || type === 'treasure' ? 1 : 0)
      : boss
        ? 'crown'
        : rare
          ? 'ruby'
          : choose(['amber', 'opal']);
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
  // Record kills after each action so retreating does not erase an achievement.
  function bankPoison(g, data) {
    if (!data) return;
    const gain = Math.max(0, natural(g.poisonKills) - natural(g.bankedPoison));
    data.poisonKills = natural(data.poisonKills) + gain;
    g.bankedPoison = natural(g.poisonKills);
  }
  const unowned = (h, name, key) => !h.perks.some((p) => p.name === name || p.key === key);
  function eligible(h, p) {
    if (!p || !unowned(h, p.name, p.key)) return false;
    const matches = ([name, key, n]) =>
      name === p.name && key === p.key && p.n === (p.kind === 'Rare passive' ? Math.ceil(n * 1.5) : n);
    return passives[h.id].some(matches) || gear[h.id].some(matches);
  }
  // A normal climb can grant at most 18 rewards, plus one heirloom.
  // Each class has at least 20 distinct effects even after merging shared keys.
  function drawOffer(h, type, shown) {
    let treasure = type === 'treasure';
    const pool = () => (treasure ? gear : passives)[h.id].filter(([name, key]) => unowned(h, name, key));
    let cards = pool();
    if (!cards.length) {
      treasure = !treasure;
      cards = pool();
    }
    if (!cards.length) return null;
    // Skipped cards stay available. Prefer to show fresh effects, and avoid
    // offering four versions of the same bonus on a single screen.
    const recent = h.recentOffers || [];
    const fresh = cards.filter(([, key]) => !recent.includes(key));
    if (fresh.length) cards = fresh;
    else {
      const oldest = recent.find((key) => cards.some((row) => row[1] === key));
      cards = cards.filter(([, key]) => key === oldest);
    }
    const distinct = cards.filter(([, key]) => !shown.has(key));
    const [name, key, value] = choose(distinct.length ? distinct : cards);
    const rare = type === 'hard' || type === 'boss';
    return {
      name,
      key,
      n: rare ? Math.ceil(value * 1.5) : value,
      kind: rare ? 'Rare passive' : treasure ? 'Equipment' : 'Passive',
    };
  }
  function deal(g, saved = []) {
    const cards = g.heroes.map((h, i) => (eligible(h, saved[i]) ? saved[i] : null));
    const shown = new Set(cards.map((c) => c?.key));
    for (let offset = 0; offset < cards.length; offset++) {
      const i = (offset + natural(g.kills)) % cards.length;
      if (cards[i]) continue;
      cards[i] = drawOffer(g.heroes[i], g.enemy.type, shown);
      if (cards[i]) shown.add(cards[i].key);
    }
    return cards;
  }
  function reward(g, data) {
    if (g.screen === 'reward' || !g.enemy) return;
    data ??= saveFor.get(g);
    bankPoison(g, data);
    const type = g.enemy.type,
      rare = ['hard', 'boss'].includes(type);
    g.heroes.forEach((h) => {
      h.buffs = {};
      if (!h.hp) h.hp = 1;
    });
    g.kills++;
    g.goldGain = Math.round((zones[g.zone].gold + (rare ? 14 + g.zone * 2 : 0)) * (1 + 0.2 * natural(g.rank)));
    g.gold += g.goldGain;
    g.loot = deal(g);
    g.screen = 'reward';
    if (data) lodge(data, g);
    else awardHaul(g);
    g.haul.poisonKills = Math.max(0, g.poisonKills - natural(g.poisonBefore));
  }
  function grant(h, perk) {
    if (!eligible(h, perk)) return false;
    const { key, n } = perk;
    h.perks.push(perk);
    if (key === 'vitality' || key === 'focus') {
      const stat = key === 'vitality' ? 'hp' : 'mp';
      h['max' + stat] += n;
      h[stat] += n;
    } else h[key] = (h[key] || 0) + n;
    return true;
  }
  function claim(g, i) {
    if (g.screen !== 'reward' || !Number.isInteger(i)) return false;
    if (i === -1) recover(g, 0.3);
    else if (!g.heroes[i] || !grant(g.heroes[i], g.loot[i])) return false;
    g.heroes.forEach((hero, j) => {
      const card = g.loot[j];
      if (card) hero.recentOffers = [...(hero.recentOffers || []), card.key].slice(-4);
    });
    g.screen = g.enemy.type === 'boss' ? 'victory' : 'map';
    delete g.enemy;
    delete g.enemies;
    delete g.target;
    delete g.loot;
    delete g.haul;
    return true;
  }
  function championChoices(h) {
    return champions[h.id].map(([name, type, mp, base, effect], i) => {
      const rank = h.champions?.[i] || 0;
      const recovery = 9 + h.healing + 4 * rank;
      const shield = 18 + 6 * rank;
      const description = {
        all: 'Hit every foe.',
        drain: 'Heal weakest ally for ' + (9 + h.healing) + '.',
        expose: 'Expose for +25% damage.',
        provoke: 'Draw all attacks. Gain ' + shield + ' shield.',
        bastion: 'Gain ' + shield * 2 + ' shield and guard.',
        challenge: '+' + (6 + 6 * rank) + ' shield. Draw and halve a hit.',
        barrier: 'Give each hero ' + shield + ' shield.',
        regen: 'Heal all for ' + recovery + ' HP over each of 3 turns.',
        cleanse: 'Cure debuffs. Heal all for ' + (recovery + 4) + '.',
        poison: 'Add ' + (11 + 3 * rank) + ' poison.',
        weaken: 'Weaken by 35%.',
        cloud: 'All foes gain ' + (5 + 3 * rank) + ' poison.',
        detonate: 'Consume poison for ' + (hasTrinket(h, 3) ? 4 : 3) + '× its damage.',
      }[effect];
      const desc = mp + ' MP · ' + (base ? base + rank * 8 + ' ' + type + '. ' : '') + description;
      return { name, desc, rank, slot: 7 + i };
    });
  }
  // Claim always resolves the normal reward first. The tower UI then starts promotion.
  function levelUp(g, data = saveFor.get(g)) {
    if (g.screen !== 'victory' || g.promotedFloor === g.floor) return 'Clear the boss to level up.';
    if (!data) return 'No active profile.';
    g.promotedFloor = g.floor;
    // A beaten boss counts as a clear of its realm, which opens the next realm.
    if (Array.isArray(data.clears)) data.clears[g.zone] = natural(data.clears[g.zone]) + 1;
    else data.clears = zones.map((_, i) => (i === g.zone ? 1 : 0));
    g.crystalGain = 1 + 2 * g.floor;
    data.crystals = natural(data.crystals) + g.crystalGain;
    data.highest = Math.max(natural(data.highest), g.floor);
    saveFor.set(g, data);
    for (const h of g.heroes) {
      h.towerLevels = (h.towerLevels || 0) + 1;
      h.level++;
      h.maxhp += 8;
      h.maxmp += 3;
      h.hp = h.maxhp;
      h.mp = h.maxmp;
      h.power += 2;
      h.armor++;
      h.buffs = {};
    }
    g.promoting = 0;
    g.screen = 'promotion';
    return '';
  }
  function promote(g, slot) {
    const h = g.heroes[g.promoting];
    if (g.screen !== 'promotion' || !h) return 'No hero is choosing a skill.';
    if (![7, 8, 9].includes(slot)) return 'Choose a champion skill.';
    h.champions[slot - 7]++;
    h.lastChampion = slot;
    g.promoting++;
    return '';
  }
  // Realms open in order: each one unlocks once the realm before it has been
  // cleared (its boss beaten) at least once. A realm already beaten stays open.
  function zoneOpen(data, i) {
    if (!zones[i]) return false;
    const clears = data?.clears || [];
    return i === 0 || natural(clears[i - 1]) > 0 || natural(clears[i]) > 0;
  }
  function lockReason(i) {
    const before = zones[i - 1];
    return before ? 'Beat ' + foes[before.boss][0] + ' in ' + before.name + ' to unlock ' + zones[i].name + '.' : '';
  }
  function nextFloor(g, zone, data = saveFor.get(g)) {
    if (!['promotion', 'ascent'].includes(g.screen) || g.promoting !== g.heroes.length)
      return 'Choose a skill for every hero.';
    if (g.floor >= 3) return 'The tower is clear.';
    if (!Number.isInteger(zone) || !zones[zone]) return 'Choose a destination.';
    if (data && !zoneOpen(data, zone)) return lockReason(zone);
    g.floor++;
    g.zone = zone;
    if (data) {
      data.highest = Math.max(natural(data.highest), g.floor);
      saveFor.set(g, data);
    }
    g.grid = buildGrid(zone);
    g.path = [];
    g.events = [];
    g.goldGain = 0;
    g.screen = 'map';
    for (const key of ['promoting', 'result', 'log', 'round', 'order', 'next', 'crystalGain'])
      delete g[key];
    refresh(g);
    return '';
  }
  return {
    classes,
    places,
    foes,
    stock,
    rooms,
    zones,
    buildGrid,
    stories,
    quests,
    quest,
    fragment,
    FRAGMENTS,
    conditions,
    lodge,
    values,
    trade,
    innStock,
    catalog,
    stats,
    statCost,
    trees,
    spend,
    actions,
    unlocked,
    styles,
    refresh,
    championChoices,
    levelUp,
    promote,
    nextFloor,
    bond,
    duoPreview,
    duo,
    duos,
    camp,
    regroup,
    known,
    learn,
    zoneOpen,
    lockReason,
    start,
    rowOf,
    rowDamage,
    rowGuard,
    ROW,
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
    bankPoison,
  };
})();
