'use strict';
/* The Lantern Inn is a safe stop outside the room graph. The saved profile is
   authoritative. The dialog only owns the current page and selection. */
function createInn({
  data,
  activeRun,
  modal,
  button,
  tip,
  warn,
  store,
  updateFocus,
  showGold,
  leaveInn,
  pickDungeon,
}) {
  let page = 'hall',
    hero = 0,
    tab = 'stats',
    node = 0,
    mode = 'buy',
    picked = '',
    returnTo = '';
  let preview = 0,
    shelf = 0;
  const home = () => data.lodge;
  const purse = () => activeRun() || home();
  const profile = () => home().heroes[hero];
  const byId = (id) => DB.catalog.find((i) => i.id === id);
  const owns = (item) => home().bag[item.id] || 0;
  const equipped = (item) => item.owner !== null && home().heroes[item.owner].weapon === item.id;
  const price = (item) => (mode === 'buy' ? item.price : item.sell);
  // Previously purchased gear stays accessible even after the offers change.
  const stock = () =>
    mode === 'buy'
      ? DB.innStock(data, activeRun(), shelf)
      : DB.catalog.filter((i) => i.zone === shelf && owns(i));
  const restCost = 20;
  const needsRest = () => activeRun()?.heroes.some((h) => h.hp < h.maxhp || h.mp < h.maxmp);
  const action = (id, title, cls = '', blocked = false) =>
    button(id, title, cls + (blocked ? ' unavailable' : ''), 'aria-disabled="' + !!blocked + '"');
  const option = (id, html, selected, cls = '') =>
    button(id, html, cls + (selected ? ' on' : ''), 'aria-pressed="' + selected + '"');
  const label = (text) => '<span class="inn-label">' + text + '</span>';
  const line = (caption) => '<div class="inn-kicker">' + royalLine() + caption + royalLine() + '</div>';
  const tabs = (items, current) =>
    '<div class="inn-tabs">' +
    items.map(([key, title]) => option(key, title, current === key)).join('') +
    '</div>';
  const arrow = () => '<i class="inn-chevron">' + uiIcon('arrow') + '</i>';
  const plates = (i, n) =>
    '<span class="rank-pips" aria-hidden="true">' +
    Array.from({ length: n }, (_, j) => '<i class="' + (j < i ? 'lit' : '') + '"></i>').join('') +
    '</span>';
  function open(view, id) {
    hero = id ?? activeRun()?.heroes[0]?.id ?? 0;
    page = view;
    preview = data.zone;
    tab = 'stats';
    node = 0;
    mode = 'buy';
    picked = '';
    returnTo = '';
    music.sfx('pick');
    draw();
  }
  function back() {
    if (page === 'hall') return leaveInn();
    music.sfx('back');
    if (page === 'merchant' && returnTo === 'train') {
      returnTo = '';
      page = 'train';
      draw('armory');
      return;
    }
    const old = page;
    page = 'hall';
    draw(old);
  }
  function draw(focus) {
    const hall = page === 'hall',
      trade = page === 'merchant',
      travel = page === 'dungeons';
    const backTitle = hall
      ? activeRun()
        ? ['shop', 'provisions'].includes(activeRun().screen)
          ? 'Back to shop'
          : 'Back to map'
        : 'Leave inn'
      : returnTo
        ? 'Training'
        : 'Inn';
    const header =
      '<header class="inn-header">' +
      button(hall ? 'exitinn' : 'backinn', uiIcon('arrow') + backTitle, 'inn-back') +
      (hall
        ? button('shrine', TowerExtras.gem() + 'Crystal shrine · ' + data.crystals, 'shrine-link')
        : '<h1>' +
          (page === 'guests'
            ? 'Recruit allies'
            : page === 'hire'
              ? 'Heroes for hire'
              : page === 'shrine'
              ? 'Crystal shrine'
              : travel
                ? 'Choose a dungeon'
                : trade
                  ? 'Merchant'
                  : 'Hero training') +
          '</h1>') +
      '<div class="inn-purse" aria-label="' +
      purse().gold +
      ' gold">' +
      showGold(purse().gold) +
      ' gold</div></header>';
    modal.innerHTML =
      '<section class="lodging inn-' +
      page +
      '" role="dialog" aria-modal="true" aria-label="The Lantern Inn">' +
      '<div class="inn-space">' +
      header +
      (hall
        ? hallView()
        : page === 'guests'
          ? TowerExtras.guestsView(data, activeRun(), button)
          : page === 'hire'
            ? TowerExtras.hireView(data, button)
            : page === 'shrine'
            ? TowerExtras.shrineView(data, button)
            : travel
              ? DungeonViews.selection(data, activeRun(), preview, button)
              : trade
                ? marketView()
                : trainingView()) +
      '</div></section>';

    if (travel)
      modal.querySelector('.lodging').style.setProperty('--selection', DungeonViews.scene(preview));
    if (trade) {
      const roll = modal.querySelector('.goods-roll');
      if (roll && roll.scrollHeight > roll.clientHeight)
        roll.querySelector('.ware.on')?.scrollIntoView({ block: 'nearest' });
    }
    const fallback =
      page === 'guests'
        ? 'guest-0'
        : page === 'hire'
          ? 'hire-6'
          : page === 'shrine'
          ? 'gift-0'
          : travel
            ? 'zone-' + preview
            : hall
              ? 'merchant'
              : trade
                ? picked
                  ? 'ware-' + picked
                  : 'buytab'
                : tab === 'skills'
                  ? 'nodeperk-' + node
                  : 'stats';
    updateFocus(focus && modal.querySelector('[data-act="' + focus + '"]') ? focus : fallback);
  }
  function hallView() {
    const run = activeRun(),
      tired = needsRest();
    const path = (act, glyph, caption, hint, extra = '', blocked = false) =>
      action(
        act,
        '<i class="inn-signet">' +
          uiIcon(glyph) +
          '</i><span><strong>' +
          caption +
          '</strong><small>' +
          hint +
          '</small></span>' +
          extra +
          arrow(),
        'inn-choice',
        blocked,
      );
    return (
      '<div class="welcome">' +
      line('Wayfarer’s Rest') +
      '<h1>The Lantern Inn</h1>' +
      '<div class="inn-list">' +
      path(
        'dungeons',
        'map',
        'Dungeons',
        (run?.path.length && run.zone !== data.zone
          ? run.floor < 3
            ? 'Next floor · '
            : 'Next climb · '
          : 'Selected · ') + DB.zones[data.zone].name,
      ) +
      path(
        'guests',
        'party',
        'Recruit allies',
        TowerExtras.count(data) +
          ' visitors · ' +
          (data.companion == null ? 'Meet the travellers' : TowerExtras.guests[data.companion].name),
      ) +
      path(
        'hire',
        'party',
        'Heroes for hire',
        TowerExtras.hiredCount(data) + ' of 4 joined · Pay in crystals',
      ) +
      path('merchant', 'scale', 'Merchant', 'Buy, sell and equip gear') +
      path('train', 'tree', 'Train heroes', 'Spend XP on stats and AP on skills') +
      path(
        'rest',
        'moon',
        'Rest',
        !run
          ? 'Available between rooms'
          : !tired
            ? 'Your party is fully rested'
            : 'Restore all party HP and MP',
        showGold(restCost),
        !tired || purse().gold < restCost,
      ) +
      '</div><p class="inn-save">' +
      uiIcon('Gold') +
      'Allies, crystals, loot and training stay with you.</p></div>' +
      innTalk(run)
    );
  }
  // Bram's greeting, the keepers' trophies over the bar and a regular's gossip.
  function innTalk(run) {
    const { line, chat, trophies } = Story.inn(data, run);
    return (
      '<aside class="inn-talk"><b>' +
      Story.INNKEEPER +
      '</b><p>“' +
      line +
      '”</p>' +
      (chat ? '<small class="inn-gossip"><b>' + chat[0] + '</b> “' + chat[1] + '”</small>' : '') +
      '</aside>' +
      (trophies.length
        ? '<div class="inn-trophies" title="Trophies of fallen keepers">' +
          trophies.map((t) => '<span>' + t + '</span>').join('') +
          '</div>'
        : '')
    );
  }
  function marketView() {
    const items = stock(),
      buying = mode === 'buy';
    const selected = items.find((o) => o.id === picked);
    const weapons = items.filter((o) => o.owner !== null).length;
    const hint = buying ? 'New stock after each room or floor' : 'Equip or sell your weapons';
    const group = (treasure) => {
      const list = items.filter((o) => (o.owner === null) === treasure);
      if (!list.length) return '';
      return (
        '<div class="goods-group">' +
        (treasure ? label('Treasure') : label('Weapons<small>' + hint + '</small>')) +
        '<div class="goods">' +
        list
          .map((o) =>
            button(
              'ware-' + o.id,
              wareArt(o) +
                showGold(price(o)) +
                (owns(o) ? '<i class="quantity">×' + owns(o) + '</i>' : '') +
                (equipped(o) ? '<i class="worn">' + uiIcon('tick') + '</i>' : ''),
              'ware' + (o.armor ? ' warded' : '') + (o === selected ? ' on' : ''),
              'aria-label="' +
                o.name +
                ', ' +
                price(o) +
                ' gold, ' +
                owns(o) +
                ' owned' +
                (equipped(o) ? ', equipped' : '') +
                (o.armor ? ', inn exclusive, +' + o.armor + ' armor' : '') +
                '" aria-pressed="' +
                (o === selected) +
                '" title="' +
                o.name +
                (o.armor ? ' · Inn exclusive · +' + o.armor + ' armor' : '') +
                '"',
            ),
          )
          .join('') +
        '</div></div>'
      );
    };
    const empty =
      '<div class="market-empty">' +
      uiIcon('bag') +
      '<h3>No loot from here yet</h3><p>Win a battle in ' +
      DB.zones[shelf].name +
      ' or browse another dungeon.</p>' +
      button('buytabempty', 'Browse goods', 'inn-action') +
      '</div>';
    const left =
      '<div class="market-stock">' +
      tabs(
        [
          ['buytab', 'Buy'],
          ['selltab', 'Sell'],
        ],
        mode + 'tab',
      ) +
      '<div class="shelves">' +
      DB.zones.map((z, i) => option('stockzone-' + i, z.name, shelf === i, 'shelf')).join('') +
      '</div>' +
      (items.length
        ? '<div class="goods-roll' +
          (weapons > 12 ? ' full' : '') +
          '">' +
          group(false) +
          group(true) +
          '</div>'
        : empty) +
      '</div>';
    let detail =
      '<div class="no-goods">' + uiIcon('scale') + '<p>Choose an item to see its value.</p></div>';
    if (selected) {
      const o = selected,
        n = owns(o),
        isWorn = equipped(o),
        c = DB.classes[o.owner];
      const old = c ? byId(home().heroes[o.owner].weapon) : null;
      const txt = c ? (o.armor ? 'Warded ' : '') + c.name + ' weapon' : 'Trade treasure';
      const amount = buying ? o.price : o.sell;
      const blocked = buying ? purse().gold < amount : isWorn && n === 1;
      const compare = c
        ? isWorn
          ? 'Equipped by ' + c.name
          : old
            ? 'Equipped · ' +
              old.name +
              ' (+' +
              old.power +
              ' Power' +
              (old.armor ? ', +' + old.armor + ' Armor' : '') +
              ')'
            : 'No weapon equipped'
        : 'Sell value · ' + o.sell + ' gold';
      const why = blocked
        ? buying
          ? 'Need ' + (o.price - purse().gold) + ' more gold to buy'
          : 'Unequip to sell'
        : '';
      detail =
        '<div class="trade-detail' +
        (o.armor ? ' warded' : '') +
        '" style="--tone:' +
        (c?.color || '#ffca77') +
        '">' +
        '<div class="item-light">' +
        wareArt(o) +
        '</div><div class="trade-copy">' +
        label(txt) +
        '<h2>' +
        o.name +
        '</h2><p>' +
        (c ? o.desc : 'Treasure from ' + DB.zones[o.zone].name + '.') +
        '</p>' +
        '<small>' +
        compare +
        '</small><span class="held">Owned × ' +
        n +
        (o.armor ? '<span class="ward-note">' + uiIcon('Guard') + 'Inn exclusive</span>' : '') +
        '</span></div>' +
        '<div class="trade-ctrl">' +
        action('trade', (buying ? 'Buy' : 'Sell') + ' · ' + showGold(amount), 'inn-action', blocked) +
        (c && n ? action('wear', isWorn ? 'Unequip' : 'Equip for ' + c.name, 'inn-action quiet') : '') +
        (why ? '<small>' + why + '</small>' : '') +
        '</div></div>';
    }
    return (
      '<div class="inn-board market-board">' +
      corners() +
      left +
      '<aside class="market-side">' +
      detail +
      '</aside></div>'
    );
  }
  function trainingView() {
    const p = profile(),
      c = DB.classes[hero],
      run = activeRun(),
      gear = byId(p.weapon);
    const strip =
      '<nav class="hero-picks" aria-label="Choose a hero">' +
      DB.classes
        .map((h, i) => {
          if (!DB.unlocked(data, i)) return '';
          const inParty = run?.heroes.some((a) => a.id === i);
          return option(
            'trainee-' + i,
            '<i>' + face(i) + '</i><span>' + h.name + '</span>' + (inParty ? '<small>◆</small>' : ''),
            i === hero,
            'hero-pick',
          );
        })
        .join('') +
      '</nav>';
    const bio =
      '<aside class="training-profile"><div class="hero-paint">' +
      face(hero) +
      '<div>' +
      label(c.role) +
      '<h2>' +
      c.name +
      '</h2></div></div>' +
      '<div class="balances"><span>Lv. ' +
      p.level +
      '</span><b>' +
      p.xp +
      ' XP</b><em>' +
      p.ap +
      ' AP</em></div>' +
      button(
        'armory',
        wareArt(gear) +
          '<div>' +
          label('Weapon') +
          '<strong>' +
          (gear?.name || 'Unequipped') +
          '</strong></div>' +
          arrow(),
        'weapon-link',
      ) +
      '</aside>';
    return (
      strip +
      '<div class="inn-board training-board" style="--tone:' +
      c.color +
      '">' +
      corners() +
      bio +
      '<div class="training-body">' +
      tabs(
        [
          ['stats', 'Stats'],
          ['skills', 'Skill tree'],
        ],
        tab,
      ) +
      (tab === 'skills' ? skillView(p) : statView(p)) +
      '</div></div>'
    );
  }
  function statView(p) {
    const values = DB.values(p);
    return (
      '<p class="level-tip">Spend XP to raise a stat and gain one level.</p><div class="stat-list">' +
      DB.stats
        .map((s, i) => {
          const cost = DB.statCost(p, i),
            r = p.stats[i],
            maxed = r >= s.max;
          return action(
            'stat-' + i,
            talentArt(['hp', 'mp', 'power', 'armor'][i], hero) +
              '<div class="stat-name"><strong>' +
              s.name +
              ' <b>' +
              values[i] +
              '</b></strong><small>' +
              s.desc +
              '</small></div>' +
              plates(r, s.max) +
              '<span class="stat-cost">' +
              (maxed ? 'Max' : cost + ' XP <i>+</i>') +
              '</span>',
            'stat-edit',
            maxed || p.xp < cost,
          );
        })
        .join('') +
      '</div><small class="level-help">Includes your weapon. Temporary bonuses appear in Party.</small>'
    );
  }
  function skillView(p) {
    const list = DB.trees[hero],
      missing = (def) => def.requires.find((i) => !p.nodes[i]);
    const current = list[node],
      rank = p.nodes[node],
      pre = missing(current),
      maxed = rank === current.max;
    const verb = current.max === 1 ? 'Learn' : 'Improve';
    const grid =
      '<div class="skill-paths">' +
      list
        .map((s, i) => {
          const v = p.nodes[i],
            locked = missing(s) !== undefined;
          return option(
            'nodeperk-' + i,
            '<i>' + talentArt(i, hero) + '</i><span>' + s.name + '</span>' + plates(v, s.max),
            i === node,
            'branch' + (locked ? ' locked' : '') + (v ? ' mastered' : ''),
          );
        })
        .join('') +
      '</div>';
    const kind = current.max === 1 ? 'New ability' : 'Rank ' + rank + ' / ' + current.max;
    const info = maxed
      ? 'Mastered'
      : pre !== undefined
        ? 'Requires ' + list[pre].name + ' rank 1'
        : p.ap < current.cost
          ? 'Need ' + (current.cost - p.ap) + ' more AP'
          : '';
    return (
      '<div class="tree-body">' +
      grid +
      '<div class="node-summary">' +
      '<div class="skill-detail">' +
      label(kind) +
      '<h3>' +
      current.name +
      '</h3><p>' +
      current.desc +
      '</p></div>' +
      '<div class="learn-ctrl">' +
      action('learn', maxed ? 'Mastered' : verb + ' · ' + current.cost + ' AP', 'inn-action', !!info) +
      (info && !maxed ? '<small>' + info + '</small>' : '') +
      '</div></div></div>'
    );
  }
  function saved(msg, cue, focus) {
    store();
    draw(focus);
    music.sfx(cue);
    tip(msg);
  }
  function act(id) {
    if (id === 'exitinn' || id === 'backinn') return back();
    const run = activeRun();
    if (id === 'guests' || id === 'shrine' || id === 'hire') {
      page = id;
      music.sfx('pick');
      return draw(page === 'guests' ? TowerExtras.visit(data) : page === 'hire' ? 'hire-6' : 'gift-0');
    }
    if (page === 'hire' && id.startsWith('hire-')) {
      const who = Number(id.slice(5)),
        err = TowerExtras.hire(data, who);
      if (err) return warn(err);
      const c = DB.classes[who];
      saved(c.hero + ' joins your roster!', 'learn', id);
      if (Story.recruits[who])
        Story.show([[c.given, Story.recruits[who]]], {
          kind: 'namecard',
          portrait: face(who),
          title: c.hero,
          subtitle: c.name + ' · ' + c.role,
          done: () => updateFocus(id),
        });
      return;
    }
    if (page === 'guests' && (id.startsWith('guest-') || id.startsWith('answer-'))) {
      const reply = TowerExtras.talk(data, run, id);
      if (reply.error) return warn(reply.error);
      if (reply.msg) return saved(reply.msg, 'learn', reply.focus);
      music.sfx('pick');
      return draw(reply.focus);
    }
    if (page === 'shrine' && id.startsWith('gift-')) {
      const err = TowerExtras.buy(data, Number(id.slice(5)));
      if (err) return warn(err);
      return saved(
        id === 'gift-3' ? 'Saboteur unlocked!' : 'Blessing unlocked for every new climb.',
        'learn',
        id,
      );
    }
    if (id === 'dungeons') {
      preview = data.zone;
      page = 'dungeons';
      music.sfx('pick');
      return draw();
    }
    if (page === 'dungeons') {
      if (id === 'travel') return pickDungeon(preview);
      if (id.startsWith('zone-')) {
        const zone = Number(id.split('-')[1]);
        if (!DB.zoneOpen(data, zone)) return warn(DB.lockReason(zone));
        preview = zone;
        music.sfx('pick');
        draw('travel');
      }
      return;
    }
    if (id === 'rest') {
      if (!run) return warn('Enter the dungeon before resting.');
      if (!needsRest()) return warn('Everyone is fully rested.');
      if (run.gold < restCost) return warn('You need ' + restCost + ' gold to rest.');
      run.gold -= restCost;
      run.heroes.forEach((h) => {
        h.hp = h.maxhp;
        h.mp = h.maxmp;
      });
      return saved('Party fully rested · All HP and MP restored', 'rest', 'rest');
    }
    if (id === 'merchant' || id === 'armory') {
      page = 'merchant';
      const owned = DB.catalog.find((i) => i.owner === hero && owns(i));
      returnTo = id === 'armory' ? 'train' : '';
      mode = returnTo && owned ? 'sell' : 'buy';
      const gear = returnTo ? byId(profile().weapon) || owned : null;
      shelf = gear?.zone ?? run?.zone ?? data.zone;
      const list = stock();
      picked = gear?.id || (returnTo && list.find((o) => o.owner === hero)?.id) || list[0]?.id || '';
    } else if (id.startsWith('stockzone-')) {
      const zone = Number(id.slice(10));
      if (page !== 'merchant' || !DB.zones[zone]) return;
      shelf = zone;
      picked = stock()[0]?.id || '';
    } else if (id === 'train') {
      page = 'train';
      tab = 'stats';
      node = 0;
    } else if (id === 'buytab' || id === 'selltab' || id === 'buytabempty') {
      mode = id === 'selltab' ? 'sell' : 'buy';
      if (!stock().some((o) => o.id === picked)) picked = stock()[0]?.id || '';
    } else if (id.startsWith('ware-')) {
      const key = id.slice(5);
      if (page !== 'merchant' || !stock().some((o) => o.id === key))
        return warn('That item is not on this shelf.');
      picked = key;
    } else if (id === 'trade' || id === 'wear') {
      const item = page === 'merchant' && stock().find((o) => o.id === picked);
      if (!item) return warn('Choose an item first.');
      const kind = id === 'wear' ? (equipped(item) ? 'unequip' : 'equip') : mode;
      const err = DB.trade(data, run, picked, kind);
      if (err) return warn(err);
      const text =
        { buy: 'Bought', sell: 'Sold', equip: 'Equipped', unequip: 'Unequipped' }[kind] +
        ' ' +
        item.name;
      if (!stock().some((o) => o.id === picked)) picked = '';
      return saved(text, id === 'wear' ? 'equip' : 'trade', picked ? 'ware-' + picked : 'selltab');
    } else if (id.startsWith('trainee-')) {
      hero = Number(id.split('-')[1]);
      node = 0;
    } else if (id === 'stats' || id === 'skills') {
      tab = id;
    } else if (id.startsWith('nodeperk-')) {
      node = Number(id.split('-')[1]);
    } else if (id === 'learn' || id.startsWith('stat-')) {
      const train = id === 'learn',
        idx = train ? node : Number(id.split('-')[1]);
      const err = DB.spend(data, run, hero, train ? 'nodes' : 'stats', idx);
      if (err) return warn(err);
      const def = train ? DB.trees[hero][idx] : DB.stats[idx];
      const msg = train
        ? def.name + (def.max === 1 ? ' learned!' : ' · Rank ' + profile().nodes[idx])
        : 'Level ' + profile().level + ' · ' + def.desc;
      return saved(DB.classes[hero].name + ' · ' + msg, 'learn', train ? 'nodeperk-' + idx : id);
    } else return;
    music.sfx('pick');
    // Move directly into the selected panel so the next controller input is predictable.
    if (id === 'skills') return draw('nodeperk-' + node);
    if (id.startsWith('nodeperk-')) return draw('learn');
    if (id.startsWith('ware-')) return draw(returnTo && owns(byId(picked)) ? 'wear' : 'trade');
    draw(id);
  }
  return { open, draw, act, back };
}
