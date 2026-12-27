/* The anime intro films (film/*.mp4, made in Higgsfield from ChatGPT key frames,
   with the innkeeper's narration and the score from ChatGPT). Films play in a
   full-screen layer above the game with subtitles and a Skip button. The climb
   film draws the player's own party over its empty march and Ember Keep plates.
   If a film cannot play, the game carries on as if it had been skipped. */
const Cinema = (() => {
  'use strict';
  // One narrator, the Innkeeper, for every line (recut 27 Dec, ChatGPT voice + mix).
  const lines = {
    intro: [
      [0.8, 6.7, 'Innkeeper', 'Before the realms had names, a star fell… and never landed.'],
      [8.0, 13.5, 'Innkeeper', 'It caught on the tip of a tower that reaches past the sky.'],
      [14.4, 19.5, 'Innkeeper', 'Whoever touches it, they say, will hold the power of the gods.'],
      [20.3, 25.6, 'Innkeeper', 'So every floor became a kingdom. And every kingdom found a keeper.'],
      [26.4, 30.3, 'Innkeeper', 'Many have climbed. Few come back.'],
      [32.4, 37.3, 'Innkeeper', 'Every climb starts in the same place. My inn.'],
      [50.2, 53.8, 'Innkeeper', 'Choose four. The tower remembers.'],
    ],
    climb: [[0.4, 4.9, 'Innkeeper', 'Four names. Let’s see how far yours goes.']],
    ending: [
      [0.8, 4.8, 'Innkeeper', 'The star’s light was never meant for one climber alone.'],
      [8.0, 12.4, 'Innkeeper', 'They carried it down, into the morning.'],
      [14.6, 18.6, 'Innkeeper', 'And every name in my ledger came home today.'],
    ],
  };
  // Where the party walks in the climb film (seconds, then frame fractions).
  // Heroes face left on their sheets, so they enter from the right.
  const walks = [
    { from: 0.15, to: 5.95, enter: 0.5, x0: 1.15, x1: 0.36, floor: 0.74, size: 0.24 },
    { from: 9.1, to: 14.95, enter: 0.3, x0: 1.12, x1: 0.37, floor: 0.62, size: 0.2 },
  ];
  // Slot 0-1 stand at the front (left), 2-3 behind (right, a little higher).
  const spots = [
    [0, 0.0],
    [0.075, 0.075],
    [0.175, -0.05],
    [0.255, 0.025],
  ];
  let layer = null;
  let playing = null;

  function build() {
    layer = document.createElement('section');
    layer.className = 'cinema';
    layer.setAttribute('role', 'dialog');
    layer.setAttribute('aria-label', 'Intro film');
    layer.innerHTML =
      '<div class="cine-frame"><video playsinline webkit-playsinline preload="auto" disablepictureinpicture></video>' +
      '<canvas class="cine-party" width="1280" height="720" aria-hidden="true"></canvas>' +
      '<p class="cine-sub" aria-live="polite"></p></div>' +
      '<button type="button" class="cine-skip" data-film="skip">Skip <span aria-hidden="true">›</span></button>' +
      '<p class="cine-hint" aria-hidden="true"></p>';
    document.body.append(layer);
    layer.querySelector('.cine-skip').addEventListener('click', (e) => {
      e.stopPropagation();
      skip();
    });
    // A tap on the picture itself also skips, after a short grace period.
    layer.querySelector('.cine-frame').addEventListener('click', () => {
      if (playing && performance.now() - playing.began > 1500) skip();
    });
  }

  function subtitle(name, t) {
    const sub = layer.querySelector('.cine-sub');
    const cue = lines[name].find(([a, b]) => t >= a && t <= b);
    const key = cue ? cue[3] : '';
    if (sub.dataset.key === key) return;
    sub.dataset.key = key;
    sub.innerHTML = cue ? '<b>' + cue[2] + '</b>' + cue[3] : '';
    sub.classList.toggle('on', !!cue);
  }

  function party(t) {
    const canvas = layer.querySelector('.cine-party');
    const c = canvas.getContext('2d');
    c.clearRect(0, 0, 1280, 720);
    if (playing.name !== 'climb' || !playing.party.length) return;
    const walk = walks.find((w) => t >= w.from && t <= w.to);
    if (!walk) return;
    const local = t - walk.from;
    const span = walk.to - walk.from;
    const k = Math.min(1, local / (span * 0.72));
    const ease = 1 - (1 - k) ** 2;
    const fade = Math.min(1, local / walk.enter, (walk.to - t) / 0.6);
    const size = 720 * walk.size;
    const moving = k < 1;
    const order = playing.party
      .map((id, slot) => ({ id, slot }))
      .sort((a, b) => spots[a.slot][1] - spots[b.slot][1]);
    c.save();
    c.globalAlpha = Math.max(0, fade);
    for (const { id, slot } of order) {
      const [dx, dy] = spots[slot];
      const x = 1280 * (walk.x0 + (walk.x1 - walk.x0) * ease + dx);
      const bob = moving ? Math.abs(Math.sin((t * 5.2 + slot) * Math.PI)) * size * 0.035 : 0;
      const y = 720 * (walk.floor + dy) - bob;
      const s = size * (1 + dy * 1.4);
      // A soft contact shadow so the painted sprites sit on the stone.
      c.save();
      c.globalAlpha *= 0.42;
      c.fillStyle = '#05030a';
      c.beginPath();
      c.ellipse(x, 720 * (walk.floor + dy), s * 0.32, s * 0.07, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
      window.drawHero(c, id, x, y, s, t + slot * 0.4, 'idle', 0);
    }
    c.restore();
  }

  function tick() {
    if (!playing) return;
    const video = layer.querySelector('video');
    const t = video.currentTime || 0;
    subtitle(playing.name, t);
    party(t);
    playing.raf = requestAnimationFrame(tick);
  }

  function next() {
    if (!playing) return;
    const video = layer.querySelector('video');
    cancelAnimationFrame(playing.raf);
    const name = playing.queue.shift();
    if (!name) return finish();
    playing.name = name;
    playing.began = performance.now();
    layer.dataset.film = name;
    layer.querySelector('.cine-sub').dataset.key = '-';
    subtitle(name, 0);
    party(0);
    video.src = 'film/' + name + '.mp4?v=abyss15';
    video.muted = playing.muted;
    const go = video.play();
    if (go && go.catch)
      go.catch(() => {
        // No sound allowed without a fresh tap: play silently with subtitles.
        if (!playing) return;
        video.muted = true;
        video.play().catch(() => next());
      });
    playing.raf = requestAnimationFrame(tick);
  }

  function finish() {
    if (!playing) return;
    const done = playing.done,
      played = playing.played;
    cancelAnimationFrame(playing.raf);
    const video = layer.querySelector('video');
    video.pause();
    video.removeAttribute('src');
    video.load();
    playing = null;
    layer.classList.remove('show');
    layer.hidden = true;
    done && done(played);
  }

  // Skip the film on screen; the next queued film (if any) starts at once.
  function skip() {
    if (!playing) return;
    if (performance.now() - playing.began < 400) return;
    next();
  }

  function play(queue, { muted = false, party: heroes = [], done, pad = false } = {}) {
    if (!layer) build();
    if (playing) finish();
    const video = layer.querySelector('video');
    video.onended = () => next();
    video.onerror = () => next();
    video.onplaying = () => playing && (playing.played = true);
    playing = { queue: [...queue], muted, party: heroes.slice(0, 4), done, began: 0, raf: 0, played: false };
    if (heroes.length) window.Sprites?.preload('heroes', heroes);
    layer.querySelector('.cine-hint').textContent = pad ? 'Press A or B to skip' : '';
    layer.hidden = false;
    layer.classList.add('show');
    layer.querySelector('.cine-skip').focus({ preventScroll: true });
    next();
  }

  return {
    play,
    skip,
    get active() {
      return !!playing;
    },
    mute(value) {
      if (playing) playing.muted = layer.querySelector('video').muted = !!value;
    },
  };
})();
