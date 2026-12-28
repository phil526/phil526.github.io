/* The title, save ledger and three shots of the opening story. One clock drives
   the actors, the landscape and the progress indicator. No delayed callbacks
   can advance an old film after the player skips or changes files. */
const Opening = (() => {
  'use strict';
  const shots = [
    [
      'beacon',
      'The Transcendent Tower',
      'A star burns at the summit of the Transcendent Tower. Legend says that whoever touches it will wield the power of the gods.',
    ],
    [
      'eclipse',
      'The price of the climb',
      'Adventurers come from every corner of the realm. The stairs shift beneath their feet, and few return to tell of the creatures above.',
    ],
    [
      'tavern',
      'The Lantern Inn',
      'At the foot of the tower, the innkeeper opens his ledger to a fresh page. “Four names, then. Who’s climbing with you?”',
    ],
  ];
  const duration = 8500;
  function checkpoint(run) {
    const n = run.path.length;
    const label = {
      map: 'Map · ' + n + '/5 rooms',
      provisions: 'Shop',
      shop: 'Bazaar',
      reward: 'Reward',
      promotion: 'Level up',
      ascent: 'Floor clear',
      story: 'Event',
      event: 'Event',
      fountain: 'Fountain',
    };
    return label[run.screen] || (n === 6 ? 'Boss' : 'Room ' + n);
  }
  const start = (paused) => ({ scene: 0, elapsed: 0, last: performance.now(), paused });
  const plate = (scene) =>
    '<div class="vista ' +
    scene +
    '" aria-hidden="true"><canvas width="960" height="540"></canvas></div>';
  const heading = (text) => '<div class="royal-caption">' + royalLine() + text + royalLine() + '</div>';
  const pointer =
    '<svg class="pointer" viewBox="0 0 52 30" aria-hidden="true"><path d="M1 15 18 13 25 4 32 11 46 15 32 19 25 26 18 17Z" fill="#422813" stroke="#fcde9e" stroke-width="1.5"/><path d="M20 15 25 9 30 15 25 21Z M32 15 39 13 47 15 39 17Z" fill="#ffe8aa"/><path d="M6 10 17 11 23 1 M6 20 17 19 23 29" stroke="#f5ce7e" fill="none"/></svg>';
  function main(files, button) {
    const games = files.some((file) => file.data);
    const option = (id, label, icon, selected) =>
      button(
        id,
        pointer + uiIcon(icon) + '<span>' + label + '</span>',
        'main-choice',
        selected ? 'data-default' : '',
      );
    return (
      '<section class="start-menu"><div class="masthead">' +
      '<h1 aria-label="Spire of the Fallen Star"><span>Spire</span> ' +
      '<span class="royal-caption">' +
      royalLine() +
      'of the' +
      royalLine() +
      '</span> ' +
      '<span>Fallen Star</span></h1></div><div class="title-options">' +
      option('newgame', 'New Game', 'Duel', !games) +
      option('loadgame', 'Load Game', 'book', games) +
      option('prologue', 'Prologue', 'moon', false) +
      '</div></section>'
    );
  }

  function fileMenu(files, mode, button) {
    const load = mode === 'load';
    const preferred = load
      ? files.filter((f) => f.data).sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0))[0]
      : files.find((f) => f.empty);
    const buttons = files.map((file) => {
      const { id, run, data, savedAt, empty, damaged } = file;
      const loading = load && !empty;
      const zone = DB.zones[run?.zone ?? data?.zone] || DB.zones[0];
      const where = !run ? 'Lantern Inn' : zone.name + ' · Floor ' + (+run.floor || 1);
      const info = run ? checkpoint(run) : (+data?.runs || 0) + (+data?.runs === 1 ? ' run' : ' runs');
      const stamp =
        savedAt && Number.isFinite(savedAt)
          ? new Date(savedAt).toLocaleString(undefined, {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })
          : '';
      const desc = empty
        ? '<b>New game</b><small>Empty slot</small>'
        : damaged
          ? '<b>Unreadable save</b><small>' +
            (load ? 'Choose another slot' : 'Replace this save') +
            '</small>'
          : '<b>' + where + '</b><small>' + info + (stamp ? ' · ' + stamp : '') + '</small>';
      const group = run
        ? run.heroes.map((h) => h.id)
        : Array.isArray(file.squad)
          ? file.squad.filter((i) => DB.classes[i]).slice(0, 4)
          : [];
      const portraits = group.length
        ? '<span class="saved-faces">' + group.map((i) => '<i>' + face(i) + '</i>').join('') + '</span>'
        : '';
      return button(
        (loading ? 'loadslot-' : 'newslot-') + id,
        '<span class="folio"><small>Slot</small>0' +
          id +
          '</span><span class="file-state">' +
          desc +
          '</span>' +
          portraits +
          uiIcon('arrow'),
        'file-button',
        id === (preferred?.id || 1) ? 'data-default' : '',
      );
    });
    return (
      '<section class="start-menu save-menu">' +
      heading('Save slots') +
      '<h1>' +
      (load ? 'Load Game' : 'New Game') +
      '</h1><div class="files">' +
      buttons.join('') +
      '</div>' +
      '<p>' +
      (load
        ? 'Progress saves automatically in this browser.'
        : 'Choose an empty slot or replace a saved game.') +
      '</p>' +
      button('title', uiIcon('arrow') + 'Back', 'file-back') +
      '</section>'
    );
  }
  function home(front, files, mode, button) {
    return (
      plate('beacon') +
      '<div class="title-shade"></div>' +
      (front === 'title' ? main(files, button) : fileMenu(files, mode, button))
    );
  }
  function story(intro, button, fresh) {
    const [scene, title, copy] = shots[intro.scene];
    const last = intro.scene === shots.length - 1;
    return (
      plate(scene) +
      '<div class="film-shade"></div><section class="story-frame">' +
      '<div class="narration" aria-live="polite">' +
      heading('Prologue · ' + ['I', 'II', 'III'][intro.scene]) +
      '<h1>' +
      title +
      '</h1><p>' +
      copy +
      '</p></div>' +
      '<nav aria-label="Prologue controls">' +
      button('skipintro', 'Skip', 'film-btn') +
      '<div class="chapters">' +
      shots
        .map(
          (_, n) =>
            '<i class="' + (n === intro.scene ? 'current' : n < intro.scene ? 'past' : '') + '"></i>',
        )
        .join('') +
      '</div>' +
      (intro.scene
        ? button('previntro', uiIcon('arrow'), 'film-btn film-prev', 'aria-label="Previous scene"')
        : '') +
      button('pauseintro', '', 'film-btn') +
      button(
        'nextintro',
        (last ? (fresh ? 'Choose party' : 'Title screen') : 'Next') + uiIcon('arrow'),
        'film-btn film-next',
      ) +
      '</nav></section>'
    );
  }
  function playControl(intro) {
    const b = document.querySelector('[data-act="pauseintro"]');
    b.setAttribute('aria-label', intro.paused ? 'Play' : 'Pause');
    b.innerHTML =
      '<svg viewBox="0 0 20 20" class="icon" aria-hidden="true"><path fill="currentColor" d="' +
      (intro.paused ? 'M4 2L18 10L4 18Z' : 'M4 3H8V17H4ZM12 3H16V17H12Z') +
      '"/></svg>';
  }
  function frame(front, intro, now, motion) {
    const canvas = document.querySelector('.vista canvas');
    if (!canvas) return;
    if (intro) {
      const step = Math.min(150, Math.max(0, now - intro.last));
      intro.last = now;
      if (!intro.paused && !document.hidden) intro.elapsed += step;
      if (intro.elapsed >= duration) return true;
      document
        .querySelector('.chapters .current')
        .style.setProperty('--read', (100 * intro.elapsed) / duration + '%');
    }
    const state = motion ? 'moving' : 'still';
    if ((!motion || intro?.paused) && canvas.dataset.drawn === state) return;
    canvas.dataset.drawn = state;
    paint(canvas, intro?.scene || 0, motion ? (intro ? intro.elapsed : now) / 1000 : 4, !!intro);
  }

  const { sin, cos, PI, round, floor } = Math;
  const cycle = (n) => n - floor(n);
  function paint(canvas, scene, t, playing) {
    const c = canvas.getContext('2d');
    if (!c) return;
    c.clearRect(0, 0, 960, 540);
    const dot = (x, y, w, h, color, a) => {
      c.fillStyle = color;
      c.globalAlpha = Math.min(1, Math.max(0, a));
      c.fillRect(round(x), round(y), w, h);
    };
    function glow(x, y, r, color, a) {
      const light = c.createRadialGradient(x, y, 0, x, y, r);
      light.addColorStop(0, color);
      light.addColorStop(0.3, color + '88');
      light.addColorStop(1, color + '00');
      dot(x - r, y - r, r * 2, r * 2, light, a);
    }
    c.save();
    if (!scene) {
      // Twin glints align with the beacon and the setting sun. The spire's
      // flare reaches out to the sky on the first beat of the story.
      const wave = 0.5 + 0.5 * sin(2 * t);
      const burst = playing ? Math.exp(-((t - 1.6) ** 2) * 2) : 0;
      c.globalCompositeOperation = 'lighter';
      glow(716, 38, 51 + wave * 22 + burst * 160, '#ffbd61', 0.3 + wave * 0.34 + burst);
      glow(829, 211, 80 + 18 * wave, '#ffab4c', 0.22 + wave * 0.11);
      for (let i = 0; i < 90; i++) {
        const len = 20 + wave * 18 + 100 * burst;
        for (const j of [-1, 1]) {
          dot(716 + i * j, 38, 1, 1, '#ffcb71', (1 - i / len) * 0.78);
          dot(716, 38 + i * j, 1, 1, '#ffe7a5', (1 - i / len) * 0.7);
        }
      }
      for (const [x, y] of [
        [551, 24],
        [529, 49],
        [612, 11],
        [472, 49],
        [824, 8],
        [576, 20],
      ]) {
        const a = (0.5 + 0.5 * sin(t * 2 + x)) ** 4;
        glow(x, y, 11, '#67adff', a);
        dot(x - 3, y, 7, 1, '#dcfaff', a);
        dot(x, y - 3, 1, 7, '#dcfaff', a);
      }
      // Streaks accelerate as they fall, disappearing into valley mist.
      for (const [x, y, w, h] of [
        [482, 304, 15, 51],
        [541, 404, 24, 53],
        [692, 338, 13, 36],
        [623, 303, 15, 19],
      ])
        for (let i = 0; i < 40; i++) {
          const s = cycle(t * (0.45 + (i % 5) * 0.06) + i * 0.372);
          dot(
            x + ((i * 13) % w) + s * s * 4,
            y + h * s * s,
            1,
            1 + floor(6 * s),
            '#dbedff',
            0.42 * sin(s * PI),
          );
        }
      for (let i = 0; i < 48; i++) {
        const x = 615 + sin(i * 4.83) * 115,
          y = 278 + sin(i * 6.8) * 29;
        dot(x, y, 1, 2, '#ffce6c', 0.75 * (0.5 + 0.5 * sin(t * 1.6 + i * 2.13)) ** 2);
      }
      c.globalCompositeOperation = 'source-over';
      // Small birds flap, then glide together as they cross the sunset.
      for (let i = 0; i < 7; i++) {
        const x = 990 - cycle((t + (playing ? 2 : 0)) / 25) * 600 + i * 7;
        const y = 166 + sin(i * 7.8) * 12 + i * 3 + 6 * sin(x / 45 + i * 0.16);
        const dy = round(sin(12 * t + i) * 1.8 * Math.max(0, sin(t * 2 + i * 0.29))) - 1;
        for (const s of [-1, 1]) {
          dot(x + s, y, 2, 1, '#301d29', 0.9);
          dot(x + 3 * s, y + dy, 2, 1, '#301d29', 0.85);
        }
      }
    } else if (scene === 1) {
      const rise = Math.min(1, t / 3.9),
        drift = 1 - (1 - rise) ** 3;
      const y = 246 + 67 * drift + 6 * sin(t * 1.75);
      glow(480, 100, 142, '#fe4b32', 0.23 + 0.09 * sin(t * 2));
      glow(480, y - 94, 170, '#8228e5', 0.7 * drift);
      for (let i = 0; i < 70; i++) {
        const age = cycle(i * 0.357 + t * 0.19);
        const a = age * (2 - age),
          angle = i * 2.4 + t;
        const x = 480 + cos(angle) * (24 + age * 142);
        dot(x, 99 + 160 * a + sin(angle) * 27 * age, 2, 2, '#fec3ff', sin(PI * age));
      }
      c.globalAlpha = Math.min(1, t * 0.72);
      const phase = (t - 4.5) / 1.7;
      drawMonster(
        c,
        'seraph',
        480,
        y,
        110 + 128 * drift,
        t,
        phase > 0 && phase < 1 ? 'attack' : 'idle',
        Math.max(0, Math.min(phase, 1)),
      );
      if (phase > 0.4 && phase < 1)
        glow(480, y - 105, 180, '#cf9cff', 0.38 * sin(((phase - 0.4) * PI) / 0.6));
    } else {
      c.globalCompositeOperation = 'lighter';
      const heat = 0.43 + 0.11 * sin(t * 4) + 0.04 * sin(t * 13.6);
      glow(84, 279, 110, '#ff7914', heat);
      glow(903, 403, 108, '#ffba3d', heat);
      for (const [x, y] of [
        [83, 274],
        [891, 412],
        [175, 268],
        [428, 121],
        [70, 116],
      ]) {
        for (let i = 0; i < 22; i++) {
          const age = cycle(t * (0.34 + (i % 4) * 0.06) + i * 0.719);
          const dx = sin(age * 6 + i) * 7 + cos(i * 3) * 10;
          dot(x + dx, y - age * 75, 1, 2, '#ff9d48', sin(PI * age) * 0.86);
        }
      }
      // Steam drifts from the tankard as the innkeeper offers the ledger.
      for (let i = 0; i < 60; i++) {
        const age = cycle(t * 0.29 + i / 60);
        const x = 407 + cos(i * 2) * 13 + sin(age * 9 + t * 2) * 10 + age * 22;
        glow(x, 369 - age * 97, 8 + age * 13, '#ffcbb0', 0.077 * sin(PI * age));
      }
    }
    for (let i = 0; i < 55; i++) {
      const v = 0.014 + (i % 6) * 0.005;
      const x = cycle(i * 0.171 - t * v * 0.55) * 960,
        y = 540 - cycle(i * 0.629 + t * v) * 385 + 7 * sin(t * 1.7 + i);
      const a = (0.5 + 0.5 * sin(t * 1.8 + i * 0.73)) ** 2;
      const color = scene === 1 ? '#efa3ff' : '#ffd578';
      if (i % 3 === 0) glow(x, y, 6, color, 0.5 * a);
      dot(x, y, (i % 2) + 1, i % 3 ? 1 : 2, color, a);
    }
    c.restore();
  }
  return { begin: start, home, story, playControl, frame, count: shots.length };
})();
