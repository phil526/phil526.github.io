/* Boss entrances: letterbox, name card, a few lines of dialogue and an aura
   power-up, plus a shorter flare-up when a boss enrages at half HP. Pure
   timing and drawing; game.js owns the battle and calls frame() each paint. */
const BossFight = (() => {
  const cast = {
    drake: {
      title: 'Warden of the Ember Keep',
      tone: '#ff7a2f',
      lines: [
        'Little sparks... you climbed all this way just to become ash?',
        'The Keep has burned for a thousand years. Tonight it burns brighter.',
      ],
      rage: 'ENOUGH! Feel the heart of the mountain!',
    },
    regent: {
      title: 'Sovereign of Briar Hollow',
      tone: '#8dff5a',
      lines: ['Every root in this hollow answers to me.', 'Kneel, and the thorns will make you beautiful.'],
      rage: 'You cut me... so the whole garden bleeds you!',
    },
    titan: {
      title: 'Keeper of Rimevault',
      tone: '#7fe6ff',
      lines: ['WARMTH... IS... TRESPASS.', 'THE VAULT WILL KEEP YOU. FOREVER. STILL.'],
      rage: 'CRACK... AND... SHATTER!',
    },
    seraph: {
      title: 'Herald of the Eclipse',
      tone: '#c06bff',
      lines: ['I fell so the stars would go dark. You are only a flicker.', 'Look upon the eclipse, and be forgotten.'],
      rage: 'Then let the whole sky fall!',
    },
    mizuchi: {
      title: 'Tide Serpent of the Drowned Shrine',
      tone: '#3fe6c4',
      lines: ['The shrine drowned so that I might sleep. You woke me.', 'Then the tide takes you down with it.'],
      rage: 'The flood rises! Drown, all of you!',
    },
    raikou: {
      title: 'Storm Oni of the Thunder Crags',
      tone: '#ffe34d',
      lines: ['HA! Finally, someone worth the thunder!', 'Dance, little ones! The drums are calling!'],
      rage: 'Now you have made me ANGRY! THUNDER GOD!',
    },
    kuzunoha: {
      title: 'Nine-Tailed Fox of Ghost Sakura',
      tone: '#6fb8ff',
      lines: [
        'Lost among the blossoms? How sweet. Nobody ever finds the way out.',
        'Nine tails, nine fires. Which one will be your last?',
      ],
      rage: 'You tore my kimono. Now I stop playing.',
    },
    sovereign: {
      title: 'Ruler of the Abyss',
      tone: '#a64dff',
      lines: [
        'So. The tower has delivered you to me at last.',
        'Every floor, every foe, every scar you carry... was mine.',
        'Now kneel, and be swallowed by the Abyss!',
      ],
      rage: 'You think you have wounded me? I AM the Abyss!',
    },
  };
  // What the lead hero says back.
  const replies = [
    'Talk is over. Let us go!',
    'Stay behind me, everyone!',
    'Light, guide our blades.',
    'Big words. Let us see the big moves.',
    'Your power is borrowed. Ours is earned.',
    'Good. I brought something special for you.',
    'My blade has waited long enough.',
    'By oath and by light, you fall here.',
    'Fire or ice? Why not both.',
    'The spirits are restless. They want you gone.',
  ];
  const info = (id) => cast[id] || { title: 'Guardian of the floor', tone: '#ffcf6e', lines: ['You go no further.'], rage: 'Now I am angry!' };
  // A show is a list of beats on one clock. Each line waits for a press or
  // its own reading time, whichever comes first.
  function begin(boss, hero, final) {
    const who = info(boss.id);
    const beats = [{ kind: 'enter', len: final ? 1.9 : 1.5 }];
    const said = (final ? who.lines : who.lines.slice(0, 2)).slice();
    const past = typeof Story !== 'undefined' && Story.past(boss.id);
    if (past) said.splice(1, 0, past);
    for (const text of said)
      beats.push({ kind: 'line', speaker: boss.name, text, len: 1.1 + text.length * 0.045 });
    beats.push({ kind: 'line', speaker: hero.name, text: replies[hero.id] || replies[0], len: 1.9, hero: true });
    // Philip 27 Dec: the aura ran 2 s and then cut straight to the fight.
    // It now runs a little longer and holds a wide 'settle' shot on the
    // powered-up boss before control comes back.
    beats.push({ kind: 'aura', len: final ? 3 : 2.4 });
    beats.push({ kind: 'settle', len: final ? 1.6 : 1.3 });
    return { boss, who, final, beats, beat: 0, at: 0, last: null, done: false, rage: false };
  }
  function rage(boss) {
    const who = info(boss.id);
    return {
      boss,
      who,
      final: false,
      rage: true,
      form: !!boss.form,
      beats: boss.form
        ? [
            { kind: 'line', speaker: boss.name, text: who.rage, len: 1.6 },
            { kind: 'aura', len: 2.4 },
            { kind: 'form', len: 1.5 },
          ]
        : [
            { kind: 'line', speaker: boss.name, text: who.rage, len: 1.6 },
            { kind: 'aura', len: 1.5 },
          ],
      beat: 0,
      at: 0,
      last: null,
      done: false,
    };
  }
  // Called every paint with the page clock (ms). Returns what to show.
  function frame(show, t) {
    if (show.last == null) show.last = t;
    show.at += Math.min(0.1, (t - show.last) / 1000);
    show.last = t;
    let beat = show.beats[show.beat];
    while (beat && show.at >= beat.len) {
      show.at -= beat.len;
      beat = show.beats[++show.beat];
    }
    if (!beat) {
      show.done = true;
      return null;
    }
    const p = Math.min(1, show.at / beat.len);
    const aura = beat.kind === 'aura' ? p : show.beat > show.beats.findIndex((b) => b.kind === 'aura') && show.beats.some((b) => b.kind === 'aura') ? 1 : 0;
    return { beat, p, index: show.beat, aura };
  }
  // A press skips the typing, then the line; the aura can't be skipped
  // partway (it is short) but the entrance can.
  function advance(show) {
    const beat = show.beats[show.beat];
    if (!beat || beat.kind === 'aura') return;
    const typed = Math.min(1, show.at / (beat.len * 0.55));
    if (beat.kind === 'line' && typed < 1) show.at = beat.len * 0.55;
    else show.at = beat.len;
  }
  function skip(show) {
    const aura = show.beats.findIndex((b) => b.kind === 'aura');
    if (show.beat < aura) {
      show.beat = aura;
      show.at = 0;
    }
  }
  // Overlay markup; game.js puts it inside the battle view once.
  function overlay(show) {
    const who = show.who;
    return (
      '<div class="bossshow' +
      (show.rage ? ' rageshow' : '') +
      (show.final ? ' finalshow' : '') +
      '" style="--tone:' +
      who.tone +
      '" aria-live="polite"><i class="bar top"></i><i class="bar bottom"></i>' +
      (show.rage
        ? show.form
          ? '<div class="formcard"><small>' + show.boss.name + ' awakens</small><b>Second Form</b></div>'
          : ''
        : '<div class="bosscard"><small>' +
          who.title +
          '</small><b>' +
          show.boss.name +
          '</b><span class="cardline"></span></div>') +
      '<div class="bossline"><b></b><p></p><span class="press">' +
      (show.rage ? '' : 'Press to continue') +
      '</span></div></div>'
    );
  }
  // Keeps the overlay text in step with the clock.
  function paint(root, show, state) {
    if (!root) return;
    const { beat, p } = state;
    root.dataset.beat = beat.kind;
    // The bars and the vignette reach the screen edges, not just the battle
    // box: the painted stage runs past it on most screens (iPad, portrait,
    // wide TVs), which left bare strips beside and below the bars.
    // The battle box can be scaled (portrait, square screens), so measure in
    // its own units.
    const host = root.parentElement;
    const box = host?.getBoundingClientRect();
    if (box && host.offsetWidth) {
      const k = box.width / host.offsetWidth;
      const set = (name, px) => root.style.setProperty(name, (Math.max(0, px) / k).toFixed(0) + 'px');
      set('--bl', box.left);
      set('--br', innerWidth - box.right);
      set('--bt', box.top);
      set('--bb', innerHeight - box.bottom);
    }
    root.classList.toggle('carded', beat.kind === 'enter' || (show.beat <= 1 && !show.rage));
    const line = root.querySelector('.bossline');
    if (beat.kind === 'line') {
      const shown = Math.ceil(beat.text.length * Math.min(1, p / 0.55));
      line.classList.add('on');
      line.classList.toggle('hero', !!beat.hero);
      line.querySelector('b').textContent = beat.speaker;
      line.querySelector('p').textContent = beat.text.slice(0, shown);
    } else line.classList.remove('on');
  }
  // Flame aura, drawn small and scaled up so it reads as pixel art. level 0..1
  // is the strength; burst 0..1 adds the power-up shock rings.
  // A coloured rim of light hugging the sprite's silhouette.
  function rim(level, tone, t) {
    if (level <= 0.01) return '';
    const pulse = 0.75 + 0.25 * Math.sin(t * 6);
    const a = Math.round(255 * Math.min(1, level * pulse)).toString(16).padStart(2, '0');
    return ' drop-shadow(0 0 3rem ' + tone + a + ') drop-shadow(0 0 12rem ' + tone + a + ')';
  }
  function aura(ctx, t, level, burst, tone) {
    const w = ctx.canvas.width,
      h = ctx.canvas.height;
    ctx.clearRect(0, 0, w, h);
    if (level <= 0.01 && burst <= 0) return;
    const cx = w / 2,
      base = h * 0.86;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    // Ground glow
    const g = ctx.createRadialGradient(cx, base, 0, cx, base, w * 0.46);
    g.addColorStop(0, tone + 'aa');
    g.addColorStop(1, tone + '00');
    ctx.globalAlpha = 0.5 * level;
    ctx.fillStyle = g;
    ctx.fillRect(0, base - h * 0.2, w, h * 0.3);
    // Rising tongues of flame behind the body: soft teardrops that lick
    // upward and fade, drawn blurred so they read as heat, not bars.
    const tongues = 18;
    ctx.filter = 'blur(' + (w / 90).toFixed(1) + 'px)';
    for (let i = 0; i < tongues; i++) {
      const k = i / (tongues - 1);
      const side = (k - 0.5) * 2;
      const cycle = (t * (0.9 + (i % 4) * 0.17) + i * 0.381) % 1;
      const x = cx + side * Math.abs(side) * w * 0.24 + Math.sin(t * 2.3 + i * 1.7) * w * 0.012;
      const tall = h * (0.3 + 0.45 * (1 - side * side)) * level * (0.6 + 0.4 * Math.sin(cycle * Math.PI));
      const width = w * (0.018 + 0.022 * (1 - Math.abs(side))) * (1.1 - cycle * 0.5);
      const lift = cycle * h * 0.08;
      const grad = ctx.createLinearGradient(0, base - lift, 0, base - lift - tall);
      grad.addColorStop(0, '#fff1c8cc');
      grad.addColorStop(0.18, tone + 'dd');
      grad.addColorStop(0.7, tone + '44');
      grad.addColorStop(1, tone + '00');
      ctx.globalAlpha = 0.6 * (1 - cycle * 0.6);
      ctx.fillStyle = grad;
      const sway = Math.sin(t * 4 + i) * w * 0.02 * level;
      const y0 = base - lift;
      ctx.beginPath();
      ctx.moveTo(x - width, y0);
      ctx.bezierCurveTo(x - width * 1.2, y0 - tall * 0.45, x + sway, y0 - tall * 0.7, x + sway * 1.6, y0 - tall);
      ctx.bezierCurveTo(x + sway, y0 - tall * 0.6, x + width * 1.2, y0 - tall * 0.4, x + width, y0);
      ctx.fill();
    }
    ctx.filter = 'none';
    // Pixel embers floating up
    ctx.globalAlpha = 0.9 * level;
    for (let i = 0; i < 34; i++) {
      const life = (t * (0.45 + (i % 7) * 0.08) + i * 0.137) % 1;
      const x = cx + Math.sin(i * 12.9898) * w * 0.34 + Math.sin(t * 2 + i) * 3;
      const y = base - life * h * 0.85;
      ctx.fillStyle = i % 4 ? tone : '#fff3c4';
      const s = (i % 3 ? 1 : 2) * Math.max(1, Math.round(w / 160));
      ctx.globalAlpha = level * (1 - life) * 0.95;
      ctx.fillRect(Math.round(x), Math.round(y), s, s);
    }
    // Power-up shock rings
    if (burst > 0) {
      for (let r = 0; r < 3; r++) {
        const q = burst - r * 0.18;
        if (q <= 0 || q >= 1) continue;
        ctx.globalAlpha = (1 - q) * 0.9;
        ctx.strokeStyle = r ? tone : '#ffe7a8';
        ctx.lineWidth = w / 80;
        ctx.beginPath();
        ctx.ellipse(cx, base, q * w * 0.55, q * h * 0.14, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  return { begin, rage, frame, advance, skip, overlay, paint, aura, rim, info };
})();
