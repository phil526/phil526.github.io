/* The inn remembers visitors, oaths and the last expedition. Only the
   active climb gets a copy of its companion's and shrine's bonuses. */
const TowerExtras = (() => {
  const guests = [
    {
      name: 'Pip Rowan',
      job: 'Bard',
      floor: 1,
      color: '#b0e397',
      boon: 'Road song',
      desc: '+5 max HP for every hero',
      hp: 5,
      quote: 'All the songs about this tower end at the summit. Where should mine end?',
      talk: [
        ['On the throne of the gods.', 'At this table, with all four of us.'],
        ['Count us in. We’ll save you a seat.', 'Only if you sing about me.'],
      ],
      answers: [1, 0],
      next: 'A full table. That’s a chorus I’d sing. Could there be room for one more?',
      retry: 'I’ve sung enough about gods and glory. Tell me who gets home.',
      joined: 'I’ve found a rhyme for “Transcendent”. It only took three verses.',
    },
    {
      name: 'Orin Flint',
      job: 'Smith',
      floor: 1,
      color: '#ffb675',
      boon: 'Riveted mail',
      desc: '+1 armor for every hero',
      armor: 1,
      quote:
        'A strap breaks halfway up and you’re carrying a shield on your back. Pay for my iron and I’ll come along.',
      price: 15,
      joined: 'Tight straps, oiled buckles. That should hold even if you meet a drake.',
    },
    {
      name: 'Sela Vey',
      job: 'Astronomer',
      floor: 2,
      color: '#86d4ff',
      boon: 'Starlight',
      desc: '+5 max MP per hero and 1 shared Ether',
      mp: 5,
      ether: 1,
      quote: 'On the second floor I saw our stars beneath my feet. What do you think that means?',
      talk: [
        ['The tower bends the sky. Let’s chart it.', 'It means we’re already gods.'],
        ['Hide it. The map is worth a fortune.', 'Give it to the next party at the inn.'],
      ],
      answers: [0, 1],
      next: 'And when we have our chart, what will we do with it?',
      retry: 'A star chart only works if someone follows it. Try looking beyond yourself.',
      joined: 'See that blue star? It stayed above us the whole way. I’ll mark it on our chart.',
    },
    {
      name: 'Fen Ashwolf',
      job: 'Wolfguard',
      floor: 3,
      color: '#ff9289',
      boon: 'Pack instinct',
      desc: '+2 power for every hero',
      power: 2,
      quote:
        'A single trail can be luck. Bring me proof that you’ve beaten the guardians of two different dungeons.',
      proof: 2,
      joined: 'Two trails, two fallen kings. The pack will follow you to the last stair.',
    },
  ];
  const gifts = [
    ['Heart of the tower', 'Each hero starts with 10% more HP.', 3, 'hp'],
    ['Field medicine', 'Start each climb with five potions.', 4, 'potion'],
    ['Arcane spring', 'Each hero starts with 3 extra MP.', 5, 'mp'],
    ['Saboteur', 'Unlock a playable alchemist who detonates poison.', 5, 'power'],
  ];
  const gem = () =>
    '<svg class="cryst" viewBox="0 0 24 26" aria-hidden="true"><path fill="#7b40e2" stroke="#e8cfff" d="m12 1 9 7-2 11-7 6-8-6L3 8Z"/><path fill="#c3a4ff" d="m12 1 4 9H8Zm-9 7 5 2-4 9Z"/><path fill="#7ae0ff" d="m8 10 4 15-8-6Z"/><path fill="#eeeaff" d="M3 8l9-7-4 9Z"/><path fill="#b285ff" d="m16 10 5-2-2 11-7 6Z"/><path fill="#744cff" d="m8 10 4 15 4-15Z"/></svg>';
  const unique = (d) => d.clears.filter((n) => n > 0).length;
  const own = (d, i) => d.allies.includes(i);
  const present = (d, i) => own(d, i) || d.highest >= guests[i].floor;
  function ready(d) {
    d.allies = guests.map((_, i) => i).filter((i) => Array.isArray(d.allies) && d.allies.includes(i));
    d.companion = own(d, d.companion) ? d.companion : null;
    d.gifts = gifts.map((_, i) => (i === 3 ? !!d.saboteur : !!d.gifts?.[i]));
    d.summits = Number.isSafeInteger(d.summits) ? d.summits : 0;
  }
  function apply(g, id) {
    if (!g || g.ally != null || !guests[id]) return;
    g.ally = id;
    const ally = guests[id];
    for (const h of g.heroes) {
      if (h.hp) h.hp += ally.hp || 0;
      h.maxhp += ally.hp || 0;
      h.mp += ally.mp || 0;
      h.maxmp += ally.mp || 0;
      h.power += ally.power || 0;
      h.armor += ally.armor || 0;
    }
    g.items.ether += ally.ether || 0;
  }
  function init(g, d) {
    ready(d);
    g.gold += 25;
    for (const h of g.heroes) {
      const hp = d.gifts[0] ? Math.ceil(h.maxhp * 0.1) : 0,
        mp = d.gifts[2] ? 3 : 0;
      h.hp += hp;
      h.maxhp += hp;
      h.mp += mp;
      h.maxmp += mp;
      const inherited = d.legacy?.[h.id];
      if ([7, 8, 9].includes(inherited)) {
        h.champions[inherited - 7] = 1;
        delete d.legacy[h.id];
      }
    }
    if (d.gifts[1]) g.items.potion += 3;
    apply(g, d.companion);
  }
  let pick = 0,
    step = 0,
    rebuffed = false;
  function visit(d, i) {
    pick =
      i ??
      guests.findLastIndex((guest, index) => present(d, index) && guest.floor > 1 && !own(d, index));
    if (pick < 0) pick = d.companion ?? 0;
    step = 0;
    rebuffed = false;
    return 'guest-' + pick;
  }
  const portrait = (i) => '<span class="guest-art guest-' + i + '" aria-hidden="true"></span>';
  function guestsView(d, g, b) {
    const guest = guests[pick],
      signed = own(d, pick),
      active = d.companion === pick,
      here = present(d, pick);
    const selector = guests
      .map((a, i) => {
        const show = present(d, i);
        return b(
          'guest-' + i,
          (show ? portrait(i) : '<span class="mystery">' + uiIcon('gate') + '</span>') +
            '<span><b>' +
            (show ? a.name : 'Unknown visitor') +
            '</b><small>' +
            (show
              ? d.companion === i
                ? 'Selected ally'
                : own(d, i)
                  ? 'Recruited'
                  : a.price
                    ? 'Hire for ' + a.price + ' gold'
                    : a.proof
                      ? 'Prove your worth'
                      : 'Talk to recruit'
              : 'Reach floor ' + a.floor) +
            '</small></span>' +
            (d.companion === i ? uiIcon('tick') : ''),
          'guest-item' + (pick === i ? ' on' : ''),
          'aria-pressed="' + (pick === i) + '"',
        );
      })
      .join('');
    const act = (key, label, cls = '') => b('answer-' + key, label, 'guest-reply ' + cls);
    let replies = '';
    if (signed) {
      replies = active
        ? act('rest', 'Stand down', 'quiet')
        : act('join', g?.ally != null ? 'Choose for next climb' : 'Take as ally', 'lit');
    } else if (guest.price) {
      replies = act('hire', 'Hire for ' + guest.price + ' gold', 'lit');
    } else if (guest.proof) {
      replies = act(
        'proof',
        'Dungeons cleared · ' +
          Math.min(2, unique(d)) +
          ' / 2' +
          (unique(d) >= guest.proof ? ' · Recruit' : ''),
        'lit',
      );
    } else {
      replies = guest.talk[step].map((reply, i) => act(i, reply)).join('');
    }
    const line = signed ? guest.joined : rebuffed ? guest.retry : step ? guest.next : guest.quote;
    const portraitBox = here
      ? '<div class="guest-hero">' +
        portrait(pick) +
        '<div><small>' +
        guest.job +
        '</small><h2>' +
        guest.name +
        '</h2></div></div>'
      : '<div class="guest-hero absent">' + uiIcon('gate') + '</div>';
    const detail = here
      ? '<div class="guest-boon"><b>' +
        guest.boon +
        '</b><p>' +
        guest.desc +
        '</p></div>' +
        '<blockquote>“' +
        line +
        '”</blockquote><div class="replies">' +
        replies +
        '</div>'
      : '<h2>An empty chair</h2><p>Reach floor ' +
        guest.floor +
        ' of the Transcendent Tower to meet this traveller.</p>';
    const note =
      g?.ally != null
        ? 'Travelling with ' + guests[g.ally].name + '. Changes apply on your next climb.'
        : 'Bring one support ally alongside your four heroes. Recruits stay at the inn between climbs.';
    return (
      '<div class="guest-hint">' +
      note +
      '</div><section class="guest-book">' +
      '<nav class="guest-nav">' +
      selector +
      '</nav><div class="guest-board" style="--hue:' +
      guest.color +
      '">' +
      portraitBox +
      '<div class="guest-text">' +
      detail +
      '</div>' +
      corners() +
      '</div></section>'
    );
  }
  function talk(d, g, id) {
    if (id.startsWith('guest-')) return { focus: visit(d, Number(id.slice(6))) };
    const guest = guests[pick],
      key = id.slice(7),
      purse = g || d.lodge;
    if (!present(d, pick)) return {};
    if (own(d, pick)) {
      if (key === 'rest') {
        d.companion = null;
        return {
          msg: g?.ally != null ? 'Next climb · No ally' : 'Ally stood down',
          focus: 'guest-' + pick,
        };
      }
      if (key !== 'join') return {};
    } else {
      if (guest.price) {
        if (key !== 'hire') return {};
        if (purse.gold < guest.price)
          return { error: 'You need ' + (guest.price - purse.gold) + ' more gold.' };
        purse.gold -= guest.price;
      } else if (guest.proof) {
        if (key !== 'proof' || unique(d) < guest.proof)
          return { error: 'Defeat bosses in two different dungeons.' };
      } else {
        if (guest.answers[step] !== Number(key)) {
          step = 0;
          rebuffed = true;
          return { focus: 'answer-0' };
        }
        rebuffed = false;
        if (++step < guest.talk.length) return { focus: 'answer-0' };
      }
      d.allies.push(pick);
    }
    d.companion = pick;
    apply(g, pick);
    return {
      msg: guest.name + (g && g.ally !== pick ? ' will join your next climb.' : ' joins the party!'),
      focus: 'guest-' + pick,
    };
  }
  function shrineView(d, b) {
    return (
      '<div class="guest-hint">Bosses grant crystals. These blessings last forever and apply from your next climb.</div>' +
      '<div class="bless-grid">' +
      gifts
        .map(([name, desc, cost, key], i) => {
          const owned = d.gifts[i],
            locked = i === 3 && d.poisonKills < 10;
          return b(
            'gift-' + i,
            corners() +
              '<div class="bless-art">' +
              (i === 3
                ? face(5)
                : i === 1
                  ? Traders.illustration({ id: 'potion', consumable: true })
                  : talentArt(key, i)) +
              '</div>' +
              '<h3>' +
              name +
              '</h3><p>' +
              desc +
              '</p><small>' +
              (i === 3 ? 'Poison kills · ' + Math.min(10, d.poisonKills) + ' / 10' : 'Party blessing') +
              '</small><span class="bless-cost">' +
              (owned ? uiIcon('tick') + ' Unlocked' : gem() + cost + ' crystals') +
              '</span>',
            'bless ' + (owned ? 'bought' : locked ? 'locked' : ''),
            'aria-disabled="' + (owned || locked || d.crystals < cost) + '"',
          );
        })
        .join('') +
      '</div><div class="shrine-footer">' +
      gem() +
      d.crystals +
      ' crystals available</div>'
    );
  }
  function buy(d, i) {
    const gift = gifts[i];
    if (!gift || d.gifts[i]) return 'Already unlocked.';
    if (i === 3 && d.poisonKills < 10)
      return 'Defeat ' + (10 - d.poisonKills) + ' more foes with poison damage.';
    if (d.crystals < gift[2]) return 'Earn ' + (gift[2] - d.crystals) + ' more crystals from bosses.';
    d.crystals -= gift[2];
    d.gifts[i] = true;
    if (i === 3) d.saboteur = true;
    return '';
  }
  // Heroes for hire: four inn recruits whose skills sit between two founders.
  const hirelings = () => DB.classes.map((c, id) => ({ c, id })).filter((o) => o.c.recruit);
  const hired = (d, id) => Array.isArray(d.recruits) && d.recruits.includes(id);
  const met = (d, c) => (d.clears?.[c.recruit.unlock] || 0) > 0;
  function hireView(d, b) {
    return (
      '<div class="guest-hint">Travellers wait by the hearth. Pay them in crystals and they join your roster for good.</div>' +
      '<div class="hire-grid">' +
      hirelings()
        .map(({ c, id }) => {
          const own = hired(d, id),
            known = met(d, c),
            [a, z] = c.parents.map((p) => DB.classes[p].name);
          return b(
            'hire-' + id,
            corners() +
              '<div class="hire-art">' +
              face(id) +
              '</div><div class="hire-text"><h3>' +
              c.hero +
              '</h3><b>' +
              c.name +
              ' · ' +
              c.role +
              '</b><small>Between the ' +
              a +
              ' and the ' +
              z +
              '</small><p>' +
              c.skills
                .slice(0, 3)
                .map((s) => '<i>' + s[0] + '</i>')
                .join('') +
              '</p><em>' +
              uiIcon('heart') +
              c.hp +
              ' HP · ' +
              uiIcon('mana') +
              c.mp +
              ' MP</em></div><span class="bless-cost">' +
              (own
                ? uiIcon('tick') + ' In your roster'
                : known
                  ? gem() + c.recruit.cost + ' crystals'
                  : 'Beat the ' + DB.zones[c.recruit.unlock].name + ' boss') +
              '</span>',
            'hire-card ' + (own ? 'bought' : known ? '' : 'locked'),
            'style="--c:' + c.color + '" aria-disabled="' + (own || !known || d.crystals < c.recruit.cost) + '"',
          );
        })
        .join('') +
      '</div><div class="shrine-footer">' +
      gem() +
      d.crystals +
      ' crystals available</div>'
    );
  }
  function hire(d, id) {
    const c = DB.classes[id];
    if (!c?.recruit) return 'Nobody by that name.';
    if (hired(d, id)) return c.given + ' already travels with you.';
    if (!met(d, c)) return 'Beat the ' + DB.zones[c.recruit.unlock].name + ' boss to meet ' + c.given + '.';
    if (d.crystals < c.recruit.cost)
      return 'Earn ' + (c.recruit.cost - d.crystals) + ' more crystals from bosses.';
    d.crystals -= c.recruit.cost;
    d.recruits = [...(Array.isArray(d.recruits) ? d.recruits : []), id];
    return '';
  }
  function promotion(g, b) {
    const i = g.promoting,
      h = g.heroes[i],
      c = DB.classes[h.id],
      final = g.floor === 3;
    const strip = g.heroes
      .map(
        (a, k) =>
          '<span class="promotion-face ' +
          (i === k ? 'current' : i > k ? 'done' : '') +
          '">' +
          face(a.id) +
          (k < i ? uiIcon('tick') : '') +
          '</span>',
      )
      .join('');
    const cards = DB.championChoices(final ? { ...h, champions: [0, 0, 0] } : h)
      .map((s, k) =>
        b(
          'promote-' + s.slot,
          '<span class="badge-art">' +
            talentArt(k * 2, h.id) +
            '</span><span class="learn-rank">' +
            (s.rank ? 'Upgrade to rank ' + (s.rank + 1) : final ? 'Inherit next run' : 'New skill') +
            '</span><h3>' +
            s.name +
            '</h3><p>' +
            s.desc +
            '</p>' +
            corners(),
          'promotion-card',
        ),
      )
      .join('');
    return (
      '<section class="ascendent" style="--tone:' +
      c.color +
      '">' +
      '<div class="floor-won">Floor ' +
      g.floor +
      ' cleared <i></i>' +
      gem() +
      ' +' +
      g.crystalGain +
      ' crystals</div>' +
      '<h1>Party level up</h1><div class="promotion-stats">All heroes · +8 HP · +3 MP · +2 power · +1 armor</div>' +
      '<div class="promotion-line">' +
      strip +
      '</div><h2>' +
      c.name +
      ' · Level ' +
      h.level +
      '</h2>' +
      '<p>' +
      (final
        ? 'Choose a skill to start this hero’s next climb at rank 1.'
        : 'Choose a skill for the rest of this climb.') +
      '</p>' +
      '<div class="promotion-cards">' +
      cards +
      '</div></section>'
    );
  }
  return {
    ready,
    init,
    guests,
    gem,
    visit,
    guestsView,
    talk,
    shrineView,
    buy,
    hireView,
    hire,
    hirelings,
    hiredCount: (d) => hirelings().filter(({ id }) => hired(d, id)).length,
    promotion,
    count: (d) => guests.filter((a, i) => present(d, i)).length,
    portrait,
  };
})();
