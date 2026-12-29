(() => {
  'use strict';
  const $ = (s) => document.querySelector(s),
    $$ = (s) => Array.from(document.querySelectorAll(s));
  const stage = $('#game'),
    modal = $('#modal'),
    hud = $('#hud');
  const { classes, stock, foes, places } = DB;
  let front = 'title',
    files = [],
    mode = 'load',
    pending,
    slot = null,
    saveStatus = '',
    intro,
    landscape = '',
    inn,
    data = {},
    muted = Saves.muted(),
    g = null,
    squad = [],
    arranging = false,
    formation = [],
    held = -1,
    dialog = '',
    selected = 0,
    bagKey = '',
    busy = false,
    show = null,
    gamepad = false,
    keyboard = false,
    focusID = '',
    previous = '',
    toastID,
    lastScreen = '',
    padStates = {},
    enemyTimer;
  let previewZone = 0;
  let campHeld = -1;
  // Battle speed (1x / 2x) and auto battle are kept per device.
  const prefs = (() => {
    try {
      return JSON.parse(localStorage.getItem('abyss-battle') || '{}');
    } catch {
      return {};
    }
  })();
  let speed = prefs.speed === 2 ? 2 : 1,
    autoBattle = !!prefs.auto,
    autoTimer = 0;
  function savePrefs() {
    try {
      localStorage.setItem('abyss-battle', JSON.stringify({ speed, auto: autoBattle }));
    } catch {}
  }
  const screen = () => front || g?.screen || (arranging ? 'formation' : 'roster');
  const activeRun = () => (g && !['victory', 'defeat'].includes(g.screen) ? g : null);
  function store() {
    if (!slot || busy) return;
    const run = activeRun();
    const next = Saves.write(slot, { run, data, muted, squad: g ? [] : squad });
    if (next !== saveStatus && next !== 'saved')
      tip(
        next === 'temporary'
          ? 'Storage unavailable. Saves last only in this tab.'
          : 'Slot changed in another tab. Return to the title to reload.',
      );
    saveStatus = next;
  }
  function selectFile(file, fresh) {
    if (Saves.read(file.id).source !== file.source) {
      showSlots(mode);
      return warn('This slot changed. Choose a slot again.');
    }
    const saved = fresh ? {} : file;
    data = { wins: 0, best: 0, runs: 0, ...saved.data };
    g = DB.restore(saved.run || null);
    DB.lodge(data, activeRun());
    TowerExtras.ready(data);
    if (!Number.isInteger(data.zone) || !DB.zones[data.zone]) data.zone = g?.zone || 0;
    data.clears = DB.zones.map((_, i) =>
      Math.max(0, Math.floor(Number(data.clears?.[i] ?? (i === 0 ? data.wins : 0)) || 0)),
    );
    // Older saves could pick any realm; point them back at the furthest open one.
    if (!DB.zoneOpen(data, data.zone) && activeRun()?.zone !== data.zone)
      data.zone = DB.zones.reduce((best, _, i) => (DB.zoneOpen(data, i) ? i : best), 0);
    data.favourites ??= fresh ? {} : Saves.favourites(file);
    Commands.profile(data.favourites, store);
    squad =
      !g && Array.isArray(saved.squad)
        ? [...new Set(saved.squad)].filter((i) => classes[i] && DB.unlocked(data, i)).slice(0, 4)
        : [];
    inn = makeInn();
    previewZone = data.zone;
    selected = 0;
    saveStatus = '';
    slot = file;
    front = '';
    music.sfx('pick');
    if (fresh) {
      store();
      render();
      showIntro();
    } else render();
  }
  function toTitle() {
    clearTimeout(enemyTimer);
    clearTimeout(toastID);
    $('#toast').classList.remove('show');
    dialog = previous = bagKey = '';
    modal.replaceChildren();
    hud.inert = stage.inert = false;
    currentBattle = action = slot = g = inn = pending = null;
    data = {};
    squad = [];
    arranging = false;
    front = 'title';
    render();
  }
  function showSlots(which) {
    mode = which;
    front = 'slots';
    music.sfx('pick');
    render();
  }
  // The anime films (cinema.js); the painted slideshow stays as the fallback.
  function film(queue, party, done) {
    hud.inert = stage.inert = true;
    music.mute(true);
    Cinema.play(queue, {
      muted,
      party,
      pad: gamepad,
      done(played) {
        hud.inert = stage.inert = false;
        music.mute(muted);
        done(played);
        updateFocus(defaultFocus());
      },
    });
  }
  function showSlides() {
    front = 'prologue';
    intro = Opening.begin(reduced.matches);
    render();
  }
  function showIntro() {
    if (front === 'title' || front === 'slots') render();
    film(['intro'], [], (played) => {
      if (!played) return showSlides();
      // A new file lands on the innkeeper's ledger: the real hero select.
      render();
    });
  }
  function storyControl(id) {
    if (id === 'skipintro' || (id === 'nextintro' && intro.scene === Opening.count - 1)) {
      intro = null;
      front = slot ? '' : 'title';
      return render();
    }
    if (id === 'pauseintro') {
      intro.paused = !intro.paused;
      Opening.playControl(intro);
      return;
    }
    if (id !== 'nextintro' && id !== 'previntro') return;
    intro.scene += id === 'nextintro' ? 1 : -1;
    intro.elapsed = 0;
    intro.scene = Math.max(0, intro.scene);
    drawFront();
    updateFocus(id === 'previntro' && intro.scene === 0 ? 'nextintro' : id);
  }
  function drawFront() {
    if (front === 'prologue') {
      stage.innerHTML = Opening.story(intro, button, !!slot);
      Opening.playControl(intro);
    } else {
      files = Saves.list();
      stage.innerHTML = Opening.home(front, files, mode, button);
    }
  }
  function frontAction(id) {
    if (id === 'title') return toTitle();
    if (id === 'newgame' || id === 'loadgame') return showSlots(id === 'newgame' ? 'new' : 'load');
    if (id === 'prologue') return showIntro();
    if (front !== 'slots') return;
    const file = files[number(id) - 1];
    if (!file) return;
    if (actName(id) === 'loadslot') {
      if (file.damaged) return warn('This slot could not be read.');
      return selectFile(file, false);
    }
    if (actName(id) === 'newslot') {
      if (file.empty) return selectFile(file, true);
      pending = file;
      openDialog('replace');
    }
  }
  const realm = () => DB.zones[g?.zone ?? data.zone];
  function pickDungeon(i) {
    if (!DB.zones[i]) return;
    if (!DB.zoneOpen(data, i)) return warn(DB.lockReason(i));
    data.zone = i;
    const run = activeRun();
    if (run && !run.path.length && run.zone !== i) {
      run.zone = i;
      run.grid = DB.buildGrid(i);
      run.screen = 'provisions';
      defaultLane();
    }
    if (!run && g) {
      g = null;
      squad = [];
      arranging = false;
    }
    leaveInn();
    if (run?.path.length && run.zone !== i)
      tip((run.floor < 3 ? 'Next floor · ' : 'Next climb · ') + DB.zones[i].name);
    if (!run) updateFocus(squad.length === 4 ? 'start' : 'hero-0');
  }
  function settleRun() {
    if (!g || g.banked) return;
    if (g.screen === 'victory') data.summits++;
    g.banked = true;
  }
  function visitInn(view = 'hall', hero) {
    if (busy || !['map', 'roster', 'victory', 'defeat', 'shop', 'provisions'].includes(screen())) return;
    if (!dialog) previous = focusID;
    $('#toast').classList.remove('show');
    dialog = 'inn';
    hud.inert = stage.inert = true;
    music.scene('inn');
    inn.open(view, hero);
    const secret = Story.innkeeper(data);
    if (secret) {
      store();
      Story.show(secret, { kind: 'inn', title: Story.INNKEEPER, subtitle: 'The innkeeper' });
    }
  }
  function leaveInn() {
    dialog = '';
    modal.replaceChildren();
    hud.inert = stage.inert = false;
    music.sfx('back');

    clearTimeout(toastID);
    $('#toast').classList.remove('show');
    const keep = previous;
    render();
    if (keep && document.querySelector('[data-act="' + keep + '"]')) updateFocus(keep);
  }
  music.mute(muted);
  const actName = (id) => id.split('-')[0];
  const number = (id) => Number(id.split('-')[1]);
  const button = (id, content, css = 'btn', attrs = '') =>
    '<button type="button" class="' +
    css +
    '" data-act="' +
    id +
    '" ' +
    attrs +
    '>' +
    content +
    '</button>';
  const primary = (id, label, iconName) =>
    button(id, (iconName ? icon(iconName) : '') + label, 'btn primary');
  const tool = (id, label, key) =>
    button(id, uiIcon(key), 'btn tool icononly', 'aria-label="' + label + '" title="' + label + '"');
  const head = (t) => '<h1 class="heading"><i></i>' + t + '<i></i></h1>';
  const span = (s, css = '') => '<span class="' + css + '">' + s + '</span>';
  const stack = (html, cls = '') => '<div class="column ' + cls + '">' + html + '</div>';
  const row = (html, cls = '') => '<div class="row ' + cls + '">' + html + '</div>';
  const panel = (html, cls = '') => '<section class="panel ' + cls + '">' + html + '</section>';
  const strong = (s) => '<b>' + s + '</b>';
  const spr = (id) =>
    '<i class="sprite face ' +
    (id === 5 ? 'alchemist' : '') +
    '" aria-hidden="true" style="--image:' +
    id * 25 +
    '%"></i>';
  const heroName = (h) => classes[h.id].given;
  const showGold = (n) => span(icon('gold') + ' ' + n, 'money');
  const lit = (content, color) => '<span style="color:' + color + '">' + content + '</span>';
  const makeInn = () =>
    createInn({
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
    });
  const innButton = () =>
    button('inn', uiIcon('inn') + 'Inn', 'tool btn innlink', 'title="Visit the inn (H)"');
  function sparks(id) {
    let html = '';
    for (let i = 0; i < 23; i++) {
      const x = (i * 61 + i * i * 3 + id * 31 + 4) % 98,
        y = (i * 37 + i * i * 7 + id * 19 + 4) % 94;
      html +=
        '<i class="spark ' +
        (i % 5 ? '' : 'cross') +
        '" style="--x:' +
        x +
        '%;--y:' +
        y +
        '%;--s:' +
        (i % 5 ? 2 + (i % 3) : 9) +
        'rem;--t:' +
        (1.1 + (i % 4) * 0.45) +
        's;--delay:-' +
        (i + id) * 0.17 +
        's"></i>';
    }
    return html;
  }
  function drawHUD() {
    let left = row(
      button('guide', uiIcon('book') + 'How to play', 'tool btn guide') + (!g ? innButton() : ''),
    );
    if (front) left = '<span></span>';
    if (g && !['victory', 'defeat'].includes(screen())) {
      left = row(
        button('bag', uiIcon('bag') + 'Bag', 'tool btn') +
          button('party', uiIcon('party') + 'Party', 'tool btn') +
          (['map', 'shop', 'provisions'].includes(screen()) ? innButton() : '') +
          (screen() === 'combat'
            ? button('speed', '<b>' + speed + '×</b>Speed', 'tool btn pace' + (speed > 1 ? ' on' : '')) +
              button('auto', '<b>' + (autoBattle ? 'On' : 'Off') + '</b>Auto', 'tool btn pace' + (autoBattle ? ' on' : ''))
            : '') +
          showGold(g.gold),
      );
    }
    hud.innerHTML =
      left +
      row(
        tool('audio', muted ? 'Turn sound on' : 'Mute sound', muted ? 'muted' : 'sound') +
          (document.fullscreenEnabled ? tool('full', 'Toggle fullscreen', 'expand') : '') +
          tool('menu', 'Game menu', 'menu'),
      );
  }

  function drawRoster() {
    const cards = classes
      .map((c, i) => {
        if (!DB.unlocked(data, i)) return '';
        const profile = data.lodge.heroes[i],
          [hp, mp] = DB.values(profile);
        const heir = data.heirloom?.id === i;
        const role = ['Slash', 'Guard', 'Light', 'Dagger', 'Staff', 'Leaf', 'Slash', 'Guard', 'Staff', 'Light'][i];
        const label = '<h2>' + c.hero + '</h2>' + span(c.name + ' · ' + c.role, 'role');
        const art = face(i) + span(uiIcon(role), 'classseal');
        const guide = TowerExtras.guests[data.companion];
        const stats = row(
          span(icon('heart') + (hp + (data.gifts[0] ? Math.ceil(hp * 0.1) : 0) + (guide?.hp || 0))) +
            span(icon('mana') + (mp + (data.gifts[2] ? 3 : 0) + (guide?.mp || 0))),
          'statline',
        );
        return button(
          'hero-' + i,
          art +
            (profile.level > 1 ? span('Lv. ' + profile.level, 'char-level') : '') +
            stack(label + stats, 'heroname') +
            corners() +
            (heir ? span(icon('star'), 'heir') : '') +
            span(uiIcon('tick'), 'mark'),
          'card charter',
          'style="--c:' +
            c.color +
            ';--stagger:' +
            i * 55 +
            'ms" aria-label="' +
            c.name +
            ', ' +
            c.role +
            ', ' +
            hp +
            ' HP, ' +
            mp +
            ' MP"',
        );
      })
      .join('');
    const logo =
      '<div class="crest">' +
      row(royalLine() + '<i></i>' + royalLine(), 'subtitle') +
      '<h1>Spire <span>of the</span> Fallen Star</h1></div>';
    const headline = row('<i></i>Choose your party' + span('0 / 4', 'count') + '<i></i>', 'assemble');
    stage.innerHTML = stack(
      logo +
        headline +
        row(cards, 'cards' + (data.saboteur ? ' expanded-party' : '')) +
        row(
          button(
            'destination',
            uiIcon('map') +
              '<span><small>Floor 1 of 3</small><b>' +
              realm().name +
              '</b></span>' +
              uiIcon('arrow'),
            'destination',
            'title="Choose a dungeon at the Lantern Inn"',
          ) + button('start', uiIcon('gate') + 'Enter Tower' + corners(), 'embark'),
          'launch',
        ) +
        '<div class="keys"></div>',
      'roster arrive',
    );
    refreshRoster();
    hintKeys();
    if (data.heirloom)
      tip(classes[data.heirloom.id].given + ' starts with ' + data.heirloom.perk.name + '.');
    if (data.tonic) tip('An extra potion awaits your next party.');
  }

  function hintKeys() {
    if (dialog === 'mixer') $('.mix-hint').textContent = Mixer.hint(muted, gamepad);
    const keys = $('.keys');
    if (!keys) return;
    const arrow = uiIcon('arrow');
    keys.innerHTML = gamepad
      ? '<span><kbd>D-pad</kbd> Move</span><span><kbd>A</kbd> Select</span><span><kbd>Start</kbd> Enter</span>'
      : '<span><kbd class="flip">' +
        arrow +
        '</kbd><kbd>' +
        arrow +
        '</kbd> Move</span><span><kbd>Space</kbd> Select</span><span><kbd>Enter</kbd> Start</span>';
  }
  function refreshRoster() {
    $$('.card').forEach((el, i) => {
      el.classList.toggle('chosen', squad.includes(i));
      el.setAttribute('aria-pressed', squad.includes(i));
    });
    $('.launch .embark').classList.toggle('ready', squad.length === 4);
    $('.count').textContent = squad.length + ' / 4';
  }
  function drawFormation() {
    stage.innerHTML = Formation.view({ formation, held, classes, button, span, uiIcon, corners });
    hintKeys();
  }
  function toggleHero(i) {
    if (squad.includes(i)) {
      squad.splice(squad.indexOf(i), 1);
      music.sfx('remove');
    } else if (squad.length < 4) {
      squad.push(i);
      music.sfx('pick');
    } else return warn('Party full! Deselect a hero to swap.');
    refreshRoster();
    store();
  }
  function start() {
    if (squad.length < 4)
      return warn(
        'Choose ' +
          (4 - squad.length) +
          ' more ' +
          (squad.length === 3 ? 'hero' : 'heroes') +
          ' to enter.',
      );
    if (!arranging) {
      formation = Formation.recommend(squad);
      held = -1;
      arranging = true;
      music.sfx('pick');
      render();
      return;
    }
    arranging = false;
    const climb = !data.seenClimb && !(data.zone || 0);
    g = DB.start(formation, data);
    g.screen = 'provisions';
    if (data.heirloom && squad.includes(data.heirloom.id)) delete data.heirloom;
    delete data.tonic;
    data.runs++;
    music.sfx('start');
    defaultLane();
    if (climb) data.seenClimb = true;
    render();
    // The first climb: the party walks the garden and steps onto Ember Keep.
    if (climb) film(['climb'], formation.slice(0, 4), () => render());
  }
  function tip(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastID);
    toastID = setTimeout(() => t.classList.remove('show'), 2250);
  }
  function warn(msg) {
    music.sfx('error');
    tip(msg);
  }
  function render() {
    clearTimeout(enemyTimer);
    const now = screen();
    document.body.dataset.scene = now;
    const place = g?.path?.length || 0;
    const zone = g?.zone ?? data.zone ?? 0;
    document.body.dataset.zone = zone;
    document.body.dataset.boss =
      now === 'combat' && place === 6 ? (g.enemy.enraged ? 'enraged' : 'boss') : '';
    document.body.style.setProperty('--vista', DungeonViews.scene(zone));
    landscape = zone
      ? DungeonViews.lands[zone]
      : place === 6
        ? 'summit'
        : place <= 2
          ? 'garden'
          : 'keep';
    document.body.style.setProperty(
      '--land',
      'var(--' + (landscape === 'garden' ? 'court' : landscape) + ')',
    );
    document.body.style.setProperty('--land-zoom', (GROUND[landscape] || GROUND.keep)[1]);
    $('#world').style.transform = '';
    $('#world').style.transformOrigin = 'center center';
    if (now !== 'combat') HD2D.leave();
    music.scene(
      now === 'combat'
        ? g.enemy.id === 'sovereign'
          ? 'final'
          : (g.enemy.type === 'boss' ? 'boss' : 'battle') + (zone || '')
        : front === 'prologue'
          ? 'prologue'
          : activeRun() && !front
            ? 'field' + (zone || '')
            : 'menu',
    );
    drawHUD();
    if (front) drawFront();
    else if (now === 'roster') drawRoster();
    else if (now === 'formation') drawFormation();
    else if (now === 'provisions' || now === 'shop')
      stage.innerHTML = Traders.view(g, button, now === 'shop');
    else if (now === 'promotion') stage.innerHTML = TowerExtras.promotion(g, button);
    else if (now === 'ascent') {
      const next = g.floor + 1;
      stage.innerHTML =
        '<section class="lodging inn-dungeons" style="--selection:' +
        DungeonViews.scene(previewZone) +
        '"><div class="inn-space"><header class="inn-header">' +
        button('menu', uiIcon('menu') + 'Menu', 'inn-back') +
        '<h1>Choose floor ' +
        next +
        '</h1><div class="inn-purse">' +
        showGold(g.gold) +
        ' gold</div></header>' +
        DungeonViews.selection(data, null, previewZone, button, next) +
        '</div></section>';
    } else if (now === 'combat') drawBattle();
    else if (now === 'map') {
      if (!g.grid[g.path.length]?.[selected] || !DB.available(g, g.grid[g.path.length][selected]))
        defaultLane();
      drawMap();
    } else if (now === 'reward') drawReward();
    else drawRoom();
    if (dialog) drawDialog();
    if (now !== lastScreen) {
      lastScreen = now;
      $('#announce').textContent = now;
    }
    if (!front) store();
    updateFocus(defaultFocus());
  }
  function defaultFocus() {
    if (dialog) return modal.querySelector('[data-act]:not(.x)')?.dataset.act || 'close';
    switch (screen()) {
      case 'prologue':
        return 'nextintro';
      case 'slots':
      case 'title':
        return stage.querySelector('[data-default]')?.dataset.act;
      case 'roster':
        return 'hero-0';
      case 'formation':
        return 'start';
      case 'ascent':
        return 'zone-' + previewZone;
      case 'shop':
      case 'provisions':
        return 'trader-stock';
      case 'combat':
        return 'skill-0';
      case 'map':
        return 'node-' + selected;
      default:
        return stage.querySelector('[data-act]')?.dataset.act;
    }
  }
  function updateFocus(id) {
    $$('.focus').forEach((el) => el.classList.remove('focus'));
    focusID = id || '';
    const el = focusID && (dialog ? modal : document).querySelector('[data-act="' + focusID + '"]');
    if (keyboard && !dialog && screen() === 'combat' && !busy && el?.classList.contains('command'))
      Commands.preview(id);
    if (el && keyboard) {
      el.classList.add('focus');
      if (dialog === 'mixer') el.focus({ preventScroll: true });
      if (dialog || el.closest('.tr-spares')) el.scrollIntoView({ block: 'nearest' });
    }
  }
  function navigate(dir) {
    keyboard = true;
    if (!dialog && !busy && screen() === 'combat' && DB.current(g) && Commands.navigate(dir, focusID))
      return;
    const scope = dialog ? modal : document;
    let buttons = Array.from(scope.querySelectorAll('[data-act]')).filter((b) => b.offsetWidth);
    const el = buttons.find((b) => b.dataset.act === focusID);
    if (!el) return updateFocus(defaultFocus());
    if (dialog === 'mixer' && el.type === 'range' && (dir === 'left' || dir === 'right')) {
      Mixer.adjust(el, dir === 'left' ? -5 : 5);
      return updateFocus(focusID);
    }
    const box = (b) => {
      const r = b.getBoundingClientRect();
      return [r.left + r.width / 2, r.top + r.height / 2];
    };
    const [cx, cy] = box(el);
    let best = Infinity,
      chosen;
    for (const b of buttons) {
      if (b === el) continue;
      const [x, y] = box(b),
        d = dir === 'left' ? cx - x : dir === 'right' ? x - cx : dir === 'up' ? cy - y : y - cy;
      const side = Math.abs(['left', 'right'].includes(dir) ? cy - y : cx - x);
      if (d < 5 || side > d * 3) continue;
      const score = d + side * 2;
      if (score < best) {
        best = score;
        chosen = b;
      }
    }
    if (chosen) {
      updateFocus(chosen.dataset.act);
      music.sfx('move');
    } else updateFocus(focusID);
  }
  function setMode(pad) {
    keyboard = true;
    if (gamepad !== pad) {
      gamepad = pad;
      hintKeys();
    }
    $$('.hover').forEach((el) => el.classList.remove('hover'));
  }
  document.addEventListener('pointerover', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el || el.contains(e.relatedTarget)) return;
    el.classList.add('hover');
    if (el.classList.contains('command') && !busy && !dialog && e.pointerType !== 'touch') {
      focusID = el.dataset.act;
      Commands.preview(focusID);
    }
    if (el.dataset.act.startsWith('hero-')) music.sfx('move');
  });
  document.addEventListener('pointermove', () => {
    if (keyboard) {
      keyboard = false;
      updateFocus(focusID);
    }
    if (gamepad) {
      gamepad = false;
      hintKeys();
    }
  });
  document.addEventListener('pointerout', (e) => {
    const el = e.target.closest('[data-act]');
    if (el && !el.contains(e.relatedTarget)) el.classList.remove('hover');
  });
  document.addEventListener('pointerdown', () => {
    music.unlock();
    keyboard = false;
  });
  modal.addEventListener('input', (e) => {
    if (dialog === 'mixer' && e.target.type === 'range') Mixer.adjust(e.target);
  });
  modal.addEventListener('focusin', (e) => {
    if (dialog === 'mixer' && e.target.dataset.act !== focusID) updateFocus(e.target.dataset.act);
  });
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (el?.type === 'range') return;
    if (el && el.tagName !== 'A') {
      el.blur();
      activate(el.dataset.act);
    } else if (e.target === modal && dialog) closeDialog();
  });
  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const key = e.key.toLowerCase(),
      dir = {
        arrowup: 'up',
        arrowdown: 'down',
        arrowleft: 'left',
        arrowright: 'right',
        w: 'up',
        a: 'left',
        s: 'down',
        d: 'right',
      }[key];
    music.unlock();
    if (Story.active) {
      e.preventDefault();
      if (!e.repeat && key === 'backspace') Story.close();
      return;
    }
    if (Cinema.active) {
      e.preventDefault();
      if (e.repeat) return;
      if ([' ', 'enter', 'escape', 'backspace'].includes(key)) Cinema.skip();
      else if (key === 'm') {
        muted = !muted;
        Saves.mute(muted);
        Cinema.mute(muted);
      }
      return;
    }
    if (key === 'tab' && !dialog && !busy && screen() === 'combat' && DB.current(g)) {
      e.preventDefault();
      setMode(false);
      cycleTarget(e.shiftKey ? -1 : 1);
      return;
    }
    if (key === 'tab') {
      keyboard = false;
      updateFocus(focusID);
      return;
    }
    if (e.target.matches('button,a') && !keyboard && (key === 'enter' || key === ' ')) return;
    if (
      !dir &&
      ![' ', 'enter', 'escape', 'm', 'i', '?', 'h', 'b', 'f', 'u', '1', '2', '3', '4', '5', '6', '7', '8'].includes(key)
    )
      return;
    e.preventDefault();
    setMode(false);
    if (dir) return navigate(dir);
    if (e.repeat) return;
    if (key === 'escape') return back();
    if (key === 'm') return activate('audio');
    if (key === 'h' && !dialog) return activate('inn');
    if (key === '?' && !dialog && front !== 'prologue') return activate('guide');
    if (key === 'i' && !dialog && g) return activate('bag');
    if (g && !dialog && screen() === 'combat' && ['b', 'f', 'u'].includes(key))
      return activate({ b: 'boost', f: 'speed', u: 'auto' }[key]);
    if (!dialog && front === 'slots' && Number(key)) {
      const el = stage.querySelectorAll('.file-button')[Number(key) - 1];
      if (el) activate(el.dataset.act);
      return;
    }
    if (!dialog && Number(key)) {
      const i = Number(key) - 1,
        name = { roster: 'hero', formation: 'slot', reward: 'claim', combat: 'skill', map: 'node' }[screen()];
      if (!name) return;
      const id = screen() === 'combat' ? Commands.shortcut(i) : name + '-' + i;
      if (stage.querySelector('[data-act="' + id + '"]')) {
        updateFocus(id);
        activate(id);
      }
      return;
    }
    if (key === ' ' || key === 'enter') {
      if (
        !dialog &&
        key === 'enter' &&
        screen() === 'roster' &&
        squad.length === 4 &&
        focusID.startsWith('hero-')
      )
        return start();
      activate(focusID || defaultFocus());
    }
  });
  function pollPads(t) {
    if (!navigator.getGamepads) return;
    let pad;
    try {
      pad = Array.from((globalThis.TrocaderoPad?.read() ?? navigator.getGamepads())).find((p) => p?.connected);
    } catch {
      return;
    }
    if (!pad) {
      padStates = {};
      return;
    }
    const b = (i) => pad.buttons[i]?.pressed;
    const keys = {
      left: b(14) || pad.axes[0] < -0.55,
      right: b(15) || pad.axes[0] > 0.55,
      up: b(12) || pad.axes[1] < -0.55,
      down: b(13) || pad.axes[1] > 0.55,
      ok: b(0),
      back: b(1),
      start: b(9),
      bag: b(2),
      guide: b(3),
      inn: b(4),
      target: b(5),
      view: b(8),
      stick: b(10),
      rstick: b(11),
    };
    for (const [k, on] of Object.entries(keys)) {
      if (!on) {
        delete padStates[k];
        continue;
      }
      const direction = ['left', 'right', 'up', 'down'].includes(k);
      if (padStates[k] && (!direction || t < padStates[k])) continue;
      padStates[k] = t + (padStates[k] ? 155 : 380);
      setMode(true);
      music.unlock();
      if (Cinema.active) {
        if (['ok', 'back', 'start'].includes(k)) Cinema.skip();
        continue;
      }
      if (Story.active) {
        if (k === 'ok') Story.next();
        else if (k === 'back' || k === 'start') Story.close();
        continue;
      }
      if (direction) navigate(k);
      else if (
        (k === 'target' || k === 'inn') &&
        !dialog &&
        !busy &&
        screen() === 'combat' &&
        DB.current(g)
      )
        cycleTarget(k === 'inn' ? -1 : 1);
      else if (['view', 'stick', 'rstick'].includes(k)) {
        if (g && !dialog && screen() === 'combat') activate({ view: 'boost', stick: 'speed', rstick: 'auto' }[k]);
      } else if (k === 'back') back();
      else if (k === 'ok') activate(focusID || defaultFocus());
      else if (k === 'start')
        dialog
          ? back()
          : activate(front === 'prologue' ? 'skipintro' : front ? focusID : !g ? 'start' : 'menu');
      else if (k === 'bag' && g && !dialog) activate('bag');
      else if (k === 'inn' && !dialog) activate('inn');
      else if (k === 'guide' && !dialog) activate('guide');
    }
  }
  function back() {
    if (dialog) closeDialog();
    else if (front === 'slots') toTitle();
    else if (front === 'prologue') storyControl('skipintro');
    else if (screen() === 'combat' && !busy && Commands.back()) return;
    else if (!g && arranging && held >= 0) {
      held = -1;
      drawFormation();
      updateFocus(focusID);
    } else if (!g && arranging) {
      arranging = false;
      music.sfx('remove');
      render();
      updateFocus('start');
    } else if (!g && squad.length) toggleHero(squad.at(-1));
    else activate('menu');
  }
  function activate(id) {
    if (!id) return;
    if (id === 'download' || id === 'source' || id === 'arcade') {
      document.querySelector('[data-act="' + id + '"]')?.click();
      return;
    }
    if (id === 'audio') {
      muted = !muted;
      Saves.mute(muted);
      music.mute(muted);
      if (!muted) music.sfx('pick');
      drawHUD();
      if (dialog) drawDialog();
      updateFocus(focusID);
      return;
    }
    if (id === 'abyssrank') {
      const most = Math.min(5, Number(data.summits) || 0);
      data.rank = most ? ((data.rank || 0) + 1) % (most + 1) : 0;
      store();
      music.sfx('pick');
      tip(
        'Abyss Rank ' +
          data.rank +
          (data.rank ? ': foes +' + 15 * data.rank + '% HP, +' + 10 * data.rank + '% attack, +' + 20 * data.rank + '% gold' : ': normal') +
          (activeRun() ? '. Applies from your next climb.' : '.'),
      );
      if (dialog) drawDialog();
      else render();
      updateFocus('abyssrank');
      return;
    }
    if (id === 'speed' || id === 'auto') {
      if (id === 'speed') speed = speed > 1 ? 1 : 2;
      else autoBattle = !autoBattle;
      savePrefs();
      music.sfx('pick');
      tip(id === 'speed' ? 'Battle speed ' + speed + '×' : 'Auto battle ' + (autoBattle ? 'on' : 'off'));
      drawHUD();
      updateFocus(focusID);
      return;
    }
    if (id === 'boost') {
      if (g && screen() === 'combat' && !busy && !dialog && DB.current(g)) Commands.act('boost');
      return;
    }
    if (id === 'full') {
      (document.fullscreenElement
        ? document.exitFullscreen()
        : document.documentElement.requestFullscreen()
      ).catch(() => tip('Fullscreen unavailable'));
      return;
    }
    if (show && !dialog) {
      if (id === 'menu') BossFight.skip(show);
      else BossFight.advance(show);
      return;
    }
    if (busy && !dialog) return;
    if (front === 'prologue' && !dialog && id !== 'menu') return storyControl(id);
    if (dialog === 'inn') return inn.act(id);
    if (id === 'inn') return visitInn();
    if (id === 'destination' && !g) return visitInn('dungeons');
    if (!dialog && ['guide', 'menu', 'bag', 'party'].includes(id)) {
      if (['bag', 'party'].includes(id) && (!g || ['victory', 'defeat'].includes(screen()))) return;
      openDialog(id);
      return;
    }
    if (dialog) return dialogAction(id);
    if (front) return frontAction(id);
    const n = number(id);
    if (!g && arranging) {
      if (id === 'start') return start();
      if (id === 'formback') return back();
      if (id === 'autoform') {
        formation = Formation.recommend(formation);
        held = -1;
        music.sfx('pick');
        drawFormation();
        return updateFocus('autoform');
      }
      if (actName(id) === 'slot') {
        if (held < 0) {
          held = n;
          music.sfx('pick');
        } else {
          if (held !== n) [formation[held], formation[n]] = [formation[n], formation[held]];
          held = -1;
          music.sfx('learn');
        }
        drawFormation();
        updateFocus(id);
      }
      return;
    }
    if (!g) {
      if (id === 'start') return start();
      if (actName(id) === 'hero') {
        updateFocus(id);
        toggleHero(n);
      }
      return;
    }
    switch (screen()) {
      case 'map':
        if (actName(id) === 'node') {
          selectLane(n);
        } else if (id === 'enter') {
          DB.enter(g, selected);
          music.sfx(g.screen === 'fountain' ? 'fountain' : g.screen === 'combat' ? 'enter' : 'start');
          render();
        }
        break;
      case 'combat':
        if (DB.current(g) && Commands.act(id)) return;
        if (actName(id) === 'aim' && DB.current(g)) return pickTarget(n);
        if (id === 'supplies' && DB.current(g)) return openDialog('bag');
        if (id === 'duo' && DB.current(g)) {
          const fx = DB.duo(g);
          if (!fx) return warn('A duo technique needs 2 boost points from both heroes.');
          return runFX(fx);
        }
        if (id === 'cycle' && DB.current(g)) return cycleTarget(1);
        if (actName(id) === 'skill' && DB.current(g)) {
          if (!DB.actions(DB.current(g)).includes(n)) return;
          const fx = DB.act(g, n, Commands.style());
          if (!fx)
            return warn('Not enough MP. Your basic attack restores ' + DB.skill(g, 0).basicMP + ' MP.');
          runFX(fx);
        }
        break;
      case 'reward':
        if (actName(id) === 'claim' || id === 'skip') {
          const final = g.enemy.type === 'boss' && g.floor === 3;
          const perk = g.loot[n];
          const firstLesson = g.kills === 1 && !data.innTip;
          if (!DB.claim(g, id === 'skip' ? -1 : n)) return warn('Choose another reward.');
          if (final) {
            if (id === 'skip') data.tonic = true;
            else data.heirloom = { id: g.heroes[n].id, perk };
          }
          if (firstLesson && g.screen === 'map') {
            data.innTip = true;
            tip('Visit the inn to train your heroes and equip your loot.');
          }
          music.sfx(id === 'skip' ? 'heal' : 'chest');
          finishRoom();
        }
        break;
      case 'promotion': {
        if (actName(id) !== 'promote') return;
        const error = DB.promote(g, n);
        if (error) return warn(error);
        if (g.promoting === g.heroes.length) {
          if (g.floor < 3) {
            previewZone = data.zone;
            g.screen = 'ascent';
          } else {
            data.legacy ??= {};
            for (const hero of g.heroes) data.legacy[hero.id] = hero.lastChampion;
            g.screen = 'victory';
            settleRun();
          }
        }
        music.sfx('learn');
        return render();
      }
      case 'ascent': {
        if (actName(id) === 'zone' && DB.zones[n]) {
          if (!DB.zoneOpen(data, n)) return warn(DB.lockReason(n));
          previewZone = n;
          render();
          return updateFocus('travel');
        }
        if (id !== 'travel') return;
        const error = DB.nextFloor(g, previewZone, data);
        if (error) return warn(error);
        data.zone = g.zone;
        g.screen = 'provisions';
        music.sfx('start');
        defaultLane();
        render();
        tip((g.floor === 2 ? 'Sela Vey' : 'Fen Ashwolf') + ' is at the Lantern Inn.');
        return;
      }
      case 'provisions':
      case 'shop':
        if (id === 'leave') return finishRoom();
        if (id.startsWith('trader-')) {
          const reply = Traders.act(g, id, screen() === 'shop');
          music.sfx(reply.msg ? 'trade' : 'pick');
          render();
          if (reply.msg) tip(reply.msg);
          updateFocus(reply.focus);
        }
        break;
      case 'event':
        DB.resolveEvent(g, id === 'accept');
        music.sfx(g.screen === 'combat' ? 'enter' : 'pick');
        render();
        break;
      case 'fountain':
        if (id.startsWith('camp-slot-')) {
          const n = Number(id.slice(10));
          if (campHeld < 0) {
            campHeld = n;
            music.sfx('pick');
          } else {
            DB.regroup(g, campHeld, n);
            campHeld = -1;
            music.sfx('learn');
          }
          render();
          updateFocus(id);
        } else if (id.startsWith('camp-')) {
          if (!DB.camp(g, id.slice(5))) return warn(g.camped ? 'You already used this campfire.' : 'Nothing to forge.');
          music.sfx(id === 'camp-rest' ? 'fountain' : id === 'camp-train' ? 'learn' : 'trade');
          render();
          updateFocus('leave');
          chat();
        } else {
          campHeld = -1;
          finishRoom();
        }
        break;
      case 'story':
        finishRoom();
        break;
      default:
        if (id === 'again') reset();
    }
  }
  function reset() {
    settleRun();
    hud.inert = stage.inert = false;
    g = null;
    squad = [];
    arranging = false;
    dialog = '';
    modal.innerHTML = '';
    busy = false;
    music.sfx('back');
    render();
  }

  /* The six rows are linked by the same adjacency rule used by DB.enter. */
  function defaultLane() {
    const choices = g.grid[g.path.length].filter((n) => DB.available(g, n));
    selected = choices[Math.floor((choices.length - 1) / 2)].j;
  }
  const roomTitle = () => (g.path.length === 6 ? 'Floor boss' : 'Room ' + g.path.length + ' / 5');

  function nodePosition(i, j) {
    // Five traversable rows, followed by the crest at the head of the path.
    return [
      [
        [147, 550],
        [309, 565],
        [491, 544],
      ],
      [
        [118, 453],
        [342, 459],
        [537, 471],
      ],
      [
        [101, 355],
        [255, 355],
        [472, 375],
      ],
      [
        [169, 275],
        [346, 263],
        [523, 263],
      ],
      [
        [141, 181],
        [323, 176],
        [459, 169],
      ],
      [[303, 83]],
    ][i][j];
  }

  // Paint the paper once. Keep all route choices and controls as separate DOM elements.
  let atlasPaper;
  function mapPaper() {
    if (atlasPaper) return atlasPaper;
    let seed = 87;
    function rand() {
      seed = (1664525 * seed + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    const W = 1500,
      H = 896;
    const paper = document.createElement('canvas');
    paper.width = W;
    paper.height = H;
    paper.className = 'atlas-paper';
    paper.setAttribute('aria-hidden', 'true');
    const ctx = paper.getContext('2d');
    ctx.beginPath();
    // Worn edge silhouette, including occasional tears.
    const edge = (x, y, vx, vy, distance) => {
      let offset = 0;
      for (let t = 0; t <= distance; t += 1 + rand() * 3) {
        offset = 0.9 * offset + rand() * 3 - 1.5;
        const n = 7 + offset + (rand() < 0.035 ? rand() * 13 : rand() * 1.5);
        ctx.lineTo(x + vx * t - vy * n, y + vy * t + vx * n);
      }
    };
    edge(0, 0, 1, 0, W);
    edge(W, 0, 0, 1, H);
    edge(W, H, -1, 0, W);
    edge(0, H, 0, -1, H);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = '#f2d9a8';
    ctx.fillRect(0, 0, W, H);
    const grain = document.createElement('canvas');
    const gc = grain.getContext('2d');
    // Superpose broad water stains, pulp and fine fibres at different scales.
    for (const [scale, amount] of [
      [92, 0.28],
      [32, 0.14],
      [10, 0.13],
      [4, 0.1],
      [1, 0.155],
    ]) {
      grain.width = Math.ceil(W / scale);
      grain.height = Math.ceil(H / scale);
      const layer = gc.createImageData(grain.width, grain.height);
      for (let p = 0; p < layer.data.length; p += 4) {
        const t = rand();
        layer.data[p] = t * 150 + 100;
        layer.data[p + 1] = t * 165 + 71;
        layer.data[p + 2] = t * 155 + 40;
        layer.data[p + 3] = 255;
      }
      gc.putImageData(layer, 0, 0);
      ctx.globalAlpha = amount;
      ctx.drawImage(grain, 0, 0, W, H);
    }
    ctx.globalAlpha = 1;
    for (let i = 0; i < 12000; i++) {
      const x = rand() * W,
        y = rand() * H;
      ctx.fillStyle = rand() > 0.46 ? '#532a101c' : '#fffad638';
      ctx.fillRect(x, y, rand() * rand() * 5 + 0.5, 0.4 + rand() * 0.9);
    }
    const shading = (x1, y1, x2, y2, stops) => {
      const grad = ctx.createLinearGradient(x1, y1, x2, y2);
      for (const [t, tint] of stops) grad.addColorStop(t, tint);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    };
    const burn = [
      [0, '#311606f7'],
      [0.07, '#74390baa'],
      [0.18, '#9b602453'],
      [0.57, '#95571a20'],
      [1, '#93541100'],
    ];
    shading(0, 0, 155, 0, burn);
    shading(W, 0, W - 155, 0, burn);
    shading(0, 0, 0, 135, burn);
    shading(0, H, 0, H - 135, burn);
    const fold = [
      [0, '#62290400'],
      [0.45, '#62290414'],
      [0.5, '#621a0036'],
      [0.54, '#fff1b838'],
      [1, '#fff1b800'],
    ];
    shading(0, 426, 0, 472, fold);
    shading(373, 0, 410, 1, fold);
    shading(836, 1, 906, 0, fold);
    ctx.globalCompositeOperation = 'multiply';
    for (let i = 0; i < 340; i++) {
      const x = rand() * W,
        y = rand() * H,
        r = 1 + Math.pow(rand(), 5) * 57;
      const shade = ctx.createRadialGradient(x, y, 0, x, y, r);
      shade.addColorStop(0, '#70391517');
      shade.addColorStop(0.8, '#814d1909');
      shade.addColorStop(1, '#af733900');
      ctx.fillStyle = shade;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    atlasPaper = paper;
    return paper;
  }

  // Relief-cut pictographs. Reuse the same symbols on the routes, key and room preview.
  function mapDefs() {
    return `<svg class="atlas-definitions" aria-hidden="true" width="0" height="0"><defs>
        <path id="ink-blade" d="M-1.6 2L-2-13 0-19 2-13 1.6 2 6 2 5 5 1.4 5 1.6 10 2.5 12 0 14-2.5 12-1.6 10-1.4 5-5 5-6 2Z"/>
        <g id="ink-battle"><use href="#ink-blade" transform="rotate(44)"/><use href="#ink-blade" transform="rotate(-44)"/></g>
        <g id="ink-shop">
          <path d="M-7-13L-2-12 0-14 3-12 7-14 4-8H-4ZM-5-6Q-21 11-4 12H5Q20 10 5-6Z"/>
          <path d="M0-3L4 2 0 8-4 2Z" fill="var(--wax)"/>
        </g>
        <g id="ink-treasure">
          <path d="M-13 0V-5Q-13-10-9-10H9Q13-10 13-5V0H3V-2H-3V0ZM-13 2H-3V5H3V2H13V10H-13Z"/>
          <path stroke="var(--wax)" stroke-width="1.8" d="M-8-10V10M8-10V10"/>
          <path d="M-1-1H1V3H-1Z"/>
        </g>
        <g id="ink-hard">
          <path fill-rule="evenodd" d="M-9-6Q-14-8-14-13Q-18-6-11 0L-9 6-5 7-4 12H-1V9H1V12H4L5 7 9 6 11 0Q18-6 14-13Q14-8 9-6Q2-15-5-10ZM-8-3L-1 0Q-4 6-8 2ZM8-3L1 0Q4 6 8 2ZM0 3L-2 7H2Z"/>
        </g>
        <g id="ink-fountain">
          <path d="M-14 2H14Q12 6 3 7L4 10 8 11V13H-8V11L-4 10-3 7Q-12 6-14 2ZM-7-5H7Q6-2 2-2V1H-2V-2Q-6-2-7-5ZM0-15C-8-5 8-5 0-15Z"/>
          <path d="M3-6Q10-15 12-3M-3-6Q-10-15-12-3" stroke="currentColor" stroke-width="1.9" fill="none"/>
        </g>
        <g id="ink-event">
          <path d="M-2 5C-4-2 4-3 4-9 4-14-4-15-5-10-1-10-3-4-7-6-13-9-4-19 5-14 13-10 9-4 5-2Q0 1 1 5Z"/>
          <circle cy="10" r="2.9"/>
        </g>
        <g id="ink-boss"><use href="#ink-hard"/></g>
        <g id="engraved-wing" fill="currentColor">
          <path d="M0 4Q14-10 24-19Q45-34 79-38L69-28 83-30Q66-16 68-11L76-12Q63-4 55 10L50 5Q41 4 35 18Q28 8 22 22L26 8 11 17Z"/>
          <path fill="var(--paper)" d="M17 3Q26-26 73-35L65-29Q31-23 17 3M25-3Q33-17 63-26Q44-18 49-11L69-25Q53-11 52 2Q46-4 30 6Q41-5 46-9Q41-13 25-3M27 0L43-9 34 0 30 8 26 11ZM56-8L70-14 56 3Z"/>
          <path stroke="var(--paper)" stroke-width=".9" d="M22 4L34-14M37-1L45-14M41 7L49-11M57-14L71-23M51-3L64-18M61 0L70-10M59-6L72-13M34 11L37 7"/>
          <path d="M12 19Q40 18 56 32L50 32 54 37 47 33Q37 23 12 19M9 23Q29 19 42 35Q25 25 14 27ZM12 31Q23 26 33 38L23 35 17 37ZM56 16Q60 13 61 9Q61 14 66 16Q61 18 61 23Q59 17 56 16"/>
        </g>
        <g id="engraved-horn">
          <path fill="currentColor" d="M-18-3C-37-9-41-22-28-43Q-29-21-12-19L-4-13Z"/>
          <path fill="var(--paper)" d="M-19-6Q-38-14-30-34Q-29-20-13-16L-10-12Z"/>
          <path fill="none" d="M-30-15L-24-22M-28-11L-21-20M-24-10L-18-18M-29-26L-32-19M-27-14L-22-20" stroke="currentColor" stroke-width="1.2"/>
        </g>
        <g id="engraved-crest">
          <circle r="38" cy="2" stroke="currentColor" stroke-width="1" fill="none"/>
          <circle r="35" cy="2" stroke="currentColor" stroke-width="2" stroke-dasharray="1 3" fill="none"/>
          <use href="#engraved-wing"/><use href="#engraved-wing" transform="scale(-1 1)"/>
          <use href="#engraved-horn"/><use href="#engraved-horn" transform="scale(-1 1)"/>
          <path d="M0-51L4-42 3-37 6-30-6-30-3-37-4-42Z" fill="currentColor"/>
          <path d="M0-32L6-26 17-34 16-24 22-26 19-14 23-6 21 4 24 8 20 14 14 16 12 28 8 32 0 40-8 32-12 28-14 16-20 14-24 8-21 4-23-6-19-14-22-26-16-24-17-34-6-26Z" fill="currentColor"/>
          <path d="M0-27L6-22 14-28 11-19 19-22 16-16 8-17 0-13-8-17-16-16-19-22-11-19-14-28-6-22Z" fill="var(--paper)"/>
          <path d="M-2-21L0-25 2-21 0-17Z" fill="currentColor"/>
          <path fill="var(--paper)" d="M0-11L9-15 16-13 19-9 20 1 16 5 20 7 18 11 11 13 9 24 6 27 5 20 4 28 1 31 0 21-1 31-4 28-5 20-6 27-9 24-11 13-18 11-20 7-16 5-20 1-19-9-16-13-9-15Z"/>
          <path d="M-17-6Q-13-1-2 0L-1 6-8 10-13 9-16 5ZM17-6Q13-1 2 0L1 6 8 10 13 9 16 5ZM0 8L5 18 0 16-5 18ZM-13-11L-2-5-4-3ZM13-11L2-5 4-3Z" fill="currentColor"/>
          <path d="M-18 8L-10 12-6 17M18 8L10 12 6 17M-7-1L-15-9M7-1L15-9M-2-11L1-6-1-3M-18-2L-16-10M18-2L16-10M-5 13L-7 17M5 13L7 17M-7 8L-14 10M7 8L14 10" fill="none" stroke="currentColor" stroke-width=".9"/>
        </g>
      </defs></svg>`;
  }

  function atlasSeal(type) {
    return `<svg aria-hidden="true" class="seal" viewBox="-24 -24 48 48">
          <path fill="var(--wax)" d="M-5-22Q4-24 13-19Q22-15 22-5Q25 5 18 14Q10 24 0 22Q-9 24-17 15Q-25 7-22-4Q-20-19-5-22"/>
          <circle r="20" stroke="currentColor" stroke-width=".7" fill="none" opacity=".7"/>
          <use fill="currentColor" href="#ink-${type}"/>
        </svg>`;
  }

  // Hand-engraved marginalia on the map. A single shared bank of drawings is
  // repeated at varied scales to leave the route lines easy to follow.
  function atlasMarginalia() {
    let drawing = `<defs>
        <g id="atlas-peak" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
         <path stroke-width="1.2" d="M-43 1L-27-9-20-19-14-24-6-35 0-40 7-25 13-24 17-16 33-1M-16-23L-10-19-5-27 1-23 6-28M-8-25L-6-35M-4-24L-1-32 4-26M-18-17L-32-5M-16-15L-21-9-18-10-29-1M-17-7L-14-9-24 0M-8-15Q-8-10-14-4M-4-17L-10-5M-3-14L-4-9M4-19L6-10M8-16L13-7M-41 3L-30 2M-29 4L-18 2M27 0L36 1"/>
         <path d="M1-39L6-25 13-23 17-16 32-2 21-8 16-8 21-3 14-8 9-18 4-22Z" fill="currentColor" opacity=".45"/>
        </g>
        <g id="atlas-tree" stroke="currentColor" stroke-linejoin="round" fill="none">
         <path d="M0 0V-19M0-22L-4-13-2-14-6-8-4-9-9-3-2-5M0-22L4-13 2-14 6-8 4-9 9-3 1-5M0-19L-2-14M0-14L-4-9M0-12L-7-4M0-9L-3-5M-6 1Q0-1 6 1"/>
        </g>
        <g id="atlas-rose">
         <circle r="33" fill="none" stroke="currentColor"/>
         <circle r="29" fill="none" stroke="currentColor" stroke-dasharray="1 3" stroke-width="4"/>
         <path d="M-26-26L0-5 26-26 5 0 26 26 0 5-26 26-5 0Z" fill="currentColor"/>
         <path d="M0-45L8-8 45 0 8 8 0 45-8 8-45 0-8-8Z" stroke="currentColor" fill="#dfc596"/>
         <path d="M0-43V0L-8-8ZM43 0H0L8-8ZM0 43V0L8 8ZM-43 0H0L-8 8Z" fill="currentColor"/>
         <circle r="8" fill="#dfc596" stroke="currentColor"/>
         <circle r="5" fill="currentColor"/>
         <path d="M-6-48H-1M-4-48V-59L4-48V-59M1-59H6" stroke="currentColor" stroke-width="1.6" fill="none"/>
        </g>
        <g id="atlas-cloud" stroke="currentColor" fill="none" stroke-width="1.1">
          <path d="M0 0H81M7-4Q11-10 18-8Q28-18 41-12Q44-25 58-25Q72-23 72-13Q80-15 81-7L98-3H52M8-4H37M24-4Q30-14 41-6M60-7Q61-13 54-14Q44-14 45-6M61-7H69M21 5H93M51 9H72M2 10H8"/>
        </g>
      </defs>
      <g class="atlas-decoration">
        <use href="#atlas-rose" transform="translate(87 95) scale(.95)"/>
        <use href="#atlas-cloud" transform="translate(127 85) scale(.76)"/>
        <use href="#atlas-cloud" transform="translate(400 94) scale(.72)"/>
        <path fill="none" stroke="currentColor" d="M39 500Q66 453 44 404T56 325Q86 266 55 237T76 169M41 506Q69 450 47 405T59 327Q90 266 58 235T82 167M585 541Q552 505 575 461Q623 398 563 352Q531 330 588 280Q624 244 578 169M582 532Q555 502 580 461Q624 395 566 352Q532 328 592 280Q626 239 583 171"/>
        <path fill="none" stroke="currentColor" stroke-width="1.4" d="M492 69Q497 68 501 72Q505 66 514 66M473 53Q481 51 487 57Q493 49 500 51M513 42Q519 40 524 45Q527 38 532 39M120 305Q125 304 129 308Q132 303 138 302"/>
      `;
    for (const [x, y, s] of [
      [517, 122, 1],
      [558, 128, 1.6],
      [600, 135, 0.67],
      [512, 149, 0.79],
      [556, 163, 0.76],
      [40, 270, 0.78],
      [82, 261, 0.99],
      [118, 285, 0.6],
      [79, 503, 0.9],
      [118, 519, 0.64],
      [61, 535, 0.91],
      [602, 349, 0.94],
      [558, 392, 1.1],
      [607, 395, 0.63],
      [558, 555, 0.6],
      [579, 574, 1.1],
      [193, 399, 0.55],
      [224, 408, 0.56],
    ]) {
      drawing += `<use href="#atlas-peak" transform="translate(${x} ${y}) scale(${s})"/>`;
    }
    for (const [x, y, count] of [
      [59, 175, 6],
      [72, 276, 7],
      [106, 213, 4],
      [59, 404, 7],
      [79, 549, 10],
      [215, 412, 4],
      [208, 564, 5],
      [549, 161, 8],
      [542, 338, 5],
      [584, 417, 4],
      [487, 482, 4],
      [430, 586, 7],
    ]) {
      for (let i = 0; i < count; i++)
        drawing += `<use href="#atlas-tree" transform="translate(${x + ((i * 23) % 59) - 18} ${y + i * 3.1}) scale(${0.61 + 0.42 * Math.abs(Math.sin(i * 78.3 + y))})"/>`;
    }
    return drawing + '</g>';
  }

  function atlasRoads() {
    const roads = [],
      completed = [];
    const depth = g.path.length;
    for (const line of g.grid.slice(1)) {
      for (const node of line) {
        const { i, j } = node;
        const [x, y] = nodePosition(i, j);
        for (const prev of g.grid[i - 1]) {
          if (i !== 5 && Math.abs(j - prev.j) > 1) continue;
          const [a, b] = nodePosition(i - 1, prev.j);
          const reached = g.path[i - 1] === prev.j;
          const past = reached && g.path[i] === j;
          const ahead = reached && DB.available(g, node);
          // Organic bends, with a hairline break where two strokes cross.
          const bend = 17 * Math.sin(i * 3.11 + prev.j * 5.21 + j);
          const d = `M${a} ${b}C${a + 0.2 * (x - a) + bend} ${b - 42} ${x - 0.2 * (x - a) - bend} ${y + 44} ${x} ${y}`;
          const stroke = `<path class="road-cut" d="${d}"/><path class="road" d="${d}"/>`;
          if (past || ahead)
            completed.push(
              `<g class="${past ? 'travelled' : 'available'}" data-route="${j}">${stroke}</g>`,
            );
          else roads.push(`<g opacity="${i <= depth ? 0.35 : 0.94}">${stroke}</g>`);
        }
      }
    }
    return roads.join('') + completed.join('');
  }
  function drawMap() {
    let nodes = '';
    const depth = g.path.length;
    for (const line of g.grid) {
      for (const node of line) {
        const { i, j, type } = node;
        const [x, y] = nodePosition(i, j);
        const live = DB.available(g, node),
          visited = g.path[i] === j;
        const state = live ? 'live' : visited ? 'past' : i <= depth ? 'gone' : 'future';
        const cls = 'node map-seal ' + state + (type === 'boss' ? ' boss' : '');
        const label = i === 5 ? foes[realm().boss][0] : 'Room ' + (i + 1) + ' · ' + places[type][0];
        const info = `style="left:${(100 * x) / 646}%;top:${(100 * y) / 630}%" aria-label="${label}" title="${label}"`;
        const art = type === 'boss' ? DungeonViews.crest(g.zone) : atlasSeal(type);
        const content = art + (visited ? span(uiIcon('tick'), 'seal-tick') : '');
        nodes += live
          ? button('node-' + j, content, cls, info)
          : `<div class="${cls}" ${info}>${content}</div>`;
      }
    }
    const key = ['battle', 'hard', 'treasure', 'fountain', 'event', 'shop']
      .map((id) => '<li>' + atlasSeal(id) + places[id][0] + '</li>')
      .join('');
    const board = `<div class="atlas-chart" aria-label="Choose a room">
        <svg class="atlas-ink" aria-hidden="true" viewBox="0 0 646 630">${atlasMarginalia()}${atlasRoads()}</svg>${nodes}</div>`;
    const info = `<aside class="atlas-notes">
        <section class="atlas-key"><h2><i></i>Map key<i></i></h2><ul>${key}</ul></section>
        <section class="roominfo" aria-live="polite"></section>
      </aside>`;
    stage.innerHTML = `<section class="atlas arrive">
        ${mapDefs()}
        <h1><i></i>${realm().name}<i></i></h1>
        <div class="atlas-folio">
          <div class="atlas-border" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
          ${board}${info}
        </div>
      </section>`;
    $('.atlas-folio').prepend(mapPaper());
    selectLane(selected, true);
  }

  function selectLane(n, initial) {
    const node = g.grid[g.path.length][n];
    if (!node || !DB.available(g, node)) return;
    selected = n;
    const { type, i } = node;
    $$('.node.live').forEach((b) => {
      const picked = number(b.dataset.act) === n;
      b.classList.toggle('picked', picked);
      b.setAttribute('aria-pressed', picked);
    });
    $$('.atlas .available').forEach((b) => b.classList.toggle('picked', Number(b.dataset.route) === n));
    const enemies = (node.foes || [node.foe]).filter((id) => foes[id]);
    const preview = [...new Set(enemies)]
      .map((id) => {
        const count = enemies.filter((enemy) => enemy === id).length;
        return `<div><span>${foes[id][0]}${count > 1 ? ' ×' + count : ''}</span><span>${foes[id][1].join(' / ')}</span></div>`;
      })
      .join('');
    const scout = preview
      ? `<div class="atlas-scout"><div><span>Enemy</span><span>Weak to</span></div>${preview}</div>`
      : '';
    $('.atlas .roominfo').innerHTML = `
        <div class="atlas-count"><i></i>Floor ${g.floor} · ${i === 5 ? 'Floor boss' : 'Room ' + (i + 1) + ' of 5'}<i></i></div>
        <h2>${type === 'boss' ? foes[realm().boss][0] : places[type][0]}</h2>
        <p>${type === 'boss' ? 'At half HP, weaknesses change. ' + realm().phase : places[type][1]}</p>
        ${scout}
        ${button('enter', '<i></i>' + (i === 5 ? 'Face the boss' : 'Enter room') + '<i></i>', 'atlas-enter')}`;
    if (!initial) {
      music.sfx('pick');
      updateFocus(keyboard ? 'enter' : 'node-' + n);
    }
  }

  function finishRoom() {
    data.best = Math.max(data.best, g.path.length);
    if (g.screen === 'victory') {
      data.wins++;
      const error = DB.levelUp(g, data);
      if (error) return warn(error);
      music.sfx('win');
    } else {
      g.screen = 'map';
      defaultLane();
    }
    render();
    if (g.screen === 'map' && g.path.length % 2 === 0) chat();
  }
  // Two party members trade a line on the road (once per pair per climb).
  function chat() {
    const lines = g && Story.chatter(g, g.path.length + g.rounds);
    if (lines) Story.show(lines, { passive: true, kind: 'banter' });
  }
  function drawRoom() {
    const now = screen();
    const go = primary('leave', 'Back to map');
    let body = '';
    if (now === 'fountain') {
      // Campfire: pick one of rest, train or forge, and swap places freely.
      const worn = g.heroes.some((h) => (h.charms || []).some(Boolean));
      const done = g.camped;
      const pick = (id, label, desc, off) =>
        button(
          'camp-' + id,
          '<b>' + label + '</b><small>' + desc + '</small>',
          'btn campchoice' + (done === id ? ' chosen' : '') + (off ? ' off' : ''),
          off ? 'aria-disabled="true"' : '',
        );
      const spot = (i) => {
        const h = g.heroes[i];
        return button(
          'camp-slot-' + i,
          spr(h.id) + '<span>' + heroName(h) + '<small>' + (i < 2 ? 'Front' : 'Back') + '</small></span>',
          'btn campslot' + (campHeld === i ? ' held' : ''),
        );
      };
      body =
        icon('fountain', 'sign') +
        '<h1>Campfire</h1><p>' +
        (done
          ? { rest: 'The party rests by the fire.', train: 'The party trains until the embers fade. +1 attack each.', forge: 'Every worn trinket is tempered in the coals.' }[done]
          : 'Choose one: rest, train or forge.') +
        '</p>' +
        (done
          ? ''
          : row(
              pick('rest', 'Rest', 'Restore 60% HP and MP, even for the fallen.') +
                pick('train', 'Train', '+1 attack for every hero this climb.') +
                pick('forge', 'Forge', worn ? 'Each worn trinket gains a level (+50% stats, max 2).' : 'No trinkets worn.', !worn),
              'campchoices',
            )) +
        '<h3 class="camphead">Formation <small>Pick two heroes to swap places</small></h3>' +
        row(spot(0) + spot(1), 'camprow front') +
        row(spot(2) + spot(3), 'camprow back') +
        go;
    } else if (now === 'event' || now === 'story') {
      const [name, desc, choice, id] = DB.stories[g.events.at(-1)];
      body =
        icon('event', 'sign') +
        '<h1>' +
        name +
        '</h1><p>' +
        (now === 'story' ? g.result : desc) +
        '</p>' +
        (now === 'story'
          ? go
          : row(
              primary('accept', choice) +
                button('refuse', DB.stories[g.events.at(-1)][4] || 'Walk away'),
            ));
    } else {
      const won = now === 'victory';
      const unlock =
        'Crystals, recruits, training and dungeon loot stay with you. Run gold and trinkets expire.';
      body =
        icon(won ? 'treasure' : 'hard', 'sign') +
        '<h1>' +
        (won ? 'The tower is yours!' : 'Your party has fallen') +
        '</h1><p>' +
        (won
          ? 'Atop the Transcendent Tower, the gods grant you their power. Each hero carries a chosen skill into their next climb.'
          : realm().name + ' claims another party.') +
        '</p>' +
        statusRow() +
        row(
          span('Floor ' + g.floor + ' / 3') +
            span(g.kills + ' battles won') +
            span(g.rounds + ' rounds') +
            span(TowerExtras.gem() + data.crystals + ' crystals', 'tally'),
          'summary',
        ) +
        '<p>' +
        strong(unlock) +
        '</p>' +
        row(
          primary('again', 'New run', 'battle') +
            button('inn', uiIcon('inn') + 'Visit inn', 'btn visitend'),
        );
    }
    stage.innerHTML = panel(body, 'special column arrive');
  }
  function statusRow() {
    return row(
      g.heroes
        .map((h) =>
          stack(spr(h.id) + heroName(h) + span(icon('heart') + h.hp + ' ' + icon('mana') + h.mp)),
        )
        .join(''),
      'statusrow',
    );
  }

  // Relics are illustrated on a 200-square artboard. Local paint IDs let
  // several copies coexist with other inline SVGs on the same screen.
  function rewardArt(name, id) {
    const ramps = {
      gold: 'fffde2 ffd16c 9b4d15 ffe6a5 db8526 542036',
      brass: 'e7923b 713121 301532 8b4530',
      ivory: 'ffffff fff0b1 eaa445 932c21',
      steel: '6374a5 f5feff aacfea 425389 b7cced 31496b',
      ice: 'ffffff ddfdff 83cffe 527cc6 1c234b',
      night: '6574a7 293361 121637 283362 0d1130',
      flame: 'fff8ad ffd844 ff8120 e52b1d 7b103b',
      red: 'ffa286 ff4541 bd0c34 580924 9c1728',
      green: 'eeffb3 bffa42 30d174 016a74 073343',
      jade: 'c0ffe4 55f2c1 039885 043347',
      blue: 'e6ffff 55deff 1876dd 122274',
      purple: 'fff6ee f1b0ff 9754fe 5417a9 281347',
      rose: 'ffffca ff80bc bd2460 6c1643',
      veil: 'ddf8ff b2b4fe 5f51cd 38286a b28adb',
    };
    const base = 'rw' + id + '-';
    const defs = Object.entries(ramps)
      .map(([key, colors]) => {
        const stops = colors
          .split(' ')
          .map(
            (color, i, list) =>
              '<stop stop-color="#' + color + '" offset="' + i / (list.length - 1) + '"/>',
          )
          .join('');
        return '<linearGradient id="' + base + key + '" x2=".32" y2="1">' + stops + '</linearGradient>';
      })
      .join('');
    const fill = (color) => (ramps[color] ? 'url(#' + base + color + ')' : color);
    const path = (d, color = 'gold', stroke = '#1e112e', width = 2) =>
      '<path d="' +
      d +
      '" fill="' +
      fill(color) +
      '" stroke="' +
      fill(stroke) +
      '" stroke-width="' +
      width +
      '"/>';
    const line = (d, stroke = '#fff1b2', width = 1.6) => path(d, 'none', stroke, width);
    const place = (art, x, y, scale = 1, angle = 0) =>
      '<g transform="translate(' +
      x +
      ' ' +
      y +
      ') rotate(' +
      angle +
      ') scale(' +
      scale +
      ')">' +
      art +
      '</g>';
    const reflect = (art) => art + '<g transform="translate(200 0) scale(-1 1)">' + art + '</g>';
    const circ = (x, y, r, color, stroke = 'none', width = 1) =>
      '<circle cx="' +
      x +
      '" cy="' +
      y +
      '" r="' +
      r +
      '" fill="' +
      fill(color) +
      '" stroke="' +
      fill(stroke) +
      '" stroke-width="' +
      width +
      '"/>';
    const ring = (x, y, r, w = 4) =>
      circ(x, y, r, 'none', '#211535', w + 3) + circ(x, y, r, 'none', 'gold', w);
    const rays = (n, art) =>
      Array.from(
        { length: n },
        (_, i) => '<g transform="rotate(' + (i * 360) / n + ' 100 100)">' + art + '</g>',
      ).join('');
    const glint = (x, y, s) =>
      place(path('M0 -14 Q1 -1 9 0 Q1 1 0 14 Q-1 1 -9 0 Q-1 -1 0 -14Z', '#fffee9', 'none'), x, y, s);
    const gem = (x, y, r = 10, color = 'red', angle = 0) =>
      place(
        path('M0 -15 L11 0 0 15 -11 0Z', color, '#461b29', 2.5) +
          path('M0 -15 L11 0 0 15 -11 0Z', 'none', 'gold', 1.5) +
          path('M0 -12 L-1 -4 -8 0Z M-7 1 L-1 -2 -1 9Z', '#fff6cf99', 'none') +
          path('M-1 -3 L5 0 0 7 -4 0Z', color, 'none') +
          path('M2 10 L3 4 8 1Z', '#ffc5fd99', 'none') +
          circ(-3, -4, 1.5, 'white'),
        x,
        y,
        r / 11,
        angle,
      );
    const fire = (x, y, s, angle = 0) =>
      place(
        path(
          'M-4 41 C-39 32 -34 5 -21 -14 Q-21 -1 -15 2 C-20 -21 7 -34 -2 -53 Q25 -32 16 -3 Q25 -10 22 -19 C46 14 24 43 -4 41Z',
          'flame',
          '#651339',
        ) +
          path(
            'M-3 37 C-19 34 -25 23 -21 11 L-13 18 Q-14 0 7 -24 C2 -7 18 6 11 18 L21 9 C20 32 8 36 -3 37Z',
            '#ffdd3b',
            'none',
          ) +
          path('M-6 35 Q-14 25 2 4 Q1 16 10 23 Q11 38 -6 35Z', '#fffacc', 'none') +
          line('M-24 3Q-30 18 -21 24M3 -43Q13 -28 10 -21', '#fff893', 2),
        x,
        y,
        s,
        angle,
      );
    const wing = (x, y, s, angle = 0, color = 'ice') =>
      place(
        path(
          'M-3 11 Q-29 32 -43 23 L-32 15 Q-53 21 -60 9 L-42 1 Q-66 6 -71 -8 L-48 -13 Q-73 -14 -74 -36 Q-64 -27 -50 -29 Q-13 -34 1 -6Z',
          color,
        ) +
          line(
            'M-72 -31 Q-64 -21 -44 -23 Q-23 -24 -9 -10 M-62 -7L-41 -10 M-55 10L-36 4 M-38 22L-27 16',
            '#ffffff',
            2.6,
          ) +
          line('M-48 -13Q-22 -18 -13 -5 M-43 1Q-24 -7 -13 -4 M-32 15L-17 4', '#373965', 1.6) +
          path('M-3 4Q-14 -1 -27 3Q-29 -4 -15 -8Q-42 -4 -41 -18Q-7 -18 -1 -9Z', 'gold') +
          circ(-13, -5, 3, 'ivory'),
        x,
        y,
        s,
        angle,
      );
    const orb = (x, y, r, c) =>
      place(
        circ(0, 0, 28, c, '#281537', 2) +
          circ(0, 0, 26, 'none', '#fff8c6aa', 1.1) +
          path('M-22 4 Q-17 -12 2 -13 Q20 -16 20 4 C25 -28 -26 -34 -22 4Z', '#fcfdff88', 'none') +
          path('M-23 6Q-8 31 18 11 Q-6 42 -23 6Z', '#fff4d977', 'none') +
          circ(-9, -14, 5, '#fffdf7') +
          circ(-16, -7, 2, '#fffdf7'),
        x,
        y,
        r / 28,
      );
    const drops = (x, y, s, c = 'red') =>
      place(
        path('M0 -36 C10 -14 22 -4 22 9 C22 36 -22 36 -22 9 C-22 -4 -4 -21 0 -36Z', c, '#411530', 2) +
          path('M-14 6Q-15 0 -5 -12 Q-10 -3 -9 7 Q-11 16 -14 6Z', '#fffee7', 'none') +
          line('M-12 18Q-6 26 5 23', '#ffe39c', 1.8),
        x,
        y,
        s,
      );
    const ribbon = (color) =>
      path('M110 53 C63 14 53 79 16 58 Q23 74 37 78L24 88 C58 102 67 57 96 68Z', color) +
      path('M101 58C64 30 60 81 25 70Q49 85 68 64L58 70Q84 56 103 66Z', '#41163b66', 'none') +
      line('M89 47C64 39 52 80 20 62', '#ffe18b', 2);
    const star = (x, y, s, color = 'ivory') =>
      place(
        path(
          'M0 -53L10 -14 38 -31 16 -6 49 2 15 9 35 37 9 17 0 53 -10 15 -38 33 -16 6 -49 0 -15 -7 -34 -35 -8 -15Z',
          color,
        ) +
          path('M0 -49V2L-11 -8Z M-43 0H0L-13 6Z M0 49V2L10 12Z M43 2H0L14 -6Z', '#fffacd', 'none') +
          circ(0, 0, 14, 'gold', '#4b2422', 1.5) +
          gem(0, 0, 10, 'blue'),
        x,
        y,
        s,
      );
    const sword = (color, tilt, width) =>
      place(
        '<g transform="scale(' +
          width +
          ' 1)">' +
          path('M0 -99L16 -69 12 14 0 34 -12 14 -16 -69Z', color) +
          path('M0 -94L-13 -67 -10 3 0 19Z', '#fffcce99', 'none') +
          path('M0 -95L13 -67 10 -63 8 17 0 19Z', '#33174577', 'none') +
          line('M-13 -68L-10 9M-6 -70L-2 -66 -2 -7M3 -69L8 -56 4 1', '#f5fdff', 2.1) +
          path('M0 -49L6 -31 3 -36 0 -12 -3 -36 -6 -31Z', 'gold', '#8d592c', 1) +
          path('M-8 30L-6 82H6L8 30Z', 'night') +
          line('M-6 41L6 47 -6 53 6 59 -6 65 6 71', 'gold', 3) +
          path('M0 13Q-29 28 -44 6 Q-46 28 -13 31L0 42 13 31Q46 28 44 6 Q29 28 0 13Z', 'gold') +
          path('M-30 18L-8 20 0 -1 8 20 30 18 0 28Z', 'ivory') +
          gem(0, 24, 12, color === 'flame' ? 'red' : 'blue') +
          gem(0, 81, 9) +
          glint(-12, -64, 1) +
          '</g>',
        95,
        104,
        1,
        tilt,
      );
    const helmet = (plume) =>
      (plume
        ? path(
            'M104 65 Q115 11 167 49 Q150 23 129 26 Q145 24 157 33 Q119 -8 82 36 L91 24 Q50 44 80 83Z',
            plume,
          ) + line('M81 56Q85 26 121 23 M94 56Q104 26 130 33', '#fff2a7', 2.3)
        : '') +
      path('M72 67L74 49 97 52 105 64Z') +
      path(
        'M40 126Q53 106 46 97 Q42 58 93 52 Q153 43 159 93 L165 117 141 126 153 146 113 179 64 145Z',
        'steel',
      ) +
      path('M43 123L68 111 84 149 111 171 61 150 41 157Z', 'night') +
      path('M68 115L57 95 123 104 160 89 154 112 127 134Z', 'night') +
      path('M57 109L81 120 121 116 128 135 149 109 157 137 115 176 74 143Z', 'steel') +
      path('M116 173L127 128 148 113 153 136Z', 'night') +
      line('M85 128L87 141M96 130L98 148 M107 131L108 152', '#171630', 4) +
      path(
        'M53 94L42 71 108 92 96 53 Q116 46 133 59L128 92 166 70 160 91 128 109 123 144 110 108Z',
        'gold',
      ) +
      path('M58 85L99 97 76 97Z', '#fffed6', 'none') +
      gem(119, 97, 9, plume === 'red' ? 'red' : 'blue') +
      glint(61, 70, 1.1);
    const spire = (x, y, s) =>
      place(
        path(
          'M-13 40L-12 -22 -16 -26 -16 -32 -12 -32 -12 -43 -5 -43 -5 -34 5 -34 5 -43 11 -43 11 -32 16 -32 16 -26 11 -22 13 40Z',
          'ice',
        ) +
          path('M5 -22V38H13L10 -22Z', 'night', 'none') +
          path('M-6 1V-9Q-5 -15 0 -9V1Z', 'night') +
          line('M-14 -27H13 M-12 7H12', 'gold', 4),
        x,
        y,
        s,
      );
    let art;
    switch (name) {
      case 'Battleborn':
        art = ribbon('red') + helmet('red') + glint(139, 130, 0.8);
        break;
      case 'Steel Edge':
        art = ribbon('red') + sword('ice', 39, 1.18) + glint(135, 77, 0.9);
        break;
      case 'Battle Lust':
        art =
          reflect(wing(91, 127, 1, 11, 'red')) +
          fire(100, 66, 1.07) +
          path(
            'M100 173L52 121Q27 83 63 71 Q85 61 100 85 Q118 62 137 69 Q176 82 148 122Z',
            'red',
            'gold',
            6,
          ) +
          path('M58 101Q66 68 96 92Q68 79 58 101Z', '#fff6bc', 'none') +
          path('M100 157L89 131 79 116 99 123 124 99 115 124Z', 'gold') +
          glint(54, 90, 1.4);
        break;
      case 'Iron Will':
        art =
          reflect(wing(75, 83, 0.85, 14)) +
          path('M100 28L153 57V107Q150 145 100 175 Q47 144 47 107V57Z', 'steel') +
          path('M100 44L142 65V109Q138 137 100 160 Q62 138 58 109V65Z', 'night') +
          path('M100 48L62 69 V104L100 153Z', 'blue', 'none') +
          path('M100 24L114 80 159 92 113 103 100 171 87 103 41 92 86 80Z') +
          gem(100, 92, 20, 'blue') +
          glint(94, 27, 0.8);
        break;
      case 'Bastion':
        art =
          circ(100, 92, 64, 'blue', 'gold', 3) +
          rays(12, path('M99 29L100 17 102 29Z', '#fff5b5', 'none')) +
          path('M100 40V12Q121 9 133 22L140 31Q120 21 100 28Z', 'red') +
          spire(100, 90, 1.35) +
          reflect(spire(58, 115, 0.96)) +
          path('M50 150L74 111 100 118 126 111 150 150 100 176Z', 'steel') +
          path('M85 163V141Q100 113 115 141V163L100 174Z', 'night') +
          line('M92 134V162M100 130V167M108 134V162M86 146H114', 'gold', 3) +
          glint(75, 59, 1);
        break;
      case 'Vanguard':
        art =
          line('M64 170L85 26', '#241029', 9) +
          line('M64 170L85 26', 'gold', 6) +
          path(
            'M83 37 C124 17 134 76 184 49L160 99 162 139 C135 167 103 99 70 133Z',
            'blue',
            'gold',
            4,
          ) +
          path(
            'M80 43Q120 11 114 123Q98 103 73 128Z M122 63Q156 86 176 63L153 101 158 130Q134 125 122 63Z',
            '#10145066',
            'none',
          ) +
          path('M114 51L122 69 151 91 124 91 111 111 104 86 80 68 106 68Z', 'gold') +
          gem(114, 79, 10, 'ice') +
          gem(86, 25, 11, 'blue', 8) +
          path('M42 102Q66 108 100 130Q92 156 62 173 Q33 166 21 140Z', 'steel') +
          gem(58, 136, 14, 'blue') +
          glint(85, 16, 1);
        break;
      case 'Mercy':
        art =
          reflect(wing(88, 86, 1.02, 17, 'ivory')) +
          path('M99 157L65 118 C27 78 79 57 99 90 C122 57 174 78 136 118Z', 'rose', 'gold', 4) +
          path('M90 93H108V105H120V119H107V135H92V119H79V105H90Z', 'ivory') +
          '<g transform="rotate(-9 100 51) scale(1 .31)">' +
          ring(100, 165, 26, 6) +
          '</g>' +
          glint(78, 52, 1.3) +
          glint(141, 99, 0.7);
        break;
      case 'Holy Light':
        art =
          rays(16, path('M95 57L100 14 105 57Z', 'ivory', '#633e32', 1.2)) +
          circ(100, 100, 50, 'ivory', '#c47625', 3) +
          ring(100, 100, 44, 4) +
          path('M100 32L115 75 146 94 115 110 100 169 85 110 54 94 85 75Z', 'gold') +
          path('M100 47L100 95H63L87 81Z M100 95H139L110 106L100 145Z', '#fff7c2', 'none') +
          gem(100, 94, 16, 'ivory') +
          glint(100, 94, 1.4);
        break;
      case 'Inner Peace':
        art =
          circ(100, 75, 55, 'ivory', 'gold', 2) +
          reflect(
            path('M99 153 Q35 175 16 127 Q45 126 66 108 Q35 82 52 57 Q96 85 99 153Z', 'jade') +
              line('M24 131Q67 131 88 147 M54 72Q76 104 73 130'),
          ) +
          path('M100 44 Q168 111 100 154 Q32 110 100 44Z', 'rose') +
          reflect(
            path('M100 150Q48 146 43 82 Q85 87 100 150Z', 'veil', 'gold', 2) +
              path('M100 150 Q81 120 32 127 Q48 151 100 150Z', 'rose', 'gold', 2),
          ) +
          gem(100, 116, 15, 'ivory') +
          glint(101, 76, 1.2) +
          line('M52 165H145 M70 172H128 M88 179H101', 'ivory', 2.5);
        break;
      case 'Toxic Touch':
        art =
          circ(49, 57, 8, 'green') +
          circ(158, 92, 6, 'green') +
          circ(78, 37, 4, 'green') +
          place(
            path('M-21 -47L-22 -81 22 -81 21 -47Z', 'brass') +
              line('M-14 -79L-13 -66 M-6 -72L-6 -63 M11 -74L10 -67', '#f9b447', 2) +
              path(
                'M-18 -39V-61 H18V-39 Q57 -23 53 21 Q48 68 0 68 Q-48 68 -53 21 Q-57 -23 -18 -39Z',
                'night',
                'ice',
                4,
              ) +
              path('M-45 4Q-20 6 6 -17 Q21 -32 39 -12 Q65 42 5 63 Q-49 67 -45 4Z', 'green') +
              line('M-43 7Q-21 9 4 -13 Q22 -29 36 -12 M-36 -11Q-30 -27 -12 -33', '#eefeec', 3) +
              path('M-30 -65H30L30 -53H-30Z M-21 -48H21L23 -37H-23Z', 'gold') +
              gem(0, -42, 10, 'green') +
              path('M-14 34 Q-38 27 -26 5 Q0 -19 26 5 Q38 27 14 34 V46 H-14Z', 'ivory') +
              circ(-13, 18, 8, 'night') +
              circ(13, 18, 8, 'night') +
              line('M-6 46V39 M6 46V39 M-2 33L0 28 2 33', '#492735', 3),
            100,
            107,
            1,
            18,
          ) +
          drops(154, 55, 0.48, 'green') +
          glint(108, 41, 0.95) +
          glint(48, 116, 0.72);
        break;
      case 'Keen Edge':
        art =
          ribbon('jade') +
          place(
            path('M0 -96 L19 -67Q32 -18 1 23L-27 13Q4 -30 0 -96Z', 'ice') +
              path('M1 -91Q16 -43 -16 16L-5 20Q22 -15 17 -62Z', 'night', 'none') +
              line('M12 -49Q14 -25 -5 0', 'gold', 2) +
              path('M-21 25L-41 68 -30 73 -7 28Z', 'jade') +
              path('M-52 18L-40 -8Q-13 20 23 14L21 30 -13 32Z', 'gold') +
              gem(-13, 20, 10, 'green', 23) +
              gem(-34, 71, 8, 'jade', 23) +
              glint(8, -73, 0.95),
            97,
            105,
            1,
            31,
          );
        break;
      case 'Night Blood':
        art =
          reflect(
            path('M89 93 Q34 57 18 78 Q33 20 83 69 L75 43 Q103 59 98 117Z', 'night', 'gold', 2) +
              path('M88 101 Q55 71 22 83 Q45 90 42 118 Q67 110 73 137Z', 'red') +
              line('M79 102L51 91 55 112', '#ff766a', 2),
          ) +
          drops(100, 108, 2.1) +
          gem(100, 154, 10, 'red') +
          glint(72, 94, 1);
        break;
      case 'Kindling':
        art =
          fire(100, 106, 1.72) +
          fire(60, 70, 0.46, -18) +
          fire(145, 59, 0.42, 27) +
          path('M36 142Q53 161 83 151L100 179 117 151Q147 161 164 142L141 171 100 184 59 171Z') +
          gem(100, 168, 11, 'red') +
          glint(109, 97, 1.4);
        break;
      case 'Star Power':
        art =
          circ(100, 100, 58, 'purple', 'gold', 3) +
          rays(5, gem(100, 27, 9, 'purple')) +
          '<g transform="rotate(-21 100 100) scale(1 .4)">' +
          ring(100, 250, 86, 6) +
          '</g>' +
          star(100, 100, 1.1, 'ivory') +
          glint(116, 36, 1) +
          glint(63, 128, 0.8);
        break;
      case 'Mana Flow':
        art =
          drops(95, 99, 2.2, 'purple') +
          path('M29 150Q119 154 159 58Q179 99 126 133 Q65 171 61 157Z', 'blue') +
          path('M18 117Q56 134 86 103Q167 42 161 13Q182 73 108 116 Q54 151 18 117Z', 'ice') +
          line('M34 122Q112 136 159 34', '#e3ffff', 2) +
          orb(149, 137, 18, 'purple') +
          orb(48, 62, 11, 'blue') +
          glint(145, 122, 1.1);
        break;
      case 'Flamebrand':
        art =
          fire(126, 78, 1.37, 35) +
          fire(71, 104, 0.73, 8) +
          fire(132, 115, 0.65, 61) +
          sword('flame', 35, 1.08) +
          glint(145, 70, 1.1);
        break;
      case 'Wolf Plate':
        art =
          path(
            'M68 35L100 49 132 35 177 60 156 111 143 115 142 160 100 180 58 160 57 115 44 111 23 60Z',
            'night',
            'gold',
            4,
          ) +
          reflect(
            path('M72 46L59 28 29 46 12 85 42 73 28 97 57 89Z', 'steel') +
              path('M49 70L75 80 100 155 57 133Z', 'steel', 'gold', 2) +
              line('M60 152L95 166 M50 108L82 140', 'gold', 4),
          ) +
          path(
            'M54 43L81 63 100 60 119 63 146 43 141 84 153 101 126 99 100 139 74 99 47 101 59 84Z',
            'ice',
          ) +
          reflect(
            path('M64 60L72 82 89 84Z M66 86L93 90 94 109 80 97Z', 'night') +
              line('M76 90L89 96', '#ff4b27', 4),
          ) +
          gem(100, 122, 9, 'red') +
          glint(119, 55, 0.9);
        break;
      case 'Tower Shield':
        art =
          path('M100 17L157 38 165 123 100 183 35 123 43 38Z', 'steel') +
          path('M100 29L148 45 153 117 100 167 47 117 52 45Z', 'blue', 'gold', 5) +
          path('M100 34L143 48 148 113 100 160Z', 'night', 'none') +
          reflect(path('M94 74L67 58 45 56 80 81 56 79 86 93 67 99 97 102Z', 'ivory')) +
          path('M100 43L115 90 100 151 85 90Z', 'gold') +
          gem(100, 89, 14, 'blue') +
          reflect(circ(55, 119, 3, 'ivory') + circ(61, 49, 3, 'ivory')) +
          glint(56, 39, 1.2);
        break;
      case 'Iron Helm':
        art = helmet('blue') + wing(75, 105, 0.82, 34) + glint(147, 89, 0.8);
        break;
      case 'Sun Chalice':
        art =
          rays(12, path('M96 43L100 13 104 43Z', 'ivory', 'none')) +
          star(100, 61, 0.83) +
          reflect(path('M52 77Q10 47 24 91Q35 117 76 117L70 108Q41 105 33 87Q30 70 53 91Z', 'gold')) +
          path('M47 66H153Q149 119 111 123L111 143 142 161V172H58V161L89 143 89 123Q49 115 47 66Z') +
          path('M63 162L91 151H109L137 162Z M69 80Q79 115 98 114Q80 106 79 80Z', '#fff9c3', 'none') +
          line('M55 75H145 M83 133H117 M62 165H138', '#673024', 3) +
          gem(100, 94, 16, 'rose') +
          glint(52, 66, 1.2);
        break;
      case 'Moon Veil':
        art =
          path('M117 20Q68 62 137 84Q163 86 173 57Q170 129 102 110Q29 69 117 20Z', 'ivory') +
          path(
            'M60 67 Q126 21 153 142 Q169 174 183 133 Q177 182 113 148 Q81 137 33 178 L48 132 Q26 148 18 126 Q33 124 60 67Z',
            'veil',
            'gold',
            3,
          ) +
          path('M61 85Q100 43 125 131Q79 98 46 155Z', 'night') +
          line('M53 76L81 93 115 70 M33 132L48 120 43 164M110 67Q122 85 133 132L152 150', 'gold', 2.8) +
          gem(82, 94, 11, 'blue') +
          glint(139, 50, 1) +
          glint(55, 111, 0.8);
        break;
      case 'Adder Fang':
        art =
          ribbon('jade') +
          path('M70 63Q111 117 37 176Q153 166 156 62Z', 'ice') +
          path('M130 76Q123 136 58 166Q126 121 99 73Z', 'jade', 'none') +
          path('M54 46L77 19 137 29 175 56 151 85 88 78Z', 'jade', 'gold', 3) +
          path('M79 47L121 59 103 65Z M142 54L154 54 161 63 143 60Z', 'night') +
          path('M85 51L103 61 111 59Z', 'ivory', 'none') +
          line('M98 25L107 40 139 34 M91 89L96 108', '#bfff86', 2) +
          drops(135, 140, 0.54, 'green') +
          glint(115, 40, 0.8);
        break;
      case 'Leech Ring':
        art =
          '<g transform="rotate(-26 100 100)">' +
          ring(103, 116, 51, 22) +
          circ(103, 116, 58, 'none', '#ffdd8d', 2) +
          reflect(path('M89 70L42 30Q38 70 70 88L45 89Q48 99 71 99Z', 'gold')) +
          gem(101, 62, 35, 'red') +
          gem(103, 168, 10, 'red') +
          glint(83, 38, 1.25) +
          '</g>' +
          drops(135, 113, 0.45);
        break;
      case 'Ruby Wand':
        art =
          place(
            path('M-9 -25H9L5 76 0 94 -5 76Z', 'purple', 'gold', 3) +
              line('M-8 -8L7 9 -7 24 6 39 -5 55 5 69', 'gold', 3) +
              path('M0 -4Q-61 -54 -28 -88Q-31 -61 0 -45Q31 -61 28 -88Q61 -54 0 -4Z', 'gold') +
              gem(0, -65, 25, 'red') +
              gem(0, -17, 11, 'red') +
              glint(-10, -83, 1.3),
            95,
            104,
            1,
            38,
          ) +
          fire(96, 39, 0.4, -32) +
          fire(163, 102, 0.33, 52);
        break;
      case 'Oracle Orb':
        art =
          orb(100, 87, 63, 'purple') +
          path('M52 91Q100 43 148 91Q100 129 52 91Z', 'ivory') +
          circ(100, 89, 21, 'blue', '#4a2464', 3) +
          circ(100, 89, 11, 'night') +
          glint(94, 84, 1) +
          path(
            'M25 84Q45 129 87 133L100 110 113 133Q156 130 175 84Q172 135 128 144L159 170H41L72 144Q26 135 25 84Z',
            'gold',
          ) +
          gem(100, 143, 17, 'purple') +
          glint(60, 44, 1.25) +
          glint(128, 117, 0.74);
        break;
      default:
        art = star(100, 100, 1.44);
    }
    const halo =
      circ(100, 100, 86, 'none', 'currentColor', 0.7) +
      circ(100, 100, 79, 'none', 'currentColor', 0.55) +
      rays(24, path('M98 18L100 11 102 18 100 24Z', 'currentColor', 'none')) +
      rays(8, line('M50 39L100 21 150 39', 'currentColor', 0.7));
    const stars = [
      [22, 58, 0.6],
      [161, 25, 0.64],
      [180, 105, 0.49],
      [49, 166, 0.56],
      [11, 142, 0.32],
      [136, 178, 0.44],
    ];
    return (
      '<svg viewBox="0 0 200 200" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round" class="relic-art"><defs>' +
      defs +
      '</defs><g class="relic-halo">' +
      halo +
      '</g><g class="relic-item">' +
      art +
      '</g><g class="relic-dust">' +
      stars.map((s) => glint(...s)).join('') +
      '</g></svg>'
    );
  }

  function drawReward() {
    const final = g.enemy.type === 'boss' && g.floor === 3;
    const flourish =
      '<svg viewBox="0 0 124 35" aria-hidden="true" class="relic-leaf" fill="currentColor"><path d="M124 13Q107 34 71 24Q51 19 8 20Q43 16 73 21Q106 28 124 13M110 18Q93 24 80 10Q99 9 110 18M76 18Q52 19 43 6Q63 6 76 18M96 28Q75 24 60 30Q80 37 96 28M31 23Q53 21 66 25Q43 30 31 23M2 19L14 15L22 19L14 22Z"/></svg>';
    const rim =
      '<svg class="relic-corner" aria-hidden="true" viewBox="0 0 54 54" fill="currentColor"><path d="M1 3H51Q8 5 6 48V53H1ZM11 7L8 20L21 6Z" fill-rule="evenodd"/><path d="M10 50Q12 15 36 18Q24 20 25 28Q26 39 35 30Q30 43 21 32Q13 39 10 50M17 23Q22 10 48 8Q36 14 33 14Q21 14 17 23M16 10L10 16L8 8Z"/></svg>';
    const cards = g.loot
      .map((p, i) => {
        if (!p)
          return (
            '<div class="relic-empty">' + classes[g.heroes[i].id].name + ' · All rewards claimed</div>'
          );
        const hero = classes[g.heroes[i].id];
        const style = 'style="--delay:' + i * 90 + 'ms"';
        const rarity = p.kind === 'Equipment' ? 'gear' : p.kind === 'Rare passive' ? 'rare' : 'passive';
        const text = DB.perkText(p.key, p.n).replace(/([+]?\d+%?)/g, '<strong>$1</strong>');
        return button(
          'claim-' + i,
          '<div class="relic-face">' +
            rim +
            rim +
            rim +
            rim +
            '<span class="relic-kind">' +
            (p.kind === 'Equipment' ? 'Run relic' : p.kind) +
            '</span>' +
            (Relics.art(p, i, g.heroes[i].id) || rewardArt(p.name, i)) +
            '<span class="relic-sash">' +
            hero.name +
            '</span>' +
            '<h2>' +
            p.name +
            '</h2><p>' +
            text +
            '</p><i class="relic-stone"></i></div>',
          'loot relic ' + rarity + ' relic-' + g.heroes[i].id,
          style,
        );
      })
      .join('');
    const label = final
      ? 'Keep one bonus for this hero’s next run'
      : g.enemies?.length > 1
        ? 'Patrol defeated'
        : foes[g.enemy.id][0] + ' defeated';
    const skip = final
      ? 'Skip for an extra potion next run'
      : 'Skip to restore 30% HP and MP to all heroes';
    stage.innerHTML = stack(
      '<h1>' +
        flourish +
        'Choose a reward' +
        flourish +
        '</h1>' +
        row(label + '<i></i><span>+' + g.goldGain + ' gold</span>', 'relic-note') +
        (g.haul
          ? '<div class="spoils">' +
            '<span>Each hero <b>+' +
            g.haul.xp +
            ' XP</b> <em>+' +
            g.haul.ap +
            ' AP</em></span>' +
            g.haul.items
              .map((id) => {
                const item = DB.catalog.find((o) => o.id === id);
                return span(wareArt(item) + item.name);
              })
              .join('') +
            '</div>'
          : '') +
        '<div class="relic-deck">' +
        cards +
        '</div>' +
        button('skip', skip, 'relic-skip skip'),
      'rewards reliquary',
    );
  }

  function badges(actor) {
    return Object.entries(actor.buffs)
      .filter(([k, n]) => n)
      .map(([k, n]) => {
        const negative = ['Slow', 'Hex', 'Frail', 'burn', 'expose', 'poison', 'weaken', 'chill'].includes(k);
        return span(
          DB.conditions[k] + (['ward', 'poison', 'burn'].includes(k) ? ' ' + n : k === 'chill' ? ' ' + n + '%' : ''),
          negative ? 'bad' : 'good',
        );
      })
      .join(' ');
  }

  /* Initiative uses slots 0–3 for the party and 4–6 for the patrol. Sprite,
     command and effect positions share the same logical stage coordinates. */
  const smallBattle = matchMedia('(max-aspect-ratio:9/10)');
  const scenery = $('#world');
  let currentBattle = null,
    action = null;
  const clamp = (v, l = 0, h = 1) => Math.max(l, Math.min(h, v));
  const ease = (x) => x * x * (3 - 2 * x);
  const meter = (v, max, cls = 'hp') =>
    '<span class="thread ' + cls + '"><i style="width:' + clamp(v / max) * 100 + '%"></i></span>';
  // Break shield pips: weakness hits knock one out; at zero the foe is broken.
  const shieldline = (e) =>
    !e.maxShield
      ? ''
      : e.broken
        ? '<span class="shieldline broken">Break</span>'
        : '<span class="shieldline" aria-label="Shield ' +
          e.shield +
          '">' +
          Array.from({ length: e.maxShield }, (_, i) => '<i class="' + (i < e.shield ? 'up' : '') + '"></i>').join('') +
          '</span>';
  const foresight = (slot) => {
    const e = g.enemies[slot - 4];
    if (e?.broken) return 'Broken · loses its next turn';
    const move = DB.intent(g, slot);
    return (
      move.name +
      ' · ' +
      move.damage +
      ' to ' +
      (move.aoe ? 'all heroes' : heroName(g.heroes[move.victim]))
    );
  };
  function status(h, i) {
    return (
      '<section class="vital ' +
      (i === g.order[0] ? 'current ' : '') +
      (h.hp ? '' : 'down') +
      '" style="--c:' +
      classes[h.id].color +
      '"><span class="vface" aria-hidden="true">' +
      face(h.id) +
      '</span>' +
      row('<h3>' + heroName(h) + '</h3>' + span(h.hp ? badges(h) : 'Fallen', 'effects')) +
      ['hp', 'mp']
        .map((k) =>
          row(
            span(k.toUpperCase()) +
              meter(h[k], h['max' + k], k) +
              span(h[k] + '<small> / ' + h['max' + k] + '</small>'),
            'resourcebar',
          ),
        )
        .join('') +
      '</section>'
    );
  }
  // The acting hero's portrait for the see-through command band (Philip 28 Dec,
  // after an Eternal Anima clip): a big bust that swaps on every turn.
  function bust(h) {
    if (!h) return '';
    const bar = (k) =>
      row(span(k.toUpperCase()) + meter(h[k], h['max' + k], k) + span(h[k] + '<small> / ' + h['max' + k] + '</small>'), 'resourcebar');
    return (
      '<i class="hudfade" aria-hidden="true"></i><div class="bust" style="--c:' +
      classes[h.id].color +
      '"><div class="bustart">' +
      face(h.id) +
      '</div><div class="bustinfo"><h3>' +
      heroName(h) +
      '<small>' +
      classes[h.id].name +
      '</small></h3>' +
      bar('hp') +
      bar('mp') +
      '</div></div>'
    );
  }
  // The move banner: who is acting (their portrait) and the move's name.
  function callout(fx, text) {
    const src = fx.source,
      enemy = src >= 4,
      who = enemy ? g.enemies[src - 4] : g.heroes[src];
    if (!who) return '<span class="cname"><b>' + text + '</b></span>';
    const name = enemy ? foes[who.id][0] : heroName(who);
    return (
      '<span class="cport' +
      (enemy ? ' hostile' : '') +
      '" aria-hidden="true">' +
      (enemy ? '<canvas width="88" height="88" data-monster="' + who.id + '"></canvas>' : face(who.id)) +
      '</span><span class="cname"><small>' +
      name +
      '</small><b>' +
      text +
      '</b></span>'
    );
  }
  function turns(order, now) {
    return order
      .map((id, i) => {
        const enemy = id >= 4,
          who = enemy ? g.enemies[id - 4] : g.heroes[id];
        const name = enemy ? foes[who.id][0] : heroName(who);
        return (
          '<div class="diamond ' +
          (enemy ? 'hostile ' : '') +
          (i === 0 && now ? 'lead' : '') +
          '" title="' +
          name +
          '" aria-label="' +
          name +
          '">' +
          '<div class="facet">' +
          (enemy
            ? '<canvas width="88" height="88" data-monster="' + who.id + '"></canvas>'
            : face(who.id)) +
          '</div></div>'
        );
      })
      .join('');
  }
  // Where each painting's walkable floor begins (fraction of its height) and how
  // much it is enlarged from the bottom edge in battle (ground.css). Fighters'
  // feet are kept below that line so nobody stands against the sky.
  const SPELL_OX = 320; // rem the spell canvases extend past each stage edge
  const GROUND = {
    keep: [0.42, 1],
    garden: [0.42, 1],
    summit: [0.43, 1],
    briar: [0.52, 1.04],
    rime: [0.56, 1.14],
    eclipse: [0.58, 1.15],
    tide: [0.59, 1.15],
    storm: [0.53, 1.06],
    sakura: [0.56, 1.14],
    abyss: [0.54, 1.09],
  };
  // The lowest foot height (stage rem) that still lands on the painted floor.
  function groundLine(small) {
    const [edge, zoom] = GROUND[landscape] || GROUND.keep;
    const remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 1,
      vh = innerHeight / remPx,
      stageH = small ? 1080 : 750,
      top = (vh - stageH) / 2;
    // Landscape: the painting fills the screen, enlarged from the bottom.
    // Portrait: it is 800rem tall, 145rem above centre, enlarged from its bottom.
    const floor = small
      ? (vh + 800) / 2 - 145 - 800 * zoom + 800 * zoom * edge
      : vh - (1 - edge) * zoom * vh;
    return floor - top + 14;
  }
  function grounded(foot, small) {
    const [lo, hi] = small ? [232, 500] : [315, 566];
    const line = groundLine(small);
    if (line <= lo) return foot;
    const bottom = Math.min(small ? 560 : 610, Math.max(hi, line + (small ? 190 : 200)));
    return Math.round(line + ((foot - lo) * (bottom - line)) / (hi - lo));
  }
  function combatPoints(small) {
    // Formation: slots 0-1 are the front row (nearer the foes), 2-3 the back row.
    const heros = small
      ? [
          [452, 318],
          [474, 500],
          [552, 270],
          [572, 452],
        ]
      : [
          [834, 384],
          [858, 566],
          [948, 344],
          [972, 524],
        ];
    const formations = small
      ? [
          [[211, 421]],
          [
            [127, 299],
            [311, 478],
          ],
          [
            [240, 232],
            [100, 397],
            [331, 470],
          ],
        ]
      : [
          [[300, 481]],
          [
            [202, 393],
            [425, 519],
          ],
          [
            [292, 315],
            [137, 482],
            [450, 513],
          ],
        ];
    const locs = formations[g.enemies.length - 1];
    const points = heros.map(([x, raw], i) => {
      const foot = grounded(raw, small);
      // Every hero stands the same size in every slot (Philip 28 Dec); the
      // painted sheets are evened out per hero and per frame in sprites.js.
      const h = small ? 75 : 82;
      return { x: x - (i === g.order[0] ? 26 : 0), y: foot - h * 0.5, h, foot };
    });
    g.enemies.forEach((e, i) => {
      const [x, raw] = locs[i],
        foot = grounded(raw, small),
        base =
          e.type === 'boss'
            ? 291
            : {
                slime: 114,
                bat: 131,
                wisp: 119,
                mimic: 136,
                knight: 149,
                cap: 122,
                hornet: 132,
                boar: 156,
                wolf: 152,
                owl: 137,
                guard: 151,
                shade: 136,
                eye: 122,
                hound: 151,
              }[e.id] || 134;
      const h = Math.round(base * (small ? 0.81 : 1) * (g.enemies.length === 3 ? 0.92 : 1));
      points.push({ x, y: foot - h * 0.5, h, foot });
    });
    return points;
  }
  function atPoint(p, extra = '') {
    return 'style="--x:' + p.x + 'rem;--foot:' + p.foot + 'rem;--h:' + p.h + 'rem;' + extra + '"';
  }
  function actorView(p, id) {
    const monster = id >= 4,
      who = monster ? g.enemies[id - 4] : g.heroes[id];
    const live = who.hp > 0;
    if (monster && !live) return '';
    const scene =
      '<span class="ground"></span>' +
      (monster && who.type === 'boss' ? '<canvas class="aura" width="320" height="300"></canvas>' : '') +
      '<canvas class="bodyart" width="520" height="360"></canvas>';
    if (!monster)
      return (
        '<div class="fighter herofigure ' +
        (who.buffs.guard || who.buffs.taunt || who.buffs.ward ? 'braced ' : '') +
        (g.order[0] === id ? 'actinghero' : '') +
        '" data-combatant="' +
        id +
        '" ' +
        atPoint(p) +
        '>' +
        scene +
        '</div>'
      );
    const name = foes[who.id][0],
      weak = DB.weak(who);
    const seen = DB.known(g, who.id);
    const weakness =
      '<span class="weakline"><small>Weak</small>' +
      weak.map((t) => (seen.includes(t) ? sigil(t) : '<span class="sigil unknown">?</span>')).join('') +
      '</span>';
    const info =
      '<span class="tagname">' +
      name +
      '</span>' +
      meter(who.hp, who.maxhp, 'foehp') +
      shieldline(who) +
      weakness +
      span(badges(who), 'foeeffects');
    return button(
      'aim-' + id,
      scene + span(info, 'nameplate') + span('', 'foepointer'),
      'fighter opponent ' + (id === g.target ? 'targeted' : ''),
      atPoint(p) +
        ' data-combatant="' +
        id +
        '" aria-label="' +
        name +
        ', ' +
        who.hp +
        ' HP, weak to ' +
        weak.map((t) => (seen.includes(t) ? t : 'unknown')).join(', ') +
        '. Next move ' +
        foresight(id) +
        '" aria-pressed="' +
        (id === g.target) +
        '"',
    );
  }
  function enemyInfo(id) {
    const e = g.enemies[id - 4];
    return (
      '<h3>' +
      foes[e.id][0] +
      ' <small>' +
      e.hp +
      ' / ' +
      e.maxhp +
      ' HP' +
      (e.armor ? ' · ' + e.armor + ' armor' : '') +
      '</small></h3>' +
      '<p><b>Next</b> ' +
      foresight(id) +
      '</p>' +
      '<p>Weak to ' +
      DB.weak(e)
        .map((t) => (DB.known(g, e.id).includes(t) ? t : '?'))
        .join(' & ') +
      ' &nbsp; · &nbsp; Resists ' +
      DB.resist(e) +
      '</p>'
    );
  }
  function pickTarget(slot) {
    if (!DB.current(g) || busy || !DB.target(g, slot)) return;
    for (const el of $$('.opponent')) {
      const on = Number(el.dataset.combatant) === slot;
      el.classList.toggle('targeted', on);
      el.setAttribute('aria-pressed', on);
    }
    $('.intel').innerHTML = enemyInfo(slot);
    Commands.refresh();
    store();
    music.sfx('move');
  }
  function cycleTarget(step) {
    const living = g.enemies
      .map((e, i) => (e.hp ? i + 4 : -1))
      .filter((i) => i > 0)
      // Sorted by where they stand on screen: the lens is mirrored, so by -x.
      .sort((a, b) => currentBattle.points[b].x - currentBattle.points[a].x);
    const index = living.indexOf(g.target);
    if (living.length > 1) pickTarget(living[(index + living.length + step) % living.length]);
  }
  function drawBattle() {
    const small = smallBattle.matches,
      who = DB.current(g);
    const w = small ? 625 : 1280,
      h = small ? 1080 : 750;
    const points = combatPoints(small);
    currentBattle = { points, w, h, small, skill: 0 };
    const timeline =
      '<div class="sequence">' +
      '<div class="orderbox">' +
      span('This turn') +
      row(turns(g.order, true), 'initiative') +
      '</div>' +
      '<div class="bridge"><i></i></div>' +
      '<div class="orderbox next">' +
      span('Next turn') +
      row(turns(g.next, false), 'initiative') +
      '</div></div>';
    const party = '<aside class="statuslist">' + g.heroes.map(status).join('') + '</aside>';
    const orderTitle = row(
      'Floor ' + g.floor + ' · ' + roomTitle() + '<i></i>Round ' + g.round,
      'roomcount',
    );
    const field =
      '<div class="lens">' +
      points.map(actorView).join('') +
      // The spell layers run SPELL_OX past each side of the stage, so a camera
      // pan (or the mirrored reverse shot) never shows their edge.
      ['spellplane', 'spellfloor', 'spelllight']
        .map((k) => '<canvas class="' + k + '" data-ox="' + SPELL_OX + '" width="' + (w + 2 * SPELL_OX) + '" height="' + h + '"></canvas>')
        .join('') +
      '</div>';
    const hint =
      who && g.enemies.filter((e) => e.hp).length > 1
        ? button('cycle', '<span>‹</span> Change target <span>›</span>', 'cycle')
        : '';
    const reading =
      '<div class="reading"><section class="intel">' +
      enemyInfo(who ? g.target : g.order[0]) +
      '</section><section class="insight">' +
      (who
        ? ''
        : '<h3>' +
          foes[g.enemies[g.order[0] - 4].id][0] +
          '’s turn</h3><p>' +
          foresight(g.order[0]) +
          '</p>') +
      '</section>' +
      hint +
      '</div>';
    stage.innerHTML =
      '<section class="battleview ' +
      (lastScreen !== 'combat' ? 'battlein' : '') +
      '">' +
      field +
      timeline +
      party +
      orderTitle +
      bust(who) +
      Commands.list(g, currentBattle, { sigil, updateFocus, cycleTarget }) +
      reading +
      '<div class="callout"></div></section>';
    currentBattle.lens = $('.lens');
    currentBattle.effect = $('.spellplane').getContext('2d');
    currentBattle.light = $('.spelllight').getContext('2d');
    currentBattle.floor = $('.spellfloor').getContext('2d');
    scenery.style.transform = '';
    HD2D.attach(currentBattle.lens, $('.spellplane'), $('.spelllight'));
    currentBattle.figures = $$('.fighter').map((el) => {
      const id = Number(el.dataset.combatant),
        hero = id < 4;
      return {
        id,
        el,
        hero,
        point: points[id],
        body: hero ? g.heroes[id] : g.enemies[id - 4],
        ink: el.querySelector('.bodyart').getContext('2d'),
        aura: el.querySelector('.aura')?.getContext('2d'),
      };
    });
    const boss = g.enemies.find((e) => e.type === 'boss' && e.hp > 0);
    const stamp = g.zone + ':' + g.floor;
    if (show && boss) $('.battleview').insertAdjacentHTML('beforeend', BossFight.overlay(show));
    else if (boss && !reduced.matches && g.round === 1 && g.introduced !== stamp) {
      g.introduced = stamp;
      store();
      const lead = g.heroes.find((h) => h.hp > 0) || g.heroes[0];
      show = BossFight.begin(
        { id: boss.id, name: foes[boss.id][0] },
        { id: lead.id, name: classes[lead.id].given },
        g.floor === 3 || boss.id === 'sovereign',
      );
      busy = true;
      $('.battleview').insertAdjacentHTML('beforeend', BossFight.overlay(show));
      music.sfx('enter');
    }
    if (show) {
      playBattle(performance.now());
      return;
    }
    if (who) Commands.preview('skill-0');
    else if (!dialog) scheduleEnemy();
    playBattle(performance.now());
  }
  // Camera and overlay for the boss show: push in on the boss, cut to the
  // speaker, then pull back with a shake as the aura erupts.
  function stageShow(scene, staged, t) {
    const root = $('.bossshow');
    BossFight.paint(root, show, staged);
    const bossSlot = g.enemies.findIndex((e) => e.type === 'boss') + 4;
    const lead = Math.max(0, g.heroes.findIndex((h) => h.hp > 0));
    const { beat, p } = staged;
    const focus = beat.kind === 'line' && beat.hero ? scene.points[lead] : scene.points[bossSlot];
    if (!focus) return;
    let zoom = 1,
      shake = 0;
    if (beat.kind === 'enter') zoom = 1.55 - 0.15 * p;
    else if (beat.kind === 'line') zoom = beat.hero ? 1.32 : show.rage ? 1.22 : 1.4;
    else if (beat.kind === 'settle') {
      // Hold wide on the powered-up boss, drifting in a touch, as the shake dies.
      zoom = 1 + 0.05 * p * (2 - p);
      shake = 3 * (1 - p);
    } else if (beat.kind === 'form') {
      // Hold wide on the new form while its title card lands.
      zoom = 1.1 - 0.1 * p;
      shake = 5 * (1 - p);
    } else {
      zoom = (show.rage ? 1.22 : 1.4) - (show.rage ? 0.22 : 0.4) * Math.min(1, Math.max(0, (p - 0.4) / 0.5));
      shake = p < 0.45 ? p * 5 : p < 0.6 ? 14 : 14 * (1 - (p - 0.6) / 0.4);
      root?.classList.toggle('early', p < 0.42);
      if (!show.stung) {
        // The sting's orchestral hit sits 4.05 s in; line it up with the burst.
        show.stung = true;
        music.cue('boss_awaken', Math.max(0, 4.05 - beat.len * 0.45));
      }
      if (!show.boomed && p >= 0.45) {
        show.boomed = true;
        HD2D.flash?.(0.7);
      }
    }
    const cx = scene.w / 2,
      cy = scene.h / 2,
      fy = focus.foot - focus.h * 0.55;
    const sx = Math.sin(t * 0.09) * shake,
      sy = Math.cos(t * 0.11) * shake * 0.6;
    // Headroom (Philip 27 Dec: the boss's head was cut off by the top bar on
    // some landscape screens). Each frame, look at where the boss's painted
    // head actually landed and nudge the lens down until it clears the bar.
    const onBoss = focus === scene.points[bossSlot];
    if (onBoss) {
      const head = bossHead(scene, bossSlot, show);
      if (head != null) show.lift = Math.max(0, (show.lift || 0) + 0.6 * (96 + 34 - head));
    } else show.lift = Math.max(0, (show.lift || 0) * 0.8);
    // Bring the subject most of the way to the centre as the lens closes in.
    const pull = Math.min(1, (zoom - 1) / 0.4) * 0.75;
    // The lens is mirrored (heroes on the left), so aim at the mirrored x.
    const tx = (cx - (scene.w - focus.x)) * zoom * pull + sx;
    const ty = (cy - fy) * zoom * pull + sy + (show.lift || 0);
    scene.lens.style.transform =
      'translate(' + tx.toFixed(1) + 'rem,' + ty.toFixed(1) + 'rem) scale(' + zoom.toFixed(3) + ') scaleX(-1)';
  }
  // Where the top of the boss's painted body sits on screen now, in stage
  // units from the top of the battle box. The sprite box has empty space
  // above the head, so the first painted row is looked up from the pixels.
  function bossHead(scene, slot, show) {
    const fig = scene.figures?.find((f) => f.id === slot);
    const art = fig?.el.querySelector('.bodyart');
    if (!art || !art.width) return null;
    // The pose moves (breathing, raised arms), so look again every few
    // frames and keep the highest point seen.
    show.headTick = (show.headTick || 0) + 1;
    if (show.headRow == null || show.headTick % 6 === 0) {
      let row = -1;
      try {
        const half = Math.ceil(art.height * 0.6);
        const d = art.getContext('2d').getImageData(0, 0, art.width, half).data;
        for (let y = 0; y < half && row < 0; y += 2)
          for (let x = 0; x < art.width; x += 2)
            if (d[(y * art.width + x) * 4 + 3] > 40) {
              row = y;
              break;
            }
      } catch (e) {
        row = 0;
      }
      if (row >= 0) show.headRow = Math.min(show.headRow ?? 1, row / art.height);
    }
    if (show.headRow == null) return null;
    const box = scene.lens.parentElement.getBoundingClientRect();
    const r = art.getBoundingClientRect();
    return (r.top + show.headRow * r.height - box.top) / (box.height / scene.h);
  }
  // The boss show runs on the battle clock; when it ends, hand control back.
  function endShow() {
    show = null;
    busy = false;
    $('.bossshow')?.remove();
    currentBattle.lens.style.transform = '';
    currentBattle.lens.classList.remove('mirror');
    if (DB.current(g)) Commands.preview('skill-0');
    else if (!dialog) scheduleEnemy();
  }
  function scheduleEnemy() {
    clearTimeout(enemyTimer);
    enemyTimer = setTimeout(
      () => {
        if (!dialog && !busy && screen() === 'combat' && !DB.current(g)) runFX(DB.enemyAct(g));
      },
      (reduced.matches ? 250 : 550) / speed,
    );
  }
  // Auto battle: heal a hurt ally if possible, otherwise use the hardest-hitting
  // skill the hero can afford (area skills count every foe they reach).
  function autoPick() {
    const h = DB.current(g);
    if (!h) return -1;
    const style = Commands.style();
    const alive = g.enemies.filter((e) => e.hp).length;
    const hurt = g.heroes.some((a) => a.hp && a.hp < a.maxhp * 0.4);
    let best = 0,
      score = -1;
    for (const n of DB.actions(h)) {
      const s = DB.skill(g, n, style);
      if (s.cost > h.mp) continue;
      let v = (s.damage || 0) * (s.area ? alive : 1);
      if (hurt && s.heal) v += 1000 + s.heal;
      if (n === 3) v = -1;
      if (v > score) (score = v), (best = n);
    }
    return best;
  }
  function autoStep() {
    autoTimer = 0;
    if (!autoBattle || busy || dialog || show || screen() !== 'combat' || !DB.current(g)) return;
    const n = autoPick();
    if (n < 0) return;
    const fx = DB.act(g, n, Commands.style());
    if (fx) runFX(fx);
  }
  function finishAction(fx) {
    busy = false;
    action = null;
    if (
      fx.result === 'next' &&
      g.enemy?.type === 'boss' &&
      g.enemy.enraged &&
      document.body.dataset.boss === 'boss'
    ) {
      music.sfx('phase');
      const second = g.enemy.form === 2;
      tip(
        (second ? 'Second form! Stronger attacks and a tougher shield. ' : 'Half HP · ' + realm().phase + ' ') +
          'Weak to ' +
          DB.weak(g.enemy).join(' and ') +
          '.',
      );
      if (second) music.sample('boss_roar', 0.3);
      if (!reduced.matches) show = BossFight.rage({ id: g.enemy.id, name: foes[g.enemy.id][0], form: second });
    }
    let tale = null,
      finale = null,
      quests = [];
    if (fx.result === 'won') {
      if (g.enemy?.type === 'boss') {
        data.tales = Array.isArray(data.tales) ? data.tales : [];
        if (!data.tales.includes(g.zone)) {
          data.tales.push(g.zone);
          tale = Story.outro(g.enemy.id, g.zone);
        }
        quests = DB.quest(g, data);
        if (g.enemy.id === 'sovereign' && !data.seenEnding) {
          data.seenEnding = true;
          finale = g.heroes[0].id;
        }
      }
      const shard = DB.fragment(g, data);
      if (shard)
        tip('Star fragment found (' + shard + ' of ' + DB.FRAGMENTS + '). A new journal page: ' + Story.journal[shard - 1][0] + '.');
      DB.reward(g, data);
      for (const name of DB.bond(g, data)) tip('New duo technique: ' + name + '!');
      music.sfx('reward');
      music.cue('victory');
    }
    if (fx.result === 'lost' || fx.result === 'next') {
      DB.bankPoison(g, data);
    }
    if (fx.result === 'lost') {
      g.screen = 'defeat';
      settleRun();
      music.sfx('lose');
    }
    render();
    if (tale?.length || quests.length || finale !== null)
      setTimeout(() => tell(tale || [], quests, finale === null ? null : () => ending(finale)), reduced.matches ? 0 : 700);
  }
  // A keeper's last words, then each hero's quest scene, one card after another.
  // The Sovereign's first fall: the ending film, an epilogue for whoever led
  // the party, then the credits. The reward screen waits underneath.
  function ending(leader) {
    store();
    film(['ending'], [], () => {
      hud.inert = stage.inert = true;
      Story.show(Story.ending(leader), {
        kind: 'epilogue',
        title: 'Epilogue',
        subtitle: 'Spire of the Fallen Star',
        done: () =>
          Story.roll(() => {
            hud.inert = stage.inert = false;
            updateFocus(defaultFocus());
          }),
      });
    });
  }
  function tell(lines, quests, after) {
    const cards = [];
    if (lines.length) cards.push([lines, { kind: 'keeper' }]);
    for (const [id, step] of quests) {
      const q = DB.quests[id];
      cards.push([
        [Story.quest(id, step)],
        {
          kind: 'namecard quest',
          portrait: face(id),
          title: step === 3 ? q[0] : classes[id].hero,
          subtitle: step === 3 ? 'Quest complete · ' + q[3] + ' on every climb' : 'Personal quest · part ' + step + ' of 3',
        },
      ]);
    }
    const next = () => {
      const card = cards.shift();
      if (card) Story.show(card[0], { ...card[1], done: next });
      else after?.();
    };
    next();
  }
  function runFX(fx) {
    if (!fx) return;
    busy = true;
    const { points, figures } = currentBattle;
    const source = points[fx.source],
      strike = fx.hits.find(
        ([slot, , kind]) => slot !== fx.source && ['hurt', 'crit', 'buff'].includes(kind),
      );
    const target = points[strike?.[0]] || source || points[fx.hits[0]?.[0]] || points[0];
    const melee =
      !!strike &&
      (fx.type === 'Slash' ||
        fx.type === 'Dagger' ||
        fx.type === 'Piercing' ||
        fx.type === 'Blunt' ||
        fx.name === 'Strike');
    let duration = reduced.matches
      ? 250
      : ['Inferno', 'Briar Storm', 'Whiteout', 'Starfall Rift'].includes(fx.name)
        ? 1380
        : fx.source < 0
          ? 710
          : melee
            ? 950
            : 1100;
    const pose = fx.name === 'Defend' ? 'defend' : melee ? 'attack' : 'cast';
    // Big moves get extra time for the HD-2D push-in and swing (camera.js).
    if (!reduced.matches) duration = BattleCam.stretch(fx, duration, points);
    if (fx.duo != null && !reduced.matches) duration = Math.max(duration, 1500);
    duration = Math.round(duration / speed);
    if (fx.boost) fx.hits.push([fx.source, 'Boost ×' + fx.boost, 'boost']);
    // A full three-point boost opens with a white flash.
    if (fx.boost === 3 && !reduced.matches) HD2D.flash?.(0.55);
    const shot = BattleCam.plan(fx, points, duration);
    shot.melee = melee; // a melee hero is already beside the target: no foreground double
    // Lightning and library-layered moves: a dimmer white-out so the bolt shows.
    shot.zap = window.spellIsLightning?.(fx) ? 0.35 : window.spellLayered?.(fx) ? 0.5 : 0;
    // Hit stop (Philip 29 Dec, after a pixel-art "impact" clip): the whole fight
    // freezes for a moment as the blow lands, longer for crits and specials and
    // longest on the blow that ends the battle. Kept short (Philip likes his
    // freezes tight): 3 frames on a plain hit.
    const struck = fx.hits.filter(([slot, , kind]) => slot !== fx.source && ['hurt', 'crit'].includes(kind));
    const lethal = struck.some(([slot]) => slot >= 4 && !g.enemies[slot - 4]?.hp);
    const finale = lethal && g.enemies.every((e) => !e.hp);
    const stop =
      reduced.matches || !struck.length
        ? 0
        : finale
          ? 170
          : lethal || struck.some(([, , kind]) => kind === 'crit')
            ? 95
            : fx.skill > 0 && fx.name !== 'Strike'
              ? 70
              : 50;
    action = { fx, source, target, melee, pose, start: performance.now(), duration, shot, stop, lethal, finale };
    $('.battleview').classList.add('animated');
    $('.callout').innerHTML = callout(fx, fx.duo != null ? 'Duo · ' + fx.name : fx.name);
    $('.callout').classList.toggle('duo', fx.duo != null);
    if (fx.duo != null && !reduced.matches) HD2D.flash?.(0.5);
    $('#announce').textContent = g.log;
    if (!reduced.matches) {
      const stack = {};
      for (const [slot, txt, kind] of fx.hits) {
        const point = points[slot];
        if (!point) continue;
        // Extra words on one fighter (Break!, Shatter!) rise in a column above the number.
        const tier = (stack[slot] = (stack[slot] ?? -1) + 1);
        const label = document.createElement('div');
        label.className = 'hitlabel ' + kind + (finale && slot >= 4 && !g.enemies[slot - 4]?.hp && ['hurt', 'crit'].includes(kind) ? ' finisher' : '');
        const word = txt.split(' ');
        label.innerHTML = (word.length > 1 ? '<small>' + word[0] + '</small>' : '') + word.at(-1);
        label.style.cssText =
          'left:' +
          point.x +
          'rem;top:' +
          Math.max(137 - tier * 40, point.foot - point.h - tier * 40) +
          'rem;--wait:' +
          // On a big move the number waits for the white flash to clear.
          (duration * (shot.tier === 'big' ? 0.62 : 0.54) +
            60 * fx.hits.findIndex(([s]) => s === slot) +
            130 * tier +
            stop) +
          'ms;--life:' +
          duration * 0.56 +
          'ms';
        currentBattle.lens.append(label);
      }
      for (const f of figures) {
        if (!f.body.hp && fx.hits.some(([slot]) => slot === f.id)) {
          f.el.style.setProperty('--drop', duration * 0.62 + stop + 'ms');
          f.el.style.setProperty('--dissolve', duration * 0.36 + 'ms');
          f.el.classList.add('vanquished');
        }
      }
    } else {
      $('.callout').innerHTML = callout(fx, fx.name + ' ' + fx.hits.map((h) => h[1]).join('  '));
    }
    fx.boss = fx.source >= 4 && g.enemies[fx.source - 4]?.type === 'boss';
    music.action(fx, duration, g.heroes[fx.source]?.id);
    setTimeout(() => finishAction(fx), duration + stop);
  }
  // Finishing blow: a felled enemy bursts into a chunky cloud of smoke.
  function finisherPuff(ctx, fx, points, p, big) {
    const q = clamp((p - 0.53) / 0.45);
    if (q <= 0 || q >= 1) return;
    const ox = SPELL_OX;
    ctx.save();
    for (const [slot, , kind] of fx.hits) {
      if (slot < 4 || g.enemies[slot - 4]?.hp || !['hurt', 'crit'].includes(kind)) continue;
      const pt = points[slot];
      if (!pt) continue;
      // Stage units; the lens's own mirror flips it with everything else.
      const cx = pt.x + ox,
        cy = pt.foot - pt.h * 0.42;
      const n = big ? 15 : 10;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + i * 0.7;
        const spread = (big ? 120 : 85) * (1 - (1 - q) ** 2.4);
        const r = (big ? 46 : 34) * (0.55 + 0.45 * Math.sin(i * 3.1) ** 2) * (0.6 + q * 0.7);
        const x = cx + Math.cos(a) * spread * (0.6 + (i % 3) * 0.25) + (i % 2 ? 8 : -6) * q * 10;
        const y = cy + Math.sin(a) * spread * 0.55 - q * 34;
        const fade = 1 - q ** 1.6;
        ctx.globalAlpha = 0.9 * fade;
        ctx.fillStyle = '#b6aec9';
        ctx.beginPath();
        ctx.arc(x, y + r * 0.18, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f2eef8';
        ctx.beginPath();
        ctx.arc(x - r * 0.18, y - r * 0.12, r * 0.78, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }
  function playBattle(t) {
    const scene = currentBattle;
    if (!scene) return;
    if (autoBattle && !autoTimer && !busy && !dialog && !show && screen() === 'combat' && DB.current(g))
      autoTimer = setTimeout(autoStep, 450 / speed);
    const motion = action && !reduced.matches ? action : null;
    // The action clock holds at the moment of contact (p = 0.5) for the hit stop.
    const contact = motion ? motion.start + motion.duration * 0.5 : 0;
    const held = motion ? Math.min(Math.max(t - contact, 0), motion.stop || 0) : 0;
    const frozen = !!motion && t >= contact && t < contact + (motion.stop || 0);
    const p = motion ? clamp((t - motion.start - held) / motion.duration) : 0;
    // Hit flash (Philip 29 Dec, after an Eternal Anima clip): the struck body
    // washes almost white, still showing its shape, holds about a quarter of a
    // second with a soft white glow, then snaps back. The killing blow burns
    // fully white with a warm rim and holds a little longer.
    const since = motion ? t - contact : -1;
    const flashFor = (dead) => {
      if (since < 0) return 0;
      const hold = dead ? 330 : 240;
      return since < hold ? 1 : Math.max(0, 1 - (since - hold) / 90);
    };
    if (!motion && !show && t - (scene.lastPaint || -100) < 55) return;
    scene.lastPaint = t;
    const time = reduced.matches ? 0 : t * 0.001;
    const fx = motion?.fx;
    const points = scene.points.slice();
    const strike = motion?.melee;
    const lift = ease(clamp((p - 0.12) / 0.32)) * (1 - ease(clamp((p - 0.61) / 0.34)));
    const windup = Math.sin(Math.PI * clamp(p / 0.22));
    const recoil = Math.sin(Math.PI * clamp((p - 0.5) / 0.28));
    const cam = motion ? BattleCam.frame(motion.shot, p, scene.w, scene.h, scene.small ? 0.4 : 1) : null;
    const staged = show ? BossFight.frame(show, t) : null;
    if (show && staged) stageShow(scene, staged, t);
    for (const f of scene.figures) {
      const { id, hero, point, body, ink, el } = f;
      f.flash = 0;
      if (f.aura) {
        // The boss's aura: full blaze during the power-up, a steady burn once enraged.
        const boss = body.form === 2 ? 0.95 : body.enraged ? 0.55 : 0;
        const lift = staged && staged.beat.kind === 'aura' ? Math.min(1, staged.p * 2.2) : staged?.aura || 0;
        const burst = staged && staged.beat.kind === 'aura' ? Math.max(0, (staged.p - 0.45) / 0.55) : 0;
        const tone = BossFight.info(body.id).tone;
        BossFight.aura(f.aura, time, Math.max(boss, lift), burst, tone);
        if (body.form === 2 && body.hp) StatusFX.formGround(f.aura, time, tone);
        f.glow = BossFight.rim(Math.max(boss * 0.7, lift), tone, time);
      }
      const source = fx?.source === id || (fx?.duo != null && fx.duo === id);
      const second = fx?.duo === id;
      const hit = fx?.hits.find(
        ([i, label, kind]) => i === id && (label === 'Block' || ['hurt', 'crit', 'dot'].includes(kind)),
      );
      let pose = 'idle',
        phase = 0,
        dx = 0,
        dy = 0;
      if (source) {
        pose = motion.pose;
        phase = p;
        if (strike) {
          const target = motion.target;
          const sign = hero ? 1 : -1;
          const gap = clamp((point.h + target.h) * 0.47, 62, 177);
          dx = (target.x + sign * gap * (second ? 1.45 : 1) - point.x) * lift + sign * windup * 12;
          dy = (target.foot + (second ? 26 : 0) - point.foot) * lift - Math.sin(lift * Math.PI) * (second ? 48 : 34);
        } else if (motion.pose !== 'defend') {
          dx = (hero ? -13 : 15) * lift;
          dy = -5 * Math.sin(Math.PI * p);
        }
      }
      // Anticipate an incoming strike, then recoil unless braced behind a guard.
      const blocking = hero && (hit?.[1] === 'Block' || el.classList.contains('braced'));
      if (!source && hit && p > 0.13 && p < (blocking ? 0.88 : 0.51) && hit[2] !== 'dot') {
        pose = 'defend';
        phase = clamp((p - 0.13) / 0.75);
      }
      // The struck fighter stays solid in front of the spell's body, lit by it.
      el.classList.toggle('struck', !!(hit && !hero && p > 0.44 && p < 0.86));
      if (hit && p > 0.5 && !blocking) {
        pose = 'hurt';
        phase = clamp((p - 0.5) / 0.42);
        dx += (hero ? 16 : -16) * recoil;
        dy -= 7 * recoil;
        // Knockback (Philip 28-29 Dec): every blow on an enemy shoves it back,
        // a melee special a full step with a small hop, any other hit a short
        // skid; then it slides home. Bosses budge less, crits and finishers more.
        if (!hero && fx.source < 4 && hit[2] !== 'dot') {
          const special = strike && fx.skill > 0 && fx.name !== 'Strike';
          const shove = ease(clamp((p - 0.5) / 0.09));
          const home = ease(clamp((p - 0.68) / 0.28));
          const k =
            shove *
            (1 - home) *
            (g.enemy.type === 'boss' ? 0.45 : 1) *
            (hit[2] === 'crit' ? 1.3 : 1) *
            (!body.hp ? 1.35 : 1);
          dx -= (special ? 48 : strike ? 22 : 14) * k;
          dy -= (special ? 12 : 4) * Math.sin(Math.PI * clamp((p - 0.5) / 0.15)) * (1 - home);
        } else if (hero && hit[2] !== 'dot') {
          // Heroes rock back a little when an enemy lands a blow.
          const k = ease(clamp((p - 0.5) / 0.09)) * (1 - ease(clamp((p - 0.68) / 0.28)));
          dx += 12 * k;
        }
      }
      if (!body.hp && (!hit || p > 0.79)) pose = 'fallen';
      if (hero && body.hp && pose === 'idle' && (body.buffs.guard || body.buffs.taunt)) {
        pose = 'defend';
        phase = 0.5;
      }
      if (motion) {
        // Fighters nearer the camera slide further while it swings round.
        dx += BattleCam.parallax(cam, point.foot, scene.h);
        el.style.transform = 'translate(' + dx.toFixed(2) + 'rem,' + dy.toFixed(2) + 'rem)';
        el.style.zIndex = source ? '6' : '';
        points[id] = { ...point, x: point.x + dx, y: point.y + dy };
        // Lightning (Philip 27 Dec): the struck sprite flickers between a
        // white-blue flash and a dark x-ray frame and jitters while the
        // current runs through it.
        const shocked = hit && !blocking && p > 0.47 && p < 0.86 && window.spellIsLightning?.(fx);
        if (shocked) {
          const on = Math.floor(p * 46) % 2;
          el.style.transform =
            'translate(' + (dx + (on ? 4 : -4)).toFixed(2) + 'rem,' + (dy + (on ? -2 : 1)).toFixed(2) + 'rem)';
          ink.canvas.style.filter = on
            ? 'brightness(2.4) saturate(0.3) drop-shadow(0 0 12rem #8fe9ff)'
            : 'brightness(0.45) contrast(1.8) sepia(1) hue-rotate(170deg) saturate(3) drop-shadow(0 0 9rem #3aa8ff)';
        } else if ((f.flash = hit && !blocking && hit[2] !== 'dot' ? flashFor(!body.hp) : 0) > 0) {
          const k = f.flash;
          ink.canvas.style.filter = body.hp
            ? 'drop-shadow(0 0 ' + (12 * k).toFixed(1) + 'rem rgba(235,244,255,' + (0.9 * k).toFixed(2) + '))'
            : 'drop-shadow(0 0 ' + (14 * k).toFixed(1) + 'rem rgba(255,196,120,' + k.toFixed(2) + '))';
        } else ink.canvas.style.filter = '';
      }
      if (staged && !hero && body.type === 'boss') {
        const k = staged.beat.kind;
        if (k === 'aura') {
          pose = 'cast';
          phase = staged.p < 0.45 ? staged.p : 0.46 + (staged.p - 0.45) * 0.98;
        }
      }
      if (f.aura) {
        // Emerges from shadow during the entrance, then burns with a rim of light.
        const dark = staged && staged.beat.kind === 'enter' && !show.rage;
        ink.canvas.style.filter =
          'drop-shadow(0 2rem 2rem #21161751) ' +
          (body.form === 2 ? 'saturate(1.35) contrast(1.1) hue-rotate(-14deg)' : 'saturate(0.88)') +
          (dark ? ' brightness(' + Math.max(0, Math.min(1, staged.p * 1.6 - 0.2)).toFixed(2) + ')' : '') +
          (f.glow || '');
      }
      ink.clearRect(0, 0, 520, 360);
      if (hero) drawHero(ink, body.id, 260, 354, 200, time + id * 0.57, pose, phase);
      else {
        ink.save();
        ink.translate(520, 0);
        ink.scale(-1, 1);
        // A second form stands a little taller.
        drawMonster(ink, body.id, 260, 354, body.form === 2 ? 214 : 200, time + id * 0.33, pose, phase);
        ink.restore();
      }
      if (f.flash > 0) {
        // Wash the painted body toward white, keeping a ghost of its shading.
        ink.save();
        ink.globalCompositeOperation = 'source-atop';
        ink.fillStyle = body.hp ? 'rgba(250,250,255,' + (0.68 * f.flash).toFixed(3) + ')' : 'rgba(255,253,246,' + (0.92 * f.flash).toFixed(3) + ')';
        ink.fillRect(0, 0, 520, 360);
        ink.restore();
      }
      if (!hero) {
        if (body.form === 2 && body.hp && pose !== 'fallen')
          StatusFX.form(ink, time, BossFight.info(body.id).tone, 'f' + body.id);
      }
      // Burn, chill, poison, hex and the rest show on the body itself.
      if (body.hp && pose !== 'fallen') StatusFX.draw(ink, body.buffs, time + id * 0.21, (hero ? 'h' : 'm') + body.id);
    }
    if (show && !staged) endShow();
    if (!motion) return;
    const { w, h, lens, effect, light, floor } = scene;
    effect.clearRect(0, 0, w + 2 * SPELL_OX, h);
    light.clearRect(0, 0, w + 2 * SPELL_OX, h);
    floor.clearRect(0, 0, w + 2 * SPELL_OX, h);
    drawSpell(effect, fx, points, p, light, floor);
    if (motion.lethal) finisherPuff(effect, fx, points, p, motion.finale);
    // HD-2D camera (camera.js): push in on the caster, swing to the target, shake
    // on the blow, hard cut back to the wide shot. The interface stays anchored.
    lens.style.transform =
      'translate(' +
      cam.tx.toFixed(2) +
      'rem,' +
      cam.ty.toFixed(2) +
      'rem) scale(' +
      cam.zoom.toFixed(4) +
      ') rotate(' +
      (cam.roll || 0).toFixed(3) +
      'deg)' +
      (cam.mirror ? ' translateX(' + (2 * cam.axis - w).toFixed(2) + 'rem) scaleX(-1)' : '');
    lens.classList.toggle('mirror', !!cam.mirror);
    const view = cam.world,
      remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 1,
      vw = innerWidth / remPx,
      vh = innerHeight / remPx;
    // Overscan the painting so a pan or a swing never shows its edge.
    const cover = Math.max(
      view.zoom,
      1 + (2 * Math.abs(view.tx) + 30) / vw + Math.abs(view.yaw) * 0.012,
      1 + (2 * Math.abs(view.ty) + 30) / vh,
    );
    scenery.style.transform =
      'perspective(1500rem) translate(' +
      view.tx.toFixed(2) +
      'rem,' +
      view.ty.toFixed(2) +
      'rem) rotateY(' +
      view.yaw.toFixed(3) +
      'deg) rotate(' +
      (view.roll || 0).toFixed(3) +
      'deg) scale(' +
      (cover + Math.abs(view.roll || 0) * 0.012).toFixed(4) +
      ')';
    HD2D.play(t, cam, w, h);
  }

  /* Overlays pause the enemy timer. */
  function openDialog(key) {
    clearTimeout(enemyTimer);
    if (!dialog) previous = focusID;
    if (key === 'equipment' || key === 'party') $('#toast').classList.remove('show');
    dialog = key;
    bagKey = '';
    music.sfx('pick');
    drawDialog();
    updateFocus(defaultFocus());
  }
  function closeDialog() {
    if (dialog === 'inn') return inn.back();
    if (dialog === 'mixer') {
      openDialog('menu');
      return updateFocus('mixer');
    }
    if (dialog === 'equipment') return openDialog('party');
    if (dialog === 'lootbag') return openDialog('bag');
    if (dialog === 'bag' && bagKey) {
      bagKey = '';
      drawDialog();
      updateFocus(defaultFocus());
      return;
    }
    dialog = '';
    modal.replaceChildren();
    hud.inert = stage.inert = false;
    music.sfx('back');
    updateFocus(previous);
    if (screen() === 'combat' && !DB.current(g)) scheduleEnemy();
  }
  // Bestiary: every foe the party has found a weakness on, with what is known.
  function bestiaryText() {
    const book = data?.bestiary || {};
    const ids = Object.keys(book).filter((id) => foes[id] && book[id].length);
    if (!ids.length)
      return [['Nothing recorded yet', 'Hit a foe with its weakness to record it here. Ren the Thief learns every weakness of whatever he strikes.']];
    return ids.map((id) => [foes[id][0], 'Weak to ' + book[id].map((t) => sigil(t) + ' ' + t).join(', ') + ' · Resists ' + foes[id][2]]);
  }
  // Journal: one page per star fragment, each with a painting.
  function journalText() {
    const have = Math.min(DB.FRAGMENTS, Number(data?.fragments) || 0);
    const quests = DB.quests
      .map((q, id) => [q, Math.min(3, Number(data?.quests?.[id]) || 0), id])
      .filter(([, n]) => n > 0)
      .map(([q, n, id]) => classes[id].given + ' · ' + (n === 3 ? q[0] + ' (' + q[3] + ')' : 'part ' + n + ' of 3'));
    return [
      [
        'Star fragments · ' + have + ' of ' + DB.FRAGMENTS,
        'Treasure-room guards carry pieces of the fallen star. Each one opens a page.' +
          (quests.length ? '<br>Hero quests: ' + quests.join(' · ') : ''),
      ],
      ...Story.journal.map(([h, p], i) =>
        i < have
          ? [h, '<img class="journal-art" alt="" src="art/journal/' + Story.pages[i] + '.webp">' + p]
          : ['Page ' + (i + 1) + ' · sealed', 'Find another star fragment in a treasure room.'],
      ),
    ];
  }
  const guideText = [
    [
      'Stories on the climb',
      'Each hero has a personal quest told after boss wins. Treasure-room guards carry star fragments that open journal pages (see the Journal tab). Choice rooms ask hard questions, and Bram’s inn changes as the realms fall.',
    ],
    [
      'The Transcendent Tower',
      'Legends promise the power of the gods to those who reach the summit. Few return. Lead four heroes up three floors. Choose a dungeon, shop and clear five rooms before each boss.',
    ],
    [
      'Read the turn order',
      'The large diamond marks the current move. Click a foe or press Tab to target. On Attack, use left and right for damage types. Open Skills to star a favourite. A basic attack restores 2 MP.',
    ],
    [
      'Use weaknesses',
      'Matching a weakness deals 50% more damage. A resisted attack deals 30% less. The action menu shows the final damage. Defend halves the next hit and restores 4 MP.',
    ],
    [
      'Break, boost and combos',
      'Weakness hits knock out a foe’s shield pips. At zero it breaks: it loses its next turn and takes 50% more damage. Each hero gains a boost point per turn (up to 5); press B or View to spend up to 3 on one action for +50% power each. Burn meets ice to Shatter; poison on an exposed foe Spreads. F or L3 toggles 2× speed, U or R3 auto battle. From the third realm, bosses take a second form at half HP.',
    ],
    [
      'Duo techniques and Abyss Ranks',
      'Heroes who win three fights together unlock a duo technique (Kaito and Takeru, Hikari and Shion, Ren and Asagi and more). It appears in the battle menu and costs 2 boost points from both. After reaching the summit, pick an Abyss Rank in the dungeon map for tougher foes and more gold.',
    ],
    [
      'Claim a reward',
      'Each hero can take a reward effect once per climb. Skip for healing. Bosses grant crystals, levels and skills. Summit picks carry over once. Shops rotate trinkets on each visit.',
    ],
  ];
  const effectText = [
    [
      'Hero effects',
      'Guard halves the next hit. Taunt draws the next single strike and halves it. Ward blocks damage until depleted. Power boosts the next attack by 35% or more.',
    ],
    [
      'Enemy effects',
      'Poison stacks and lasts 3 enemy actions. Burn lasts 2. Weak cuts the next enemy attack by 35%. Exposed raises damage taken by 25% until the enemy acts.',
    ],
    [
      'Enemy spells',
      'Frail increases the next hit by 25%. Hex lowers damage for one action by 25%. Acid Rain drains 2 MP. The attack preview shows base damage before individual defenses.',
    ],
    [
      'Supplies',
      'Items cost no turns. Buy trinkets at shops and switch them under Party between rooms. Each filled slot activates a class bonus. Spend XP and AP at the inn.',
    ],
  ];
  const controlText = [
    [
      'Mouse & touch',
      'Select a hero to add or remove them. On the map, select a glowing room and confirm. Tap a foe to target it, then choose a command to act. Progress saves on this device.',
    ],
    [
      'Keyboard',
      'Use arrows or WASD to move. Space selects and Enter confirms. Number keys select heroes, actions, rooms and rewards. Esc goes back. H visits the inn between rooms. I opens the bag and M toggles sound. Adjust voices, music and effects in the game menu under Sound settings.',
    ],
    [
      'Controller',
      'D-pad or left stick to move, A to select, B to go back. Bumpers target foes. Left and right change attack type. Start enters the dungeon or opens the menu. X opens the bag. Y opens this guide. LB visits the inn between rooms. In battle, View boosts, L3 toggles speed and R3 auto battle.',
    ],
    [
      'Lasting bonuses',
      'Run gold and trinkets expire. Loot, training and allies persist. At the inn, spend crystals on blessings or unlock the Saboteur after ten poison kills.',
    ],
  ];
  function drawDialog() {
    hud.inert = stage.inert = true;
    let text = '',
      title = '';
    switch (dialog) {
      case 'inn':
        return inn.draw();
      case 'mixer':
        title = 'Sound settings';
        text = Mixer.draw(button, muted, gamepad);
        break;
      case 'guide':
      case 'effects':
      case 'bestiary':
      case 'journal':
      case 'controls': {
        title = 'How to play';
        const pages = { guide: 'Adventure', effects: 'Effects', controls: 'Controls', bestiary: 'Bestiary', journal: 'Journal' };
        const info =
          dialog === 'guide'
            ? guideText
            : dialog === 'effects'
              ? effectText
              : dialog === 'bestiary'
                ? bestiaryText()
                : dialog === 'journal'
                  ? journalText()
                  : controlText;
        text =
          row(
            Object.entries(pages)
              .map(([id, n]) => button(id, n, 'btn ' + (dialog === id ? 'selected' : '')))
              .join(''),
            'tabs',
          ) + info.map(([h, p]) => '<h3>' + h + '</h3><p>' + p + '</p>').join('');
        break;
      }
      case 'menu': {
        title = 'Game menu';
        const extras =
          (['map', 'shop', 'roster', 'defeat', 'victory', 'provisions'].includes(screen())
            ? button('inn', uiIcon('inn') + 'Visit inn')
            : '') + (activeRun() ? button('abandon', 'End run', 'btn danger') : '');
        const url =
          location.protocol.startsWith('http') && document.documentElement.dataset.build === 'online';
        text =
          (front
            ? ''
            : row(
                span('Slot ' + slot.id) +
                  span('Runs ' + data.runs) +
                  span('Best floor ' + data.highest) +
                  span('Summits ' + data.summits),
                'summary',
              )) +
          (saveStatus === 'temporary' && slot
            ? '<p>Storage blocked. Progress lasts only in this tab.</p>'
            : saveStatus === 'conflict' && slot
              ? '<p>Another tab changed this slot. Your recent changes have not been saved.</p>'
              : '') +
          stack(
            primary('resume', 'Resume') +
              button('guide', uiIcon('book') + 'How to play') +
              button('mixer', uiIcon(muted ? 'muted' : 'sound') + 'Sound settings') +
              (front
                ? ''
                : button(
                    'title',
                    uiIcon('gate') +
                      (saveStatus === 'conflict' ? 'Return to title' : 'Save &amp; return to title'),
                  )) +
              extras,
            'menuitems',
          ) +
          (['phil526.github.io', 'trocaderoarcade.com', 'www.trocaderoarcade.com'].includes(
            location.hostname,
          )
            ? row(
                '<a href="/" data-act="arcade">Back to arcade</a><a href="https://github.com/phil526/phil526.github.io/tree/main/tower-of-the-abyss" data-act="source" target="_blank" rel="noopener">Source code</a>',
                'downloads',
              )
            : url
              ? row(
                  '<a href="Tales-of-the-Abyss.html" download data-act="download">Download game</a><a href="Tales-of-the-Abyss-source.zip" download data-act="source">Source code</a>',
                  'downloads',
                )
              : '');
        break;
      }
      case 'replace':
        title = 'Replace slot ' + pending.id + '?';
        text =
          '<p>Starting a new game will erase this slot’s party, inn progress and unlocks. This cannot be undone.</p>' +
          row(button('resume', 'Cancel') + button('overwrite', 'Replace save', 'btn danger'));
        break;
      case 'abandon':
        title = 'End this run?';
        text =
          '<p>You’ll lose run gold, trinkets, supplies and temporary bonuses. Keep crystals, allies, dungeon loot and training.</p>' +
          row(button('resume', 'Keep playing') + button('reset', 'End run', 'btn danger'));
        break;
      case 'equipment':
        title = 'Trinkets';
        text = Equipment.view(g, button);
        break;
      case 'party':
        title = 'Your party';
        const ally = TowerExtras.guests[g.ally];
        text =
          (ally
            ? '<div class="escort">' +
              TowerExtras.portrait(g.ally) +
              '<div><b>' +
              ally.name +
              ' · ' +
              ally.job +
              '</b><p>' +
              ally.desc +
              '</p></div></div>'
            : '') +
          g.heroes
            .map((h, i) => {
              const perks = h.perks.map((p) => strong(p.name) + ' · ' + DB.perkText(p.key, p.n));
              if (h.weapon)
                perks.unshift(strong(DB.catalog.find((o) => o.id === h.weapon).name) + ' · Equipped.');

              for (const skill of DB.championChoices(h))
                if (skill.rank) perks.push(strong(skill.name) + ' · Rank ' + skill.rank + '.');
              if (g.altar) perks.push(strong('Ashen pact') + ' · +2 base damage.');
              return row(
                spr(h.id) +
                  stack(
                    row(
                      '<h3>' +
                        lit(heroName(h) + ' · Lv. ' + h.level, classes[h.id].color) +
                        '</h3>' +
                        span(
                          icon('heart') +
                            h.hp +
                            '/' +
                            h.maxhp +
                            ' ' +
                            icon('mana') +
                            h.mp +
                            '/' +
                            h.maxmp,
                        ),
                    ) +
                      span(badges(h)) +
                      '<p>' +
                      (perks.join(' ') || 'No bonuses yet.') +
                      '</p>' +
                      '<div class="row kit-links">' +
                      button(
                        'equipment-' + i,
                        uiIcon('Gold') + 'Trinkets · ' + Traders.inventory(h).length + ' / 4',
                        'trainlink',
                      ) +
                      (['map', 'shop', 'provisions'].includes(screen())
                        ? button(
                            'trainhero-' + h.id,
                            uiIcon('tree') +
                              'Train · ' +
                              data.lodge.heroes[h.id].xp +
                              ' XP · ' +
                              data.lodge.heroes[h.id].ap +
                              ' AP',
                            'trainlink',
                          )
                        : '') +
                      '</div>',
                  ),
                'partyline',
              );
            })
            .join('');
        break;
      case 'lootbag': {
        title = 'Dungeon loot';
        const owned = DB.catalog.filter((o) => data.lodge.bag[o.id]);
        const safe = ['map', 'shop', 'provisions'].includes(screen());
        text =
          '<p>' +
          (owned.length
            ? 'These items carry over. Trade or equip them at the inn between rooms.'
            : 'Win battles to collect weapons and treasure.') +
          '</p>' +
          '<div class="bag-grid">' +
          owned
            .map((o) => {
              const worn = data.lodge.heroes[o.owner]?.weapon === o.id;
              return (
                '<div>' +
                wareArt(o) +
                '<span><b>' +
                o.name +
                ' × ' +
                data.lodge.bag[o.id] +
                '</b><small>' +
                (worn ? 'Equipped · ' : '') +
                o.desc +
                '</small></span></div>'
              );
            })
            .join('') +
          '</div>' +
          row(
            button('suppliesback', 'Supplies') +
              (safe ? button('inn', uiIcon('inn') + 'Visit inn', 'btn primary') : ''),
          );
        break;
      }
      case 'bag':
        title = 'Supply bag';
        if (!bagKey) {
          text =
            '<p>Choose an item. Using it costs no turn.</p>' +
            stack(
              Object.entries(stock)
                .map(([key, [name, pic, cost, txt]], i) =>
                  button(
                    'item-' + i,
                    icon(pic) + stack('<h3>' + name + '</h3>' + span(txt)) + strong('× ' + g.items[key]),
                    'btn product',
                  ),
                )
                .join(''),
              'stock',
            ) +
            button(
              'lootbag',
              uiIcon('Gold') +
                'Dungeon loot · ' +
                Object.values(data.lodge.bag).reduce((a, b) => a + b, 0),
              'btn bagloot',
            );
        } else {
          text =
            '<p>' +
            strong(stock[bagKey][0]) +
            ' · ' +
            stock[bagKey][3] +
            '</p>' +
            stack(
              g.heroes
                .map((h, i) =>
                  button(
                    'use-' + i,
                    spr(h.id) +
                      heroName(h) +
                      (bagKey === 'potion' && h.elixir ? ' (+' + h.elixir + ' HP)' : '') +
                      span(
                        icon('heart') + h.hp + '/' + h.maxhp + ' ' + icon('mana') + h.mp + '/' + h.maxmp,
                      ),
                    'btn target ' + (!DB.canUse(g, bagKey, h) ? 'disabled' : ''),
                  ),
                )
                .join(''),
              'stock',
            );
        }
        break;
    }
    modal.innerHTML =
      '<section role="dialog" aria-modal="true" aria-label="' +
      title +
      '" class="dialog panel ' +
      dialog +
      '">' +
      button('close', uiIcon('close'), 'btn tool x', 'aria-label="Back"') +
      '<h1>' +
      title +
      '</h1>' +
      text +
      '</section>';
  }
  function dialogAction(id) {
    const n = number(id);
    if (id === 'close' || id === 'resume' || id === 'mixdone') return closeDialog();
    if (dialog === 'mixer') return Mixer.preview(id, muted, tip);
    if (['guide', 'controls', 'effects', 'bestiary', 'journal', 'abandon', 'mixer'].includes(id)) return openDialog(id);
    if (actName(id) === 'equipment') {
      Equipment.open(n);
      openDialog('equipment');
      return updateFocus('wearer-' + n);
    }
    if (dialog === 'equipment') {
      const reply = Equipment.act(g, id);
      if (reply.changed) {
        store();
        if (['provisions', 'shop'].includes(screen()))
          stage.innerHTML = Traders.view(g, button, screen() === 'shop');
      }
      if (reply.msg) tip(reply.msg);
      music.sfx(reply.changed ? 'equip' : 'pick');
      drawDialog();
      return updateFocus(reply.focus);
    }
    if (id === 'title') {
      if (saveStatus !== 'conflict') store();
      return toTitle();
    }
    if (id === 'overwrite' && dialog === 'replace') {
      closeDialog();
      return selectFile(pending, true);
    }
    if (id === 'reset') return reset();
    if (id === 'lootbag') return openDialog('lootbag');
    if (id === 'suppliesback') return openDialog('bag');
    if (actName(id) === 'trainhero') return visitInn('train', n);
    if (actName(id) === 'item') {
      const key = Object.keys(stock)[n];
      if (!g.items[key]) return warn('Out of stock. Find a shop to buy more.');
      bagKey = key;
      music.sfx('pick');
      drawDialog();
      updateFocus(defaultFocus());
    }
    if (actName(id) === 'use') {
      const fx = DB.use(g, bagKey, n);
      if (!fx) return warn('Choose a hero who needs this item.');
      bagKey = '';
      closeDialog();
      clearTimeout(enemyTimer);
      if (screen() === 'combat') runFX(fx);
      else {
        music.sfx('potion');
        render();
        tip('Item used.');
      }
    }
  }
  const dust = $('#embers'),
    ctx = dust.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function resize() {
    dust.width = Math.round(innerWidth * 0.55);
    dust.height = Math.round(innerHeight * 0.55);
  }
  window.addEventListener('resize', resize);
  smallBattle.addEventListener('change', () => {
    if (screen() === 'combat' && !busy) drawBattle();
  });
  resize();
  let last = 0;
  function frame(t) {
    requestAnimationFrame(frame);
    pollPads(t);
    if (Cinema.active) return;
    if (screen() === 'combat') playBattle(t);
    if (t - last < 45) return;
    last = t;
    const w = dust.width,
      h = dust.height;
    ctx.clearRect(0, 0, w, h);
    const motion = !reduced.matches;
    Ambience.draw(motion && screen() === 'combat' ? landscape : null, t);
    if (screen() === 'combat') HD2D.tick(t);
    if (front) {
      if (front === 'prologue' && dialog) {
        intro.last = t;
        return;
      }
      if (Opening.frame(front, intro, t, motion)) storyControl('nextintro');
      return;
    }
    if (motion) {
      const zone = g?.zone ?? data.zone;
      if (zone) DungeonViews.weather(ctx, w, h, t, zone);
      else
        for (let i = 0; i < 51; i++) {
          let x = ((i * 7831.254) % w) + Math.sin(t / 980 + i) * 6;
          const y = h - ((i * 7291.5 + t * (0.004 + (i % 7) * 0.0015)) % (h * 0.76));
          ctx.fillStyle = i % 5 ? '#ffaf4a' : '#fffbc5';
          ctx.globalAlpha = 0.35 + 0.32 * Math.sin(t / 700 + i);
          ctx.fillRect(Math.round(x), Math.round(y), 1 + (i % 2), 1 + (i % 2));
        }
    }
    for (const c of $$('[data-monster]')) {
      const cc = c.getContext('2d');
      cc.clearRect(0, 0, c.width, c.height);
      drawMonster(cc, c.dataset.monster, c.width / 2, c.height, c.width, reduced.matches ? 0 : t / 1000);
    }
  }
  render();
  requestAnimationFrame(frame);
})();
