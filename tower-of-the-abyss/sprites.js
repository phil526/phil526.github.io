/* Painted HD-2D sprite sheets (sprites/*.webp, 12 frames each, laid out by
   sprites/atlas.js). Where a sheet exists it replaces the code-drawn fighter;
   everything else falls back to heroes.js, monsters.js and wilds.js.
   Frames: 0-3 idle, 4 wind-up, 5 strike, 6 follow-through, 7 guard,
   8 charge, 9 release, 10 hurt, 11 down. */
(() => {
  'use strict';
  const atlas = window.SPRITE_ATLAS || { heroes: {}, monsters: {} };
  const baseHero = window.drawHero,
    baseMonster = window.drawMonster;
  const images = new Map();
  // Creatures that hover keep bobbing; the rest breathe from the feet up.
  const floaters = new Set([
    'bat', 'wisp', 'eye', 'owl', 'shade', 'seraph', 'jelly', 'spark', 'lantern', 'hawk', 'maw', 'wraith',
    'mizuchi', 'kuzunoha',
  ]);
  // On-screen height of the body, as a share of the size the battle asks for.
  const stature = {
    slime: 0.5, wisp: 0.52, spark: 0.5, bat: 0.56, mimic: 0.6, jelly: 0.62, lantern: 0.6, eye: 0.66,
    cap: 0.6, hornet: 0.62, owl: 0.64, fox: 0.62, crab: 0.6, hawk: 0.66, maw: 0.72,
    drake: 1.08, regent: 1.12, titan: 1.12, seraph: 1.1, mizuchi: 1.08, raikou: 1.14, kuzunoha: 1.06,
    sovereign: 1.24,
  };
  // New foes borrow an old rig, re-dyed, until their painted sheet is in.
  const stand = {
    crab: ['mimic', 'hue-rotate(150deg)'], monk: ['shade', 'hue-rotate(120deg)'], jelly: ['wisp', 'hue-rotate(160deg)'],
    mizuchi: ['drake', 'hue-rotate(140deg)'], hawk: ['owl', 'hue-rotate(200deg) saturate(1.3)'],
    brute: ['guard', 'hue-rotate(-150deg)'], spark: ['wisp', 'hue-rotate(40deg) saturate(1.4)'],
    raikou: ['titan', 'hue-rotate(160deg) saturate(1.3)'], lantern: ['wisp', 'hue-rotate(-20deg)'],
    samurai: ['knight', 'sepia(0.5) hue-rotate(-30deg)'], fox: ['wolf', 'hue-rotate(-30deg) saturate(0.6)'],
    kuzunoha: ['seraph', 'hue-rotate(160deg)'], voidknight: ['knight', 'hue-rotate(220deg) brightness(0.7)'],
    maw: ['eye', 'hue-rotate(40deg) brightness(0.8)'], wraith: ['shade', 'hue-rotate(160deg) brightness(1.2)'],
    sovereign: ['seraph', 'hue-rotate(40deg) brightness(0.65) saturate(1.4)'],
  };
  function sheet(kind, id) {
    const info = atlas[kind][id];
    if (!info) return null;
    let img = images.get(info.src);
    if (!img) {
      img = new Image();
      img.decoding = 'async';
      img.src = info.src;
      images.set(info.src, img);
    }
    return img.complete && img.naturalWidth ? { img, info } : null;
  }
  const clamp = (v) => Math.max(0, Math.min(1, v));
  // Which painted frame to show, plus a small lean so poses read at a glance.
  function choose(pose, phase, t, speed) {
    const p = clamp(phase);
    switch (pose) {
      case 'attack':
        if (p < 0.3) return { f: 4, lean: -0.04 * (p / 0.3), ghost: null };
        if (p < 0.56) return { f: 5, lean: 0.05, ghost: 4, fade: 1 - (p - 0.3) / 0.26 };
        return { f: 6, lean: 0.05 * (1 - (p - 0.56) / 0.44) };
      case 'cast':
        if (p < 0.46) return { f: 8, lean: -0.02, charge: p / 0.46 };
        return { f: 9, lean: 0.03, release: 1 - (p - 0.46) / 0.54 };
      case 'defend':
        return { f: 7, lean: -0.015 };
      case 'hurt':
        return { f: 10, lean: -0.05 * Math.sin(Math.PI * p) };
      case 'fallen':
        return { f: 11, lean: 0 };
      default:
        return { f: Math.floor(t * speed) % 4, lean: 0, idle: true };
    }
  }
  function paint(ctx, img, info, f, x, y, scale, mirror, alpha = 1) {
    const sw = info.w,
      sh = info.h;
    // Evens out the painted sheets (Philip 28 Dec): k brings a hero drawn
    // larger than the rest into line, fs[f] holds each pose frame to the
    // idle frame's size (measured by matching the head), about the feet.
    scale *= (info.k || 1) * (info.fs?.[f] || 1);
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.translate(x, y);
    // While the camera whips, echo the frame outward from the focus (a zoom
    // streak; HD2D sets canvas.streak in canvas pixels).
    const st = ctx.canvas.streak;
    if (st && Math.abs(st.x) + Math.abs(st.y) > 1.5) {
      const base = ctx.globalAlpha;
      for (let i = 6; i >= 1; i--) {
        ctx.save();
        ctx.globalAlpha = base * 0.22 * (1 - i / 7);
        ctx.translate((st.x * i) / 6, (st.y * i) / 6);
        ctx.scale(mirror ? -scale : scale, scale);
        ctx.drawImage(img, f * sw, 0, sw, sh, -info.ax, -info.ay, sw, sh);
        ctx.restore();
      }
      ctx.globalAlpha = base;
    }
    ctx.scale(mirror ? -scale : scale, scale);
    ctx.drawImage(img, f * sw, 0, sw, sh, -info.ax, -info.ay, sw, sh);
    ctx.restore();
  }
  function render(ctx, kind, id, x, y, size, t, pose, phase, mirror) {
    const got = sheet(kind, id);
    if (!got) return false;
    const { img, info } = got;
    const hover = floaters.has(id);
    const tall = kind === 'heroes' ? 1.22 : stature[id] || 0.78;
    const scale = (size * tall) / info.body;
    const seed = (String(id).charCodeAt(0) % 7) * 0.37;
    const speed = info.fps || (kind === 'heroes' ? 6 : hover ? 7 : 5.5);
    const pick = choose(pose, phase, t + seed, speed);
    const breath = Math.sin((t + seed) * Math.PI * 1.6);
    let sx = 1,
      sy = 1,
      dy = 0;
    if (pick.idle) {
      sy = 1 + 0.014 * breath;
      sx = 1 - 0.007 * breath;
      if (hover) dy = -size * (0.05 + 0.025 * Math.sin((t + seed) * Math.PI * 1.1));
    } else if (hover && pose !== 'fallen') dy = -size * 0.05;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.translate(x, y + dy);
    // Every fighter faces left on its own canvas (the battle flips monsters),
    // so a positive lean tips the head left, toward the enemy.
    ctx.transform(1, 0, pick.lean, 1, 0, 0);
    ctx.scale(sx, sy);
    if (pick.charge != null || pick.release != null) {
      const k = pick.charge != null ? 0.35 + 0.65 * pick.charge : pick.release;
      const r = size * (0.45 + 0.2 * k);
      const glow = ctx.createRadialGradient(0, -size * 0.45, 0, 0, -size * 0.45, r);
      const tone = info.tone || '#ffd27a';
      glow.addColorStop(0, tone + 'aa');
      glow.addColorStop(0.45, tone + '33');
      glow.addColorStop(1, tone + '00');
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.55 * k;
      ctx.fillStyle = glow;
      ctx.fillRect(-r, -size * 0.45 - r, 2 * r, 2 * r);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }
    if (pick.ghost != null && pick.fade > 0) {
      // After-image of the wind-up, tinted by the fighter's own colours.
      const back = size * 0.16;
      paint(ctx, img, info, pick.ghost, back, 0, scale, mirror, 0.32 * pick.fade);
      paint(ctx, img, info, pick.f, back * 0.45, 0, scale, mirror, 0.22 * pick.fade);
    }
    paint(ctx, img, info, pick.f, 0, 0, scale, mirror);
    ctx.restore();
    return true;
  }
  window.drawHero = function (ctx, id, x, y, size, t = 0, pose = 'idle', phase = 0) {
    if (render(ctx, 'heroes', String(Number(id)), x, y, size, t, pose, phase, false)) return;
    baseHero(ctx, id, x, y, size, t, pose, phase);
  };
  window.drawMonster = function (ctx, id, x, y, size, t = 0, pose = 'idle', phase = 0) {
    // Painted monsters face right; the battle mirrors every monster, so mirror
    // here as well to keep them facing the party.
    const info = atlas.monsters[id];
    if (render(ctx, 'monsters', id, x, y, size, t, pose, phase, info?.face === 'right')) return;
    const borrow = stand[id];
    if (!borrow) return baseMonster(ctx, id, x, y, size, t, pose, phase);
    ctx.save();
    ctx.filter = borrow[1];
    baseMonster(ctx, borrow[0], x, y, size, t, pose, phase);
    ctx.restore();
  };
  // Warm the cache for the fighters on screen so the first swing is never blank.
  window.Sprites = {
    preload(kind, ids) {
      ids.forEach((id) => sheet(kind, String(id)));
    },
    has: (kind, id) => !!atlas[kind]?.[id],
  };
})();
