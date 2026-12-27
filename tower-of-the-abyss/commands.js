/* Combat menu. Skill numbers stay in model order, even when a favourite
   moves to the top of the list. Buttons never spend MP or advance a turn. */
window.Commands = (() => {
  'use strict';
  const baseMain = ['skill-0', 'skills', 'skill-3', 'supplies', 'boost'];
  let main = baseMain;
  const strikes = new WeakMap();
  let favourites = {},
    saveFavourites;
  function profile(preferences, store) {
    favourites = preferences;
    saveFavourites = store;
  }
  let run, battle, hooks, hero, choices, order, expanded, selected, page;
  const panel = () => document.querySelector('.commands.tactics');
  const style = () => strikes.get(hero) || choices?.[0];
  const skill = (i) => DB.skill(run, i, style());
  const key = (i) => 'skill-' + i;
  const slot = (id) => Number(id.split('-')[1]);
  const count = () => (expanded && battle.small ? 4 : 8);
  const rows = () => (expanded ? order.map(key) : main);
  const shortcut = (i) => (hero ? rows()[i] : undefined);
  const button = (id, text, cls, attrs = '') =>
    '<button type="button" class="' +
    cls +
    '" data-act="' +
    id +
    '" ' +
    attrs +
    '>' +
    text +
    '</button>';
  const arrow =
    '<svg aria-hidden="true" viewBox="0 0 16 24"><path d="M4 4l8 8-8 8" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>';
  const star =
    '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m12 2 3 6.2 6.8 1-4.9 4.8 1.2 6.8-6.1-3.2-6.1 3.2L7.1 14 2.2 9.2l6.8-1Z" stroke-linejoin="round" stroke="currentColor" stroke-width="1.7"/></svg>';

  function list(g, scene, api) {
    run = g;
    battle = scene;
    hooks = api;
    hero = DB.current(g);
    expanded = false;
    selected = main[0];
    page = 0;
    if (!hero) return '';
    choices = DB.styles(hero);
    if (!choices.includes(style())) strikes.set(hero, choices[0]);
    order = DB.actions(hero).filter((i) => i !== 0 && i !== 3);
    run.boost = 0;
    main = DB.duoPreview(g) ? [...baseMain.slice(0, 4), 'duo', 'boost'] : baseMain;
    return markup();
  }

  function attack() {
    const type = style();
    const choose = choices.length > 1;
    const step = (dir, label) =>
      button(
        'stance-' + dir,
        arrow,
        'stance ' + dir,
        'aria-label="' + label + ' attack type" title="' + label + ' attack type"',
      );
    const action = button(
      'skill-0',
      hooks.sigil(type) +
        'Attack' +
        (choose ? '' : '<span class="strike-type t-' + type + '">' + type + '</span>'),
      'command skill strike',
      'aria-label="Attack with ' + type + '"',
    );
    return (
      '<div class="strike-row' +
      (choose ? ' adjustable' : '') +
      '">' +
      action +
      (choose
        ? step('prev', 'Previous') +
          button(
            'stance-cycle',
            type,
            'stance-type t-' + type,
            'aria-label="Change ' + type + ' attack type"',
          ) +
          step('next', 'Next')
        : '') +
      '</div>'
    );
  }

  function primary() {
    const total = Object.values(run.items).reduce((sum, n) => sum + n, 0);
    const heading = '<h2>' + DB.classes[hero.id].given + '<small> ' + DB.classes[hero.id].name + '</small></h2>';
    return (
      heading +
      attack() +
      button(
        'skills',
        hooks.sigil('book') +
          'Skills' +
          '<span class="command-extra">' +
          order.length +
          arrow +
          '</span>',
        'command',
        'aria-expanded="false"',
      ) +
      button('skill-3', hooks.sigil('Guard') + 'Defend', 'command skill') +
      button(
        'supplies',
        hooks.sigil('bag') + 'Items' + '<span class="command-extra">' + total + arrow + '</span>',
        'command',
      ) +
      duoRow() +
      boostRow()
    );
  }

  // Boost points: one a turn, up to five banked; spend up to three on an action.
  function boostRow() {
    const bp = hero.bp || 0,
      on = run.boost || 0;
    const pips = [0, 1, 2, 3, 4]
      .map((i) => '<i class="' + (i < on ? 'spend' : i < bp ? 'full' : '') + '"></i>')
      .join('');
    return button(
      'boost',
      '<span class="boost-label">Boost' + (on ? ' ×' + on : '') + '</span><span class="boost-pips">' + pips + '</span>',
      'command boost' + (on ? ' armed' : '') + (bp ? '' : ' low'),
      'aria-label="Boost, ' + on + ' of ' + bp + ' points set"',
    );
  }
  function duoRow() {
    const d = DB.duoPreview(run);
    if (!d) return '';
    return button(
      'duo',
      hooks.sigil(d.type) + '<span class="skill-title">' + d.name + '</span><span class="cost">Duo</span>',
      'command duo' + (d.ready ? ' ready' : ' low'),
      'aria-disabled="' + !d.ready + '" aria-label="Duo technique ' + d.name + ' with ' + d.partnerName + '"',
    );
  }
  function cycleBoost() {
    const most = Math.min(3, hero.bp || 0);
    if (!most) {
      music.sfx('error');
      return;
    }
    run.boost = ((run.boost || 0) + 1) % (most + 1);
    const keep = selected === 'boost' || !panel().querySelector('[data-act="' + selected + '"]') ? 'boost' : selected;
    redraw(keep, run.boost ? 'pick' : 'back');
  }
  function skillRow(i, index) {
    const s = skill(i);
    const low = s.cost > hero.mp;
    const favourite = favourites[hero.id] === i;
    const cost = s.cost ? s.cost + ' MP' : 'Free';
    const pin = favourite ? 'Remove favourite' : 'Favourite ' + s.name;
    return (
      '<div class="skill-row" data-page="' +
      Math.floor(index / count()) +
      '"' +
      (Math.floor(index / count()) === page ? '' : ' hidden') +
      '>' +
      button(
        key(i),
        hooks.sigil(s.type) +
          '<span class="skill-title">' +
          s.name +
          '</span>' +
          '<span class="cost">' +
          cost +
          '</span>',
        'command skill' + (low ? ' low' : ''),
        'aria-disabled="' + low + '" aria-label="' + s.name + ', ' + cost + '. ' + s.tip + '"',
      ) +
      button(
        'favourite-' + i,
        star,
        'favourite',
        'aria-pressed="' + favourite + '" aria-label="' + pin + '" title="' + pin + '"',
      ) +
      '</div>'
    );
  }

  function skillList() {
    const pages = Math.ceil(order.length / count());
    const pager =
      pages > 1
        ? button(
            'skillpage',
            '<span>' + (page + 1) + ' / ' + pages + '</span>' + arrow,
            'skillpage',
            'aria-label="Next page of skills"',
          )
        : '<span class="command-mana">' + hero.mp + ' MP</span>';
    return (
      '<header>' +
      button('skillback', arrow + 'Back', 'skillback') +
      '<h2>Skills</h2>' +
      pager +
      '</header>' +
      order.map(skillRow).join('')
    );
  }

  function markup() {
    const foot = battle.points[run.order[0]].foot;
    const rowCount = expanded ? Math.min(order.length, count()) : 4;
    const y = Math.max(178, Math.min(580 - rowCount * 43, foot - 138));
    return (
      '<section class="commands tactics ' +
      (expanded ? 'skill-list' : 'main-list') +
      '" aria-label="' +
      DB.classes[hero.id].name +
      ' commands" style="--menu-top:' +
      y +
      'rem">' +
      (expanded ? skillList() : primary()) +
      '</section>'
    );
  }

  function showPage(next) {
    if (next === page) return;
    page = next;
    for (const row of panel().querySelectorAll('.skill-row'))
      row.hidden = Number(row.dataset.page) !== page;
    const mark = panel().querySelector('.skillpage span');
    if (mark) mark.textContent = page + 1 + ' / ' + Math.ceil(order.length / count());
  }

  function preview(id) {
    const box = panel(),
      info = document.querySelector('.insight');
    if (!hero || !box || !info) return;
    const pin = id.startsWith('favourite-');
    const current = pin ? key(slot(id)) : id;
    if (expanded && current.startsWith('skill-')) {
      const index = order.indexOf(slot(current));
      if (index < 0) return;
      showPage(Math.floor(index / count()));
    }
    selected = id;
    box
      .querySelectorAll('.command')
      .forEach((el) => el.classList.toggle('pointed', el.dataset.act === current));
    if (id === 'duo') {
      const d = DB.duoPreview(run);
      if (d)
        info.innerHTML =
          '<h3>' +
          d.name +
          ' <small class="' +
          (d.good && DB.known(run, run.enemy.id).includes(d.type) ? 'good' : '') +
          '">Duo with ' +
          d.partnerName +
          ' · ' +
          d.type +
          ' · ' +
          d.damage +
          ' damage' +
          (d.area ? ' to all' : '') +
          '</small></h3><p>' +
          (d.ready ? '' : '<strong class="bad">Needs 2 boost points from both heroes · </strong>') +
          'A joint attack that knocks out two shield pips. Costs 2 boost points from each hero, no MP.</p>';
    } else if (id === 'boost') {
      info.innerHTML =
        '<h3>Boost <small>' +
        (hero.bp || 0) +
        ' points</small></h3><p>Spend up to 3 points on your next action: +50% power each. You gain 1 point every turn.</p>';
    } else if (id === 'supplies') {
      info.innerHTML = '<h3>Items</h3><p>Use supplies without spending your turn.</p>';
    } else if (id === 'skills' || id === 'skillback') {
      info.innerHTML = '<h3>Skills</h3><p>Star a skill to put it first on this hero’s list.</p>';
    } else if (current.startsWith('skill-')) {
      const i = slot(current),
        s = skill(i);
      const hint = s.damage
        ? s.type +
          ' · ' +
          s.damage +
          ' damage' +
          (s.good && DB.known(run, run.enemy.id).includes(s.type) ? ' · Weakness' : s.bad ? ' · Resisted' : '') +
          (s.combo === 'shatter' ? ' · Shatter' : s.combo === 'spread' ? ' · Spread' : '') +
          (s.boost ? ' · Boost ×' + s.boost : '')
        : s.type + (s.boost ? ' · Boost ×' + s.boost : '');
      const state = s.good ? 'good' : s.bad ? 'bad' : '';
      const note = pin
        ? favourites[hero.id] === i
          ? 'Remove favourite'
          : 'Make favourite'
        : s.cost > hero.mp
          ? 'Not enough MP'
          : '';
      info.innerHTML =
        '<h3>' +
        s.name +
        ' <small class="' +
        state +
        '">' +
        hint +
        '</small></h3>' +
        '<p>' +
        (note ? '<strong class="' + (pin ? '' : 'bad') + '">' + note + ' · </strong>' : '') +
        s.tip +
        '</p>';
    }
  }

  function select(id, sound) {
    hooks.updateFocus(id);
    preview(id);
    if (sound) music.sfx(sound);
  }
  function refresh() {
    if (hero && panel()) select(selected);
  }
  function redraw(id, sound) {
    panel().outerHTML = markup();
    select(id, sound);
  }

  function back() {
    if (!expanded || !panel()) return false;
    expanded = false;
    page = 0;
    redraw('skills', 'back');
    return true;
  }

  function act(id) {
    if (!hero || !panel()) return false;
    if (id === 'skills') {
      expanded = true;
      page = 0;
      // Apply the new order upon opening so that starring never moves a row under a pointer.
      const fav = favourites[hero.id];
      order = order.slice().sort((a, b) => Number(b === fav) - Number(a === fav) || a - b);
      redraw(key(order[0]), 'pick');
    } else if (id === 'skillback') return back();
    else if (id === 'boost') cycleBoost();
    else if (id === 'skillpage') {
      const next = (page + 1) % Math.ceil(order.length / count());
      select(key(order[next * count()]), 'move');
    } else if (id.startsWith('favourite-') && expanded) {
      const i = slot(id);
      if (!order.includes(i)) return false;
      const unpin = favourites[hero.id] === i;
      if (unpin) delete favourites[hero.id];
      else favourites[hero.id] = i;
      saveFavourites();
      redraw(key(i), unpin ? 'remove' : 'pick');
      const status = document.querySelector('#announce');
      if (status) status.textContent = skill(i).name + (unpin ? ' unstarred.' : ' saved as favourite.');
    } else if (id === 'stance-prev' || id === 'stance-next' || id === 'stance-cycle') {
      const i = choices.indexOf(style()) + (id === 'stance-next' ? 1 : -1);
      strikes.set(hero, choices[(i + choices.length) % choices.length]);
      redraw('skill-0', 'move');
    } else {
      if (id.startsWith('skill-') || id === 'supplies') preview(id);
      return false;
    }
    return true;
  }

  function navigate(dir, focus) {
    if (!hero || !panel()) return false;
    const pin = focus.startsWith('favourite-');
    const id = pin ? key(slot(focus)) : focus;
    const options = rows();
    const index = options.indexOf(id);
    if (index < 0) return false;
    if (dir === 'left' || dir === 'right') {
      if (id === 'skill-0' && choices.length > 1)
        return act('stance-' + (dir === 'left' ? 'prev' : 'next'));
      if (expanded && (pin || dir === 'right')) select(pin ? id : 'favourite-' + slot(id), 'move');
      else hooks.cycleTarget(dir === 'left' ? -1 : 1);
    } else {
      const next = options[(index + (dir === 'up' ? -1 : 1) + options.length) % options.length];
      select(pin ? 'favourite-' + slot(next) : next, 'move');
    }
    return true;
  }
  return { profile, list, preview, refresh, navigate, act, back, shortcut, style, boost: () => hero && panel() && cycleBoost() };
})();
