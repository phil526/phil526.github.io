/* Original procedural battle effects. Each frame is a function of the normalized
   action clock, so trails, impacts and debris stay in sync at any frame rate. */
(() => {
  'use strict';
  const PI = Math.PI,
    tau = PI * 2;
  const { sin, cos, abs, min, max, round } = Math;
  const clamp = (n) => min(1, max(0, n));
  const at = (t, start, stop) => clamp((t - start) / (stop - start));
  const ease = (t) => 1 - (1 - clamp(t)) ** 3;
  const rand = (i) => ((sin((i + 11) * 91.32) * 5113.78) % 1) * 0.5 + 0.5;
  const add = (p, x, y) => ({ x: p.x + x, y: p.y + y });
  const ray = (p, a, r) => add(p, cos(a) * r, sin(a) * r);
  const between = (a, b, t) => add(a, (b.x - a.x) * t, (b.y - a.y) * t);
  const fire = ['#d5184b', '#ff5223', '#ffbb29', '#fff994'];
  const sun = ['#d87826', '#ffb431', '#ffdf6e', '#ffe9a6'];
  const ice = ['#324ef2', '#219aff', '#63fbff', '#f3ffff'];
  const ether = ['#5322b5', '#a23cff', '#ef86ff', '#ffdfff'];
  const shadow = ['#23174c', '#6727c6', '#bd4fff', '#ffbeff'];
  const venom = ['#13986a', '#52de4c', '#c1ff50', '#f8ffca'];
  const leaf = ['#049787', '#22db81', '#8bffb0', '#f3fff0'];
  const ruby = ['#9b173f', '#ff314b', '#ff914a', '#fff5ad'];
  const mint = ['#078786', '#00d5bc', '#92ffe8', '#fdfff5'];
  const briar = ['#125437', '#45c461', '#edda47', '#fff9ab'];
  const rime = ['#26379c', '#33beff', '#a1ffff', '#ffffff'];
  const rift = ['#210b43', '#9d2ede', '#ff376b', '#ffe8ec'];
  const gold = ['#a8640f', '#f2a62a', '#ffd463', '#ffe9a6'];
  const zoneSpells = {
    'Briar Storm': briar,
    'Spore Cloud': venom,
    'Needle Rain': briar,
    Stampede: sun,
    Whiteout: rime,
    'Frozen Howl': ice,
    'Snow Blind': rime,
    'Cold Snap': ice,
    'Starfall Rift': rift,
    'Dusk Veil': shadow,
    'Rift Pulse': rift,
    'Void Cry': ether,
  };
  const hues = {
    ...zoneSpells,
    'Blood Edge': ruby,
    Sunder: gold,
    Cleave: sun,
    Earthsplitter: ['#522737', '#ae533e', '#e69c56', '#fff1af'],
    'Aegis Blow': ice,
    Judgment: sun,
    Starfall: ['#4b39b0', '#8487fa', '#ffdb78', '#fff9e4'],
    Sanctuary: sun,
    Backstab: mint,
    'Black Lotus': ['#251239', '#5b2084', '#ea47c3', '#ffd4fb'],
    Thunderclap: ice,
    Meteor: fire,
    Fire: fire,
    Ice: ice,
    Dark: ether,
    Light: sun,
    Slash: sun,
    Dagger: mint,
    Piercing: mint,
    Blunt: ice,
    Guard: ice,
    Buff: ice,
    Heal: leaf,
    Venom: venom,
    Nightfall: shadow,
    'War Cry': ruby,
    Inferno: fire,
    'Acid Rain': venom,
    'Gold Rush': sun,
    'Soul Rend': shadow,
    'Sonic Wave': ether,
    Flare: fire,
    Potion: leaf,
    Ether: ice,
    'Sun Feather': sun,
  };
  // Two layers: `body` paints solid shapes; `light` holds glows and is added on
  // top (screen blend), so spells light up the painted battlefield around them.
  // A third layer, `floor`, sits under the fighters for sigils and shock rings,
  // so heroes stand silhouetted in their own light.
  let c, body, light, floor;
  // The stage edges in the scratch layers' units, so a bloom can fade out
  // before the canvas ends (the camera pans past the stage edge).
  let edge = { l: -1e9, t: -1e9, r: 1e9, b: 1e9 };
  function on(target, fn) {
    const keep = c;
    c = target;
    fn();
    c = keep;
  }
  const lit = (fn) => on(c === floor ? floor : light, fn);
  const under = (fn) => on(floor, fn);
  // Pre-rendered effect strips (vfx/*.webp): frames recorded from the MIT
  // 00GameDevs VFX Library (three.js) on black, so they add onto the light
  // layer. Philip 27 Dec: their lightning strike mixed with ours, and their
  // fireball's starburst, shock ring and embers layered on our fireball hit.
  // ax/ay is the strike point inside a frame; reach is the frame's height in
  // pixels that `size` maps to.
  const VER = (document.currentScript?.src.match(/\?v=[^&]+/) || [''])[0];
  const strips = {
    thunder: { src: 'vfx/thunder.webp', w: 251, h: 307, cols: 8, n: 23, ax: 121, ay: 270, reach: 205, add: true },
    fireburst: { src: 'vfx/fireburst.webp', w: 245, h: 249, cols: 7, n: 14, ax: 79, ay: 150, reach: 120, add: true },
    // Second batch (Philip 27 Dec 23:17): ax/ay = the effect's ground point.
    meteor: { src: 'vfx/meteor.webp', w: 403, h: 209, cols: 7, n: 13, ax: 202, ay: 149, reach: 209 },
    lances: { src: 'vfx/lances.webp', w: 346, h: 194, cols: 8, n: 16, ax: 173, ay: 132, reach: 194 },
    darkbolt: { src: 'vfx/darkbolt.webp', w: 371, h: 219, cols: 6, n: 17, ax: 182, ay: 170, reach: 219 },
    hellfire: { src: 'vfx/hellfire.webp', w: 363, h: 243, cols: 7, n: 13, ax: 179, ay: 166, reach: 243 },
    slash: { src: 'vfx/slash.webp', w: 308, h: 297, cols: 7, n: 13, ax: 154, ay: 229, reach: 297 },
  };
  for (const k in strips) {
    const img = new Image();
    img.decoding = 'async';
    img.src = strips[k].src + VER;
    strips[k].img = img;
  }
  function strip(name, p, size, u, alpha = 1, flip = false) {
    const st = strips[name];
    if (!st || u <= 0 || u >= 1 || alpha <= 0 || !st.img.complete || !st.img.naturalWidth) return;
    const f = Math.min(st.n - 1, Math.floor(u * st.n));
    const s = size / st.reach;
    // On the full-resolution body layer, not the light layer: the light layer
    // is dimmed and feeds the 1/8-size bloom, which smeared the crisp art.
    on(body, () => {
      c.save();
      // Painted over (not added): over a bright stage, adding blew the art out
      // to a white blob. The strips are RGBA, so their glow edges still fade.
      c.globalCompositeOperation = st.add ? 'lighter' : 'source-over';
      c.globalAlpha = clamp(alpha);
      c.translate(p.x, p.y);
      if (flip) c.scale(-1, 1);
      c.drawImage(st.img, (f % st.cols) * st.w, Math.floor(f / st.cols) * st.h, st.w, st.h, -st.ax * s, -st.ay * s, st.w * s, st.h * s);
      c.restore();
    });
  }
  // Every lightning move: our forked bolts plus the library's strike, which
  // lands on the target's feet and throws arcs across the ground.
  // Which skills get which library layer, with the frame window (t from..to)
  // and size (x field). Drawn over our own effect at the target's feet.
  const layers = [
    [['Meteor', 'Starfall', 'Starfall Rift'], 'meteor', 0.3, 0.8, 2.3],
    [['Thunder Rune', 'Thunder God'], 'lances', 0.46, 1, 3.3, 0.9],
    [['Talisman', 'Black Lotus', 'Shikigami', 'Soul Rend', 'Void Cry', 'Nightfall', 'Rift Pulse', 'Dusk Veil'], 'darkbolt', 0.42, 0.92, 3],
    [['Inferno', 'Flare', 'Nine Flames', 'Inferno Blade'], 'hellfire', 0.42, 0.95, 3],
    [['Blood Edge', 'Earthsplitter', 'Kagerou Flash', 'Cleave', 'Backstab'], 'slash', 0.5, 0.8, 2.2],
  ];
  const layered = (name) => layers.some(([names]) => names.includes(name));
  function library(name, p, r, t, i, crit, physical) {
    const foot = add(p, 0, (p.h || r * 1.6) * 0.47);
    const tt = t - i * 0.025;
    let slashed = false;
    for (const [names, key, a, b, k, alpha = 1] of layers) {
      if (!names.includes(name)) continue;
      if (key === 'slash') slashed = true;
      strip(key, key === 'slash' ? add(p, 0, r * 0.35) : foot, r * k, at(tt, a, b), alpha, i % 2 === 1);
    }
    // Any critical weapon hit gets the crimson slash too.
    if (crit && physical && !slashed) strip('slash', add(p, 0, r * 0.35), r * 2, at(tt, 0.5, 0.8), 1, i % 2 === 1);
  }
  const lightningMoves = new Set(['Thunderclap', 'Thunder', 'Thunder Rune', 'Storm Blades', 'Thunder God']);
  function forks(p, r, col, t) {
    for (let j = -1; j <= 1; j++) {
      const v = at(t - abs(j) * 0.058, 0.34, 0.69);
      const bolt = [];
      for (let k = 0; k <= round(12 * ease(v * 2)); k++) {
        const dx = (1 - k / 12) * (j * 0.86 + (rand(k + round(t * 22)) - 0.5) * 0.75);
        bolt.push(add(p, r * dx, r * (k / 12 - 1) * 1.54));
      }
      path(bolt, col[1], sin(PI * v) * 0.73, 10);
      path(bolt, col[3], sin(PI * v), 3);
    }
  }
  function lightning(p, r, col, t, i = 0, own = true, strike = true) {
    const tt = t - i * 0.03;
    if (own) forks(p, r, col, tt);
    if (!strike) return;
    const foot = add(p, 0, (p.h || r * 1.6) * 0.47);
    const main = at(tt, 0.33, 1);
    // Full strength for the strike, then the afterglow thins out so the
    // struck enemy's shock flicker shows through.
    const fade = 1 - 0.75 * at(tt, 0.58, 0.8);
    strip('thunder', foot, r * 4, main, fade);
    strip('thunder', foot, r * 4, main, 0.8 * fade * fade);
    // A second, smaller strike just after the first, mirrored, for weight.
    strip('thunder', add(foot, r * 0.22, 0), r * 2.8, at(tt, 0.5, 1.08), 0.7 * fade, true);
    const flash = at(tt, 0.46, 0.5) * (1 - at(tt, 0.5, 0.62));
    halo(add(foot, 0, -r * 0.2), r * 1.1, col[2], flash * 0.6);
  }
  // Sword trail (Philip 28 Dec): a crescent that follows the blade round the
  // melee hero's swing, thick and bright at the blade, thinning to the tail.
  // o = pivot, R = blade reach, a0 -> a1 the sweep, u 0..1 the swing (fades
  // out until 1.6), w = blade width.
  function swordTrail(o, R, a0, a1, u, col, w) {
    if (u <= 0 || u >= 1.6) return;
    const head = ease(min(1, u));
    const tail = ease(clamp((u - 0.25) / 1.05));
    const fade = u > 1 ? 1 - (u - 1) / 0.6 : 1;
    const arc = (from, k0, width) => {
      const outer = [], inner = [];
      for (let k = 0; k <= 20; k++) {
        const f = k0 + ((1 - k0) * k) / 20;
        const a = a0 + (a1 - a0) * (tail + (head - tail) * f);
        const th = width * f ** 0.8;
        outer.push(ray(o, a, R + th * 0.15));
        inner.unshift(ray(o, a, R - th));
      }
      return outer.concat(inner);
    };
    if (head - tail < 0.01) return;
    lit(() => path(arc(0, 0, w * 2.2), col[2], 0.6 * fade));
    path(arc(0, 0, w), col[1], 0.7 * fade);
    path(arc(0, 0.25, w * 0.85), col[2], 0.85 * fade);
    path(arc(0, 0.55, w * 0.6), col[3] || '#fff', 0.95 * fade);
    path(arc(0, 0.82, w * 0.3), '#ffffff', fade);
  }
  function trails(fx, actor, target, col, t) {
    const dir = target.x < actor.x ? -1 : 1;
    const flip = (a) => (dir < 0 ? a : PI - a);
    const o = add(actor, dir * actor.h * 0.08, -actor.h * 0.1);
    const R = actor.h * (fx.type === 'Blunt' ? 0.7 : 0.62);
    const w = actor.h * (fx.type === 'Dagger' || fx.type === 'Piercing' ? 0.15 : 0.26);
    // Overhead down-cut into the target; specials add a rising return cut.
    swordTrail(o, R, flip(-PI / 2 + 0.55), flip(-PI - 0.85), (t - 0.37) / 0.12, col, w);
    if (fx.skill > 0 && fx.name !== 'Strike')
      swordTrail(add(o, 0, actor.h * 0.04), R * 1.05, flip(-PI + 0.95), flip(-PI / 2 - 0.35), (t - 0.5) / 0.11, col, w * 1.1);
  }
  function path(points, color, opacity = 1, stroke = 0) {
    if (opacity <= 0) return;
    c.globalAlpha = clamp(opacity);
    c.beginPath();
    for (const p of points) c.lineTo(p.x, p.y);
    if (stroke) {
      c.lineWidth = stroke;
      c.strokeStyle = color;
      c.stroke();
    } else {
      c.fillStyle = color;
      c.fill();
    }
  }
  function disk(p, rx, color, opacity = 1, ry = rx, line = 0, angle = 0, arc = PI) {
    if (rx < 0.1 || ry < 0.1 || opacity <= 0) return;
    c.globalAlpha = clamp(opacity);
    c.beginPath();
    c.ellipse(p.x, p.y, rx, ry, angle, -arc, arc);
    if (line) {
      c.lineWidth = line;
      c.strokeStyle = color;
      c.stroke();
    } else {
      c.fillStyle = color;
      c.fill();
    }
  }
  function box(p, w, h, color, opacity) {
    c.globalAlpha = clamp(opacity);
    c.fillStyle = color;
    c.fillRect(round(p.x - w / 2), round(p.y - h / 2), w, h);
  }
  function halo(p, r, color, alpha) {
    if (r <= 1 || alpha <= 0) return;
    lit(() => {
      const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
      g.addColorStop(0, color);
      g.addColorStop(0.38, color + '92');
      g.addColorStop(1, color + '00');
      box(p, r * 2, r * 2, g, alpha);
    });
  }
  function star(p, r, color, alpha, turn = 0, ratio = 1) {
    const tips = [];
    for (let i = 0; i < 8; i++)
      tips.push(ray(p, turn + (i * PI) / 4, r * (i % 2 ? 0.19 : i % 4 ? ratio : 1)));
    path(tips, color, alpha);
  }
  function streak(a, b, w, color, alpha) {
    const mid = between(a, b, 0.62);
    const perp = Math.atan2(b.y - a.y, b.x - a.x) + PI / 2;
    path([a, ray(mid, perp, w), b, ray(mid, perp, -w)], color, alpha);
  }
  function seal(p, r, col, alpha, turn, squash = 1) {
    if (r < 3 || alpha <= 0) return;
    const point = (a, m) => add(p, cos(a) * r * m, sin(a) * r * m * squash);
    disk(p, r, col[0], 0.18 * alpha, r * squash);
    disk(p, r, col[2], alpha, r * squash, 2.5);
    disk(p, 0.8 * r, col[3], alpha * 0.83, 0.8 * r * squash, 1.6);
    for (let i = 0; i < 6; i++) {
      const a = turn + (i * PI) / 3;
      path([point(a, 0.8), point(a + tau / 3, 0.8)], col[2], 0.64 * alpha, 1.7);
      const v = point(a, 1);
      disk(v, 4, col[1], alpha);
      star(v, 7, col[3], alpha, a);
      path([point(a + 0.42, 0.87), point(a + 0.52, 0.95), point(a + 0.62, 0.87)], col[3], alpha, 2);
    }
  }

  // The caster draws in loose particles before the projectile accelerates.
  function channel(p, col, t, magic) {
    const q = at(t, 0, 0.23),
      fade = 1 - at(t, 0.22, 0.4);
    if (!q || !fade) return;
    const radius = magic ? 47 : 28;
    halo(p, radius * 1.78, col[1], q * fade * 0.76);
    if (magic) seal(p, radius * ease(q), col, fade * q, t * 4, 0.92);
    for (let i = 0; i < (magic ? 17 : 7); i++) {
      const u = clamp(1.4 * q - rand(i) * 0.4);
      const a = i * 2.4 + u * 0.67;
      const pt = ray(p, a, radius * (1.8 - u * 1.6));
      streak(ray(pt, a, 16), pt, 2 + rand(i), col[2 + (i % 2)], fade * sin(u * PI));
    }
    disk(p, 15 * q, col[2], q * fade);
    star(p, q * radius * 0.84, col[3], fade, t * 3);
  }

  function shard(base, tip, radius, col, alpha) {
    const a = Math.atan2(tip.y - base.y, tip.x - base.x) + PI / 2;
    const mid = between(base, tip, 0.41);
    const l = ray(mid, a, radius),
      r = ray(mid, a, -radius);
    path([base, l, tip, r], col[1], alpha);
    path([base, l, tip], col[2], alpha * 0.89);
    path([l, tip, mid], col[3], alpha);
    path([mid, r, base], col[0], alpha * 0.54);
  }

  function slash(p, r, angle, col, time, bend, size = 1) {
    const u = at(time, 0.38, 0.74);
    if (u <= 0 || u >= 1) return;
    const edge = (t, w) => ray(ray(p, angle, (2 * t - 1) * r), angle + PI / 2, bend * (2 * t - 1) ** 2 + w);
    const tail = at(u, 0.31, 1),
      head = ease(u * 1.68);
    const bright = 1 - tail;
    const widths = [24, 13, 6];
    for (let j = 0; j < 3; j++) {
      const vertices = [];
      for (let i = 0; i <= 24; i++) {
        const t = tail + ((head - tail) * i) / 24;
        const width = size * widths[j] * sin((i * PI) / 24);
        vertices.unshift(edge(t, -width * 0.16));
        vertices.push(edge(t, width));
      }
      path(vertices, col[j === 2 ? 3 : j], bright * (j ? 0.98 : 0.7));
    }
    const pt = edge(head, 0);
    halo(pt, 41 * size, col[1], bright * 0.82);
    star(pt, 19 * size, col[3], bright, angle);
  }

  function impact(p, r, col, t, strength = 1) {
    const u = at(t, 0.49, 0.96),
      swell = at(t, 0.49, 0.54);
    if (!u || u === 1) return;
    const flash = swell * (1 - at(t, 0.54, 0.69)) ** 2;
    // Philip's rule: small gold hit stars, never a big white comic burst.
    halo(p, r * 0.6, gold[1], flash * 0.45);
    halo(p, r * 0.3, '#ffc94a', flash * 0.5);
    star(p, 0.5 * r, gold[1], flash, -0.41, 0.64);
    star(p, 0.34 * r, gold[3], flash, 0.36, 0.68);
    const shock = ease(u * 1.7) * r;
    disk(p, shock, col[2], swell * (1 - u) ** 3, shock, 3.6);
    for (let i = 0; i < round(20 * strength); i++) {
      const k = clamp(u * (1 + 0.43 * rand(i + 24)));
      const a = i * 2.4,
        d = r * (0.76 + 0.94 * rand(i));
      const travel = (z) => add(ray(p, a, d * (1 - (1 - z) ** 2)), 0, r * z * z * 0.43);
      const pos = travel(k);
      const alpha = (1 - k * k) * swell;
      streak(travel(max(0, k - 0.16)), pos, 2.8, col[1 + (i % 3)], alpha);
      if (i % 5 === 0) star(pos, (1 - k) * 8, gold[2 + (i % 2)], alpha);
      else box(pos, 4, 4, col[2 + (i % 2)], alpha);
    }
  }

  // ── HD-2D layer ─────────────────────────────────────────────────────────
  // Ground sigils, light columns, god rays, shock rings, motes, embers and
  // smoke. Everything is a pure function of the action clock like the rest.
  const ground = 0.3; // how flat a circle on the floor looks from this camera

  function sigil(foot, r, col, alpha, turn) {
    if (r < 4 || alpha <= 0) return;
    under(() => {
      const g = c.createRadialGradient(foot.x, foot.y, 0, foot.x, foot.y, r * 1.25);
      g.addColorStop(0, col[1] + '88');
      g.addColorStop(0.7, col[1] + '30');
      g.addColorStop(1, col[1] + '00');
      c.globalAlpha = clamp(alpha);
      c.fillStyle = g;
      c.beginPath();
      c.ellipse(foot.x, foot.y, r * 1.25, r * 1.25 * ground, 0, 0, tau);
      c.fill();
      seal(foot, r, col, alpha, turn, ground);
      disk(foot, r * 1.16, col[2], alpha * 0.75, r * 1.16 * ground, 1.4);
      // Rune ticks race round the rim the other way.
      for (let i = 0; i < 24; i++) {
        const a = -turn * 1.6 + (i * tau) / 24;
        const q = add(foot, cos(a) * r * 1.08, sin(a) * r * 1.08 * ground);
        box(q, i % 3 ? 2 : 4, i % 3 ? 2 : 3, col[3], alpha * (0.5 + 0.5 * sin(i * 1.7 + turn * 4)));
      }
    });
  }

  function pillar(foot, w, tall, col, alpha, front = false) {
    if (alpha <= 0 || w < 1) return;
    (front ? lit : under)(() => {
      const top = foot.y - tall;
      for (const [k, tone, a] of [[1, col[1], 0.32], [0.5, col[2], 0.45], [0.16, col[3], 0.6]]) {
        const g = c.createLinearGradient(0, top, 0, foot.y);
        g.addColorStop(0, tone + '00');
        g.addColorStop(0.35, tone + 'aa');
        g.addColorStop(1, tone);
        c.globalAlpha = clamp(alpha * a);
        c.fillStyle = g;
        const half = (w * k) / 2;
        c.beginPath();
        c.moveTo(foot.x - half * 0.7, top);
        c.lineTo(foot.x + half * 0.7, top);
        c.lineTo(foot.x + half, foot.y);
        c.lineTo(foot.x - half, foot.y);
        c.fill();
      }
      disk(foot, w * 0.9, col[2], alpha * 0.6, w * 0.9 * ground);
      disk(foot, w * 0.45, col[3], alpha, w * 0.45 * ground);
    });
  }

  // Soft shafts of light that taper and fade outward (never a comic burst).
  function rays(p, r, col, alpha, turn, n = 10) {
    if (alpha <= 0 || r < 4) return;
    lit(() => {
      for (let i = 0; i < n; i++) {
        const a = turn + (i * tau) / n + sin(i * 3.1) * 0.25;
        const len = r * (0.55 + 0.45 * rand(i + 40));
        const spread = 0.035 + 0.03 * rand(i + 9);
        const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, len);
        g.addColorStop(0, col[2] + 'cc');
        g.addColorStop(0.4, col[1] + '55');
        g.addColorStop(1, col[1] + '00');
        path([ray(p, a, len * 0.08), ray(p, a - spread, len), ray(p, a + spread, len)], g, alpha * 0.55);
      }
    });
  }

  function shockRing(foot, r, col, u, alpha = 1) {
    if (u <= 0 || u >= 1) return;
    const k = ease(u),
      fade = (1 - u) ** 1.6 * alpha;
    under(() => {
      disk(foot, r * k, col[2], fade, r * k * ground, 6 * (1 - u) + 1);
      disk(foot, r * k * 0.82, col[3], fade * 0.8, r * k * 0.82 * ground, 2);
    });
    // Dust kicked up along the ring.
    for (let i = 0; i < 10; i++) {
      const a = (i * tau) / 10 + rand(i) * 0.4;
      const q = add(foot, cos(a) * r * k, sin(a) * r * k * ground - 18 * u * rand(i + 3));
      disk(q, 3 + 6 * u, '#3a2a22', fade * 0.35);
    }
  }

  function motes(center, r, col, t, start, stop, n = 14, rise = 1) {
    const u = at(t, start, stop);
    if (!u || u === 1) return;
    lit(() => {
      for (let i = 0; i < n; i++) {
        const q = clamp(u * 1.3 - rand(i) * 0.3);
        if (!q || q === 1) continue;
        const a = i * 2.39 + q * 3 * (i % 2 ? 1 : -1);
        const d = r * (0.35 + 0.65 * rand(i + 5)) * (1 - q * 0.4);
        const pt = add(center, cos(a) * d, sin(a) * d * 0.45 - r * rise * q * (0.6 + rand(i + 2)));
        const fade = sin(q * PI);
        disk(pt, 2.2 + 2 * rand(i), col[3], fade);
        disk(pt, 6 + 4 * rand(i), col[1], fade * 0.35);
      }
    });
  }

  function embers(p, r, col, t, start = 0.52, n = 18) {
    const u = at(t, start, 1);
    if (!u || u === 1) return;
    lit(() => {
      for (let i = 0; i < n; i++) {
        const a = -PI / 2 + (rand(i) - 0.5) * 2.6;
        const v = r * (0.6 + rand(i + 7) * 1.1);
        const q = ease(clamp(u * (1 + rand(i + 1) * 0.5)));
        const pt = add(ray(p, a, v * q), sin(i * 5 + u * 9) * 6, -r * 0.5 * u * u);
        const fade = (1 - u) ** 1.2 * (i % 3 ? 1 : 0.7);
        streak(add(pt, 0, 5), pt, 1.2, col[2 + (i % 2)], fade);
        disk(pt, 1.6, col[3], fade);
      }
    });
  }

  // The clip's big blows throw hundreds of tiny hot sparks that fly out fast,
  // slow down, then drift upward and wink out at different times.
  function emberStorm(p, r, col, t, n = 220) {
    const u = at(t, 0.49, 1);
    if (!u || u === 1) return;
    // Tongues of flame and light thrown outward first: they fill the frame
    // for a beat the way the clip's fire does, then the sparks take over.
    for (let i = 0; i < 16; i++) {
      const k = clamp(u / (0.32 + 0.25 * rand(i + 51)));
      if (k >= 1) continue;
      const ang = i * 2.39996 + 0.4;
      const pt = add(ray(p, ang, r * (0.3 + 2.1 * rand(i + 13)) * (1 - (1 - k) ** 2)), 0, -r * 0.4 * k);
      halo(pt, r * (0.45 + 0.5 * rand(i + 17)) * (0.6 + 0.6 * k), i % 3 ? col[1] : col[2], (1 - k) ** 1.5 * 0.75);
    }
    lit(() => {
      for (let i = 0; i < n; i++) {
        const life = 0.3 + 0.7 * rand(i + 31);
        const k = clamp(u / life);
        if (k >= 1) continue;
        const ang = i * 2.39996 + rand(i) * 0.6;
        const fly = r * (0.5 + 3.6 * rand(i + 5)) * (1 - (1 - k) ** 3);
        const pt = add(ray(p, ang, fly), sin(i * 3 + k * 7) * 5, -r * (0.2 + 0.8 * rand(i + 9)) * k * k);
        const fade = (1 - k) ** 1.4 * (0.6 + 0.4 * sin(i * 7 + u * 40) ** 2);
        const hot = i % 4 === 0 ? '#fffaf0' : col[2 + (i % 2)];
        if (k < 0.35) streak(ray(pt, ang + PI, r * 0.9 * (0.35 - k)), pt, 2 + 2 * rand(i + 4), hot, fade);
        else disk(pt, 1.6 + rand(i + 2) * 2.6, hot, fade);
      }
    });
  }

  function smoke(p, r, t, start = 0.55, tint = '#2b2026') {
    const u = at(t, start, 1);
    if (!u || u === 1) return;
    for (let i = 0; i < 7; i++) {
      const a = -PI / 2 + (i - 3) * 0.45;
      const q = ease(u);
      const pt = add(ray(p, a, r * 0.55 * q), 0, -r * 0.35 * u);
      disk(pt, r * (0.22 + 0.3 * q) * (0.8 + 0.4 * rand(i)), tint, (1 - u) ** 2 * 0.32);
    }
  }

  // The full staging for a move: sigil and column at the caster, then rays, a
  // shock ring, embers and smoke where it lands. `power` scales everything.
  function stage(actor, col, t, power) {
    if (!actor || power <= 0) return;
    const foot = add(actor, 0, actor.h * 0.48);
    const q = at(t, 0.02, 0.2),
      out = 1 - at(t, 0.36, 0.52);
    const alpha = ease(q) * out;
    sigil(foot, actor.h * 0.62 * power * (0.7 + 0.3 * ease(q)), col, alpha, t * 3.2);
    pillar(foot, actor.h * 0.42 * power, actor.h * 1.7 * power, col, alpha * 0.55 * (0.8 + 0.2 * sin(t * 60)));
    motes(add(foot, 0, -actor.h * 0.1), actor.h * 0.6 * power, col, t, 0.02, 0.5, round(10 + 10 * power), 1.3);
  }

  function land(p, field, col, t, power, kind) {
    const foot = add(p, 0, p.h * 0.48);
    const u = at(t, 0.5, 0.95);
    const flash = at(t, 0.5, 0.55) * (1 - at(t, 0.55, 0.78));
    if (power >= 0.8) rays(p, field * 1.9 * power, col, flash * power, t * 0.8 + p.x * 0.01, 7 + round(power * 3));
    shockRing(foot, field * 1.9 * power, col, u, power);
    embers(p, field * power, col, t, 0.52, round(12 + 14 * power));
    if (kind === 'fire') smoke(p, field * 1.4, t, 0.56);
    if (kind === 'dark') smoke(p, field * 1.2, t, 0.56, '#1d1030');
  }

  // The clip's big moves blow the highlight out across half the frame for a
  // beat. A warm, element-tinted bloom (never a white comic burst) that swells
  // on the blow and fades over about a third of a second.
  function overexpose(p, r, col, t) {
    const u = at(t, 0.47, 0.92);
    if (!u || u === 1) return;
    const a = ease(at(t, 0.47, 0.51)) * (1 - at(t, 0.51, 0.76)) ** 1.6;
    const room = min(p.x - edge.l, edge.r - p.x, p.y - edge.t, edge.b - p.y) / 3.2;
    r = min(r, max(room, r * 0.45));
    // Hot core in pale gold, saturated falloff in the element's colour.
    halo(p, r * 2.9, col[1], a * 0.45);
    halo(p, r * 1.4, col[2], a * 0.5);
    halo(p, r * 0.55, '#ffe6a0', a * 0.75);
    // Texture instead of a smooth airbrushed blob: a ring of sparks flung out.
    for (let i = 0; i < 26; i++) {
      const k = at(t, 0.48 + rand(i + 7) * 0.04, 0.9),
        ang = i * 2.39996,
        d = r * (0.5 + 2.2 * (1 - (1 - k) ** 2) * (0.6 + 0.6 * rand(i + 3)));
      const q = ray(p, ang, d);
      if (k > 0 && k < 1) star(q, (1 - k) * (5 + 6 * rand(i)), i % 3 ? col[2] : gold[2], (1 - k) * a * 1.6, ang);
    }
  }
  function fireOrb(p, radius, col, alpha) {
    halo(p, radius * 2.2, col[1], alpha * 0.6);
    disk(p, radius, col[0], alpha);
    disk(add(p, 0, -radius * 0.13), radius * 0.91, col[1], alpha);
    disk(add(p, 0, radius * 0.13), radius * 0.77, col[2], alpha);
    disk(add(p, 0, radius * 0.19), radius * 0.51, col[3], alpha);
  }
  function erupt(p, r, col, t) {
    const u = at(t, 0.5, 0.99);
    if (!u || u === 1) return;
    // Jets of flame rise through a ring of rolling embers.
    const alpha = 1 - at(u, 0.49, 1);
    for (let i = 0; i < 9; i++) {
      const q = clamp((u - rand(i) * 0.17) * 1.24);
      const width = r * (0.2 + rand(i + 1) * 0.25) * sin(q * PI) ** 0.7;
      const pt = add(p, (i % 2 ? -1 : 1) * i * r * 0.1 * ease(q), r * (0.31 - q * (0.95 + 0.55 * rand(i))));
      const a = -PI / 2 + sin(i * 7 + q * 5) * 0.32;
      for (let j = 0; j < 3; j++) {
        const w = width * (1 - 0.29 * j);
        const base = add(pt, 0, j * width * 0.11);
        path([add(base, -w, 0), ray(base, a, w * 2.6), add(base, w, 0)], col[j], alpha);
        disk(base, w, col[j], alpha);
      }
      if (i % 2 === 0) disk(add(pt, 0, width * 0.5), width * 0.33, col[3], alpha);
    }
    halo(add(p, 0, -r * 0.25), r * 1.33, col[1], sin(PI * u) * 0.45);
    for (let i = 0; i < 16; i++) {
      const pt = add(p, r * (rand(i) - 0.5) * 2.1 + sin(i + u * 5) * 9, -r * (0.42 + rand(i * 29)) * u);
      box(pt, 3 + (i % 3), 6 + (i % 4), col[2 + (i % 2)], sin(u * PI));
    }
  }

  function comet(a, b, col, t, kind, offset = 0, scale = 1) {
    const end = 0.53 + offset;
    if (t < 0.19 || t > end + 0.18) return;
    const k = at(t, 0.19, end),
      u = k * (0.35 + 0.65 * k);
    const fade = 1 - at(t, end, end + 0.07);
    const point = (f) => add(between(a, b, f), 0, -sin(PI * f) * (45 + offset * 800) * scale);
    const head = point(u);
    const size = (16 + ease(k) * 11) * scale;
    const fiery = col === fire;
    const frosty = col === ice;
    const trail = 0.16 * ease(k) * (fiery ? 1.2 : 1);
    if (fiery) {
      for (let i = 26; i >= 0; i--) {
        const v = i / 26;
        const pos = add(point(max(0, u - trail * v)), 0, (rand(i) - 0.5) * v * 42);
        const r = size * (1 - v * 0.87);
        disk(pos, r, col[i % 4 ? 1 : 0], fade * (1 - v * 0.66));
        disk(pos, r * 0.6, col[2], fade * (1 - v));
      }
      fireOrb(head, size, col, fade);
    } else if (frosty) {
      // A single angular ice shard trailing frost motes that slow and fade.
      for (let i = 0; i < 14; i++) {
        const v = i / 14;
        const pos = add(point(max(0, u - trail * 1.4 * v)), sin(i * 2.1) * 6 * v, cos(i * 1.7) * 6 * v);
        lit(() => disk(pos, size * 0.18 * (1 - v) + 1.5, col[2 + (i % 2)], fade * (1 - v)));
      }
      halo(head, size * 2.2, col[1], fade * 0.55);
      shard(point(max(0, u - 0.09)), head, size * 0.5, col, fade);
    } else {
      for (let i = -1; i <= 1; i++) {
        const pts = [];
        for (let j = 0; j <= 16; j++) {
          const v = j / 16;
          const pt = point(max(0, u - trail * v));
          const y = i * size * sin(PI * v) * sin(v * 7 + t * 20);
          pts.push(add(pt, 0, y + (rand(j + round(34 * t)) - 0.5) * size * v));
        }
        path(pts, col[1], 0.63 * fade, 10 * scale);
        path(pts, col[3], 0.94 * fade, 2.5 * scale);
      }
      halo(head, size * 2.8, col[1], fade * 0.7);
      if (kind === 'Frostbite') shard(point(max(0, u - 0.12)), head, size * 0.61, col, fade);
      else {
        disk(head, size * 0.79, col[2], fade);
        disk(head, size * 0.52, col[3], fade);
        star(head, size * 1.61, col[3], fade, t * 6);
      }
    }
    for (let i = 0; i < 19; i++) {
      const v = (i / 19 + t * 4) % 1;
      const pos = add(point(max(0, u - v * trail * 1.66)), 0, (rand(i) - 0.5) * size * 3 * v);
      box(pos, 4 * scale, 5 * scale, col[1 + (i % 3)], (1 - v) * fade);
    }
  }

  // The cone of dragon fire forms at the mouth. Each stream widens as
  // fuel travels outward, then detaches and breaks up when the breath stops.
  function inferno(mouth, targets, t) {
    const b = targets.reduce((m, p) => add(m, p.x / targets.length, p.y / targets.length), {
      x: 0,
      y: 0,
    });
    const center = { x: max(...targets.map((p) => p.x)) + 16, y: b.y };
    const charge = ease(at(t, 0, 0.26)) * (1 - at(t, 0.47, 0.71));
    halo(mouth, 95, fire[1], charge * 0.88);
    for (let i = 0; i < 20; i++) {
      const q = clamp(t * 4 - rand(i) * 0.39);
      const a = i * 2.4 + q;
      streak(
        ray(mouth, a, 105 * (1 - q) + 30),
        ray(mouth, a, 80 * (1 - q)),
        3,
        fire[2 + (i % 2)],
        sin(q * PI),
      );
    }
    fireOrb(mouth, 32 * charge, fire, charge);
    const tip = at(t, 0.22, 0.53) ** 1.5,
      back = at(t, 0.53, 0.8);
    if (tip <= back) return;
    const height = max(55, ...targets.map((p) => abs(p.y - center.y) + p.h * 0.28));
    const point = (s, j) => {
      const w = 9 + s * height;
      const flow = 13 * s - t * 36;
      return add(
        between(mouth, center, s),
        0,
        w * (j + sin(flow + j * 12) * 0.112 + cos(flow * 1.9) * 0.061),
      );
    };
    const alpha = 1 - at(t, 0.565, 0.765);
    for (let i = 0; i < 3; i++) {
      const pts = [];
      for (let k = 0; k <= 24; k++) {
        const v = k / 24;
        const s = back + (tip - back) * v;
        const w = (1 - 0.33 * i) * (1 - v ** 11) * (1 - back * (1 - v) ** 4);
        pts.unshift(point(s, w));
        pts.push(point(s, -w));
      }
      path(pts, fire[i], alpha * 0.95);
    }
    for (let i = 0; i < 44; i++) {
      const v = (i * 0.617 + t * 2.41) % 1;
      const s = back + (tip - back) * v;
      const dir = rand(i) * 2 - 1;
      const pt = point(s, dir);
      const r = (9 + s * height * 0.17) * (0.5 + rand(i + 5)) * sin(PI * v) ** 0.45;
      const a = 0.41 * dir + sin(s * 10 - 31 * t) * 0.23;
      const base = point(max(back, s - 0.13), dir);
      const head = ray(pt, a, 2.93 * r);
      const tint = abs(dir) > 0.6 ? 1 : 2;
      const l = ray(pt, a + PI / 2, r),
        h = ray(pt, a - PI / 2, r);
      path([base, l, head, h], fire[tint], alpha * 0.9);
      disk(pt, r, fire[tint], alpha * 0.86, r * 1.35, a + PI / 2);
      streak(base, head, r * 0.5, fire[tint + 1], alpha * 0.76);
    }
    for (let i = 0; i < 46; i++) {
      const s = back + (tip - back) * ((i * 0.417 + t * 3.4) % 1);
      const drift = (rand(i) * 2 - 1) * 1.28;
      streak(point(max(back, s - 0.14), drift), point(s, drift), 2 + (i % 5), fire[(i % 2) + 2], alpha * 0.9);
    }
    halo(point((tip + back) * 0.5, 0), 150, fire[2], alpha * 0.53);
  }
  function blessing(p, r, col, t, name, i) {
    const u = at(t, 0.04, 0.99),
      alpha = sin(PI * u);
    const floor = add(p, 0, r * 0.72);
    const shield = ['Defend', 'Bulwark', 'Block', 'Intercept'].includes(name);
    halo(p, r * (shield ? 0.7 : 1), col[1], alpha * (shield ? 0.12 : 0.25));
    if (!shield) {
      const radius = r * (0.39 + 0.54 * ease(u));
      under(() => {
        disk(floor, radius * 1.15, col[1], alpha * 0.35, radius * 1.15 * ground);
        disk(floor, radius * 1.15, col[2], alpha, radius * 1.15 * ground, 2.5);
        disk(floor, radius * 0.8, gold[2], alpha * 0.7, radius * 0.8 * ground, 1.5);
      });
      for (let j = 0; j < 10; j++) {
        const v = (j * 0.42 + u + i * 0.13) % 1;
        const pos = add(floor, (rand(j + i) - 0.5) * r * 1.54, -v * r * 1.57);
        const amt = alpha * sin(v * PI);
        streak(pos, add(pos, 0, r * 0.74), 3, col[2], amt * 0.6);
        if (j % 3 === 0 && col === leaf) {
          box(pos, 6, 21, col[3], amt);
          box(pos, 21, 6, col[3], amt);
        } else star(pos, 4 + rand(j) * 10, col[3], amt);
      }
    }
    if (shield) {
      const delay = (i % 4) * 0.05;
      const pop = at(t, 0.14 + delay, 0.42 + delay);
      const back = 1 + 2.2 * (pop - 1) ** 3 + 1.2 * (pop - 1) ** 2; // ease out, small overshoot
      const radius = r * 0.62 * (0.6 + 0.4 * back) * (pop > 0 ? 1 : 0);
      const life = sin(PI * at(t, 0.14 + delay, 0.92));
      lit(() => {
        disk(p, radius * 1.25, col[1], life * 0.06, radius * 1.4);
        disk(p, radius * 1.25, col[2], life * 0.6, radius * 1.4, 1.5, -PI / 2, PI * 0.5);
        disk(p, radius * 1.25, col[2], life * 0.25, radius * 1.4, 1);
      });
      under(() => disk(add(p, 0, r * 0.78), radius * 1.1, col[2], life * 0.7, radius * 1.1 * ground, 2));
      const center = add(p, -r * 0.42, (0.72 - u) * r * 0.5 - r * 0.2);
      const size = radius * 0.34;
      const perimeter = [
        [0, -0.83],
        [0.76, -0.57],
        [0.68, 0.14],
        [0.48, 0.56],
        [0, 0.92],
        [-0.48, 0.56],
        [-0.68, 0.14],
        [-0.76, -0.57],
        [0, -0.83],
      ];
      const shape = perimeter.map(([x, y]) => add(center, x * size, y * size));
      path(shape, col[0], life * 0.35);
      path(shape, col[2], life * 0.9, 2);
      for (let j = 0; j < 4; j++) star(ray(p, t * 3 + (PI / 2) * j, radius), 6, gold[2], life * 0.8);
    }
    if (name === 'War Cry') {
      for (let j = 0; j < 2; j++) {
        const mid = add(p, 0, r * (0.76 - u * 1.58 - j * 0.32));
        const v = [add(mid, -r * 0.5, r * 0.31), mid, add(mid, r * 0.5, r * 0.31)];
        path(v, col[1], alpha, 15);
        path(v, col[3], alpha, 6);
      }
    }
    if (name === 'Sun Feather') {
      for (let dir of [-1, 1])
        for (let j = 0; j < 5; j++) {
          const tail = add(p, dir * 12, r * (0.4 - u * 0.6));
          const tip = add(tail, dir * r * (1.15 - 0.13 * j), r * (j * 0.24 - u));
          shard(tail, tip, 9, sun, alpha);
        }
    }
  }

  function holy(p, r, col, t, big) {
    const f = at(t, 0.21, 0.48);
    if (!f) return;
    const alpha = f * (1 - at(t, 0.54, 0.85));
    const top = add(p, 17, -r * 1.42),
      foot = add(p, 0, r * 0.77);
    seal(foot, r * 0.85 * ease(f), col, alpha, t * 4, 0.28);
    const landing = between(top, foot, f * f);
    const radius = r * (0.3 + 0.25 * at(t, 0.45, 0.55)) * (big ? 1 : 0.7);
    // A soft shaft from the sky: warm edges, a gold core, no white slab.
    lit(() => {
      for (let i = 0; i < 3; i++) {
        const w = radius * (1.25 - i * 0.42);
        const g = c.createLinearGradient(0, top.y - r, 0, landing.y);
        g.addColorStop(0, col[i] + '00');
        g.addColorStop(0.5, col[i] + '99');
        g.addColorStop(1, col[i + 1]);
        path([add(top, -w * 0.6, -r), add(top, w * 0.6, -r), add(landing, w, 0), add(landing, -w, 0)], g, alpha * (0.3 + i * 0.18));
      }
    });
    halo(landing, r * 0.9, col[1], alpha * 0.8);
    star(landing, r * 0.42, col[2], alpha);
    if (big) {
      const q = at(t, 0.4, 0.85);
      const sunR = r * (0.34 + 0.8 * ease(q));
      disk(p, sunR * 0.59, col[2], sin(PI * q), sunR * 0.59, 4);
      for (let i = 0; i < 7; i++) {
        const a = (i * tau) / 7 + 0.4;
        star(ray(p, a, sunR * (0.5 + 0.5 * ease(q))), 4 + 3 * rand(i), gold[1 + (i % 2)], sin(PI * q), a);
      }
    }
  }
  function volley(a, p, col, t, name, idx) {
    if (name === 'Flare') {
      comet(a, p, col, t, name, (idx - 1.5) * 0.018, 0.71);
      erupt(p, 53, col, t);
      return;
    }
    if (name === 'Sonic Wave') {
      for (let i = 0; i < 3; i++) {
        const q = at(t, 0.12 + i * 0.054, 0.53 + i * 0.054);
        const u = between(a, p, q);
        const r = 11 + q * 45;
        const dir = Math.atan2(p.y - a.y, p.x - a.x);
        disk(u, r * 0.53, col[1], sin(PI * q), r, 10, dir, 1.39);
        disk(u, r * 0.53, col[3], sin(PI * q), r, 3, dir, 1.39);
      }
      return;
    }
    if (name === 'Acid Rain') {
      // Droplets fall from a cloud above the target at a slight slant.
      const cloud = add(p, -20, -p.h * 1.5);
      const q0 = at(t, 0.12, 0.3);
      disk(cloud, 70 * ease(q0), '#2b3a2a', sin(PI * at(t, 0.1, 0.8)) * 0.45, 22 * ease(q0));
      for (let j = 0; j < 34; j++) {
        const seed = j * 3 + idx;
        const q = at(t, 0.2 + rand(seed) * 0.3, 0.32 + rand(seed) * 0.3);
        const x = (rand(seed + 1) - 0.5) * p.h * 1.3;
        const land = add(p, x, p.h * 0.48 - rand(seed + 2) * 10);
        if (q > 0 && q < 1) {
          const top = add(land, -p.h * 0.28, -p.h * 1.6);
          const pt = between(top, land, q * q);
          streak(between(top, land, max(0, q * q - 0.05)), pt, 1.5, col[1 + (j % 2)], 0.9);
        } else if (q === 1) {
          const v = at(t, 0.32 + rand(seed) * 0.3, 0.5 + rand(seed) * 0.3);
          if (v < 1) under(() => disk(land, 4 + 10 * ease(v), col[2], (1 - v) * 0.8, (4 + 10 * ease(v)) * ground, 1.5));
        }
      }
      return;
    }
    for (let j = 0; j < 5; j++) {
      const seed = j * 4 + idx;
      const q = at(t, 0.08 + rand(seed) * 0.21, 0.5 + j * 0.033);
      if (!q || q >= 1) continue;
      const pt = add(
        between(a, p, q),
        q * (rand(seed) - 0.5) * 95,
        -sin(PI * q) * (57 + rand(seed + 4) * 57),
      );
      const alpha = clamp((1 - q) * 9);
      if (name === 'Gold Rush') {
        const w = 2 + abs(cos(q * 14 + j)) * 9;
        disk(pt, w + 2, col[0], alpha, 13);
        disk(pt, w, col[2], alpha, 11);
        disk(pt, w * 0.64, col[0], alpha, 7, 2);
        star(add(pt, w * 0.4, -7), 9, col[3], alpha);
      } else {
        const prev = add(
          between(a, p, q - 0.07),
          q * (rand(seed) - 0.5) * 95,
          -sin(PI * (q - 0.07)) * (57 + rand(seed + 4) * 57),
        );
        streak(prev, pt, 6, col[1], alpha);
        disk(pt, 7, col[1], alpha);
        disk(add(pt, -1, -2), 4, col[3], alpha);
      }
    }
  }
  function physical(p, r, col, t, name) {
    if (name === 'Cleave' || name === 'Sunder') {
      slash(p, r * 1.52, 2.46, col, t, 52);
      if (name === 'Sunder') slash(p, r * 1.55, 3.94, sun, t - 0.067, -64);
    } else if (name === 'Strike' || name === 'Soul Rend') {
      for (let j = -1; j <= 1; j++)
        slash(add(p, j * 16, -j * 12), r * 1.22, 0.88 + j * 0.15, col, t + j * 0.015, 21, 0.49);
    } else if (name === 'Quick Stab' || name === 'Venom') {
      slash(p, r * 1.65, 3.31, col, t, 0, 0.68);
      slash(p, r * 1.1, 2.96, col, t - 0.039, 0, 0.42);
    } else {
      for (let j = 0; j < 3; j++) {
        const q = at(t, 0.4 + j * 0.047, 0.71 + j * 0.047);
        const center = add(p, (0.46 - q) * r, 0);
        disk(center, r * q * 0.45, col[2 + (j % 2)], sin(PI * q), r * q, 6 * (1 - q));
      }
    }
    if (name === 'Venom' || name === 'Acid Rain') {
      const q = at(t, 0.48, 0.98);
      for (let j = 0; j < 11; j++) {
        const pos = add(p, (rand(j) - 0.5) * r * 1.5, (0.52 - q * (1 + rand(j + 4))) * r);
        const rad = 4 + rand(j) * 9;
        disk(pos, rad, col[0], sin(PI * q) * 0.5);
        disk(pos, rad, col[2], sin(PI * q), rad, 2);
        disk(add(pos, -rad * 0.35, -rad * 0.35), 2, col[3], sin(PI * q));
      }
    }
  }
  // The learned techniques keep their detail near the target, leaving the rest
  // of the party visible. Secondary effects (wards and healing) follow hits.
  function technique(name, cast, p, r, col, t) {
    const q = at(t, 0.24, 0.53);
    const u = at(t, 0.47, 0.92);
    const glow = sin(PI * at(t, 0.2, 0.8));
    const foot = add(p, 0, r * 0.72);
    switch (name) {
      case 'Blood Edge':
        slash(p, r * 1.35, 2.58, col, t, r * 0.7, 1.22);
        for (let i = 0; i < 6; i++) {
          const a = (i * PI) / 3 + u * 2.4;
          const orb = ray(p, a, r * (1.26 - ease(q) + u * 0.6));
          streak(ray(orb, a + 0.64, 24), orb, 5, col[1], glow);
          disk(orb, 4, col[3], glow);
        }
        break;
      case 'Earthsplitter':
        slash(p, r * 1.08, PI / 2, col, t, 14);
        disk(foot, r * ease(u * 2), col[2], sin(PI * u), r * 0.24, 4);
        for (let j = -3; j <= 3; j++) {
          const tip = add(foot, j * r * 0.33 * ease(u * 2), -sin(PI * u) * r * (0.41 + rand(j) * 0.75));
          shard(add(tip, 5, 23), tip, 11, col, sin(PI * u));
        }
        break;
      case 'Aegis Blow': {
        const center = between(cast || p, p, q * q);
        const shield = [
          [-0.55, -0.35],
          [0, -0.61],
          [0.55, -0.35],
          [0.41, 0.23],
          [0, 0.65],
          [-0.41, 0.23],
          [-0.55, -0.35],
        ];
        const border = shield.map(([x, y]) => add(center, x * r, y * r));
        path(border, col[0], glow * 0.74);
        path(border, col[2], glow, 4);
        star(center, r * 0.49, col[3], glow);
        physical(p, r, col, t, name);
        break;
      }
      case 'Judgment': {
        const center = add(p, 0, r * (q * q - 1.3));
        seal(foot, r * 0.79, col, glow, t * 3, 0.24);
        shard(center, add(center, 0, r), r * 0.12, col, glow);
        box(center, r * 0.68, 8, col[2], glow);
        box(add(center, 0, -r * 0.19), 8, r * 0.38, col[3], glow);
        star(center, r * 0.27, col[3], glow, t * 4);
        break;
      }
      case 'Starfall':
        for (let i = -2; i <= 2; i++) {
          const v = at(t - i * 0.041, 0.2, 0.57);
          const tip = add(p, r * (i * 0.36 + 0.62 * (1 - v)), r * (v * v * 1.62 - 1.48));
          streak(add(tip, r * 0.29, -r * 0.61), tip, 6, col[1], sin(PI * v));
          star(tip, r * 0.31, col[2], sin(PI * v), t * 6 + i);
          star(tip, r * 0.2, col[3], sin(PI * v), t * 6 + i + 0.77);
        }
        break;
      case 'Backstab':
        for (const dir of [-1, 1]) {
          const tip = add(p, dir * r * (1.38 - q * q * 1.47), dir * r * 0.13);
          shard(add(tip, dir * r * 0.67, -r * 0.23), tip, r * 0.085, col, glow);
          slash(p, r * 1.18, dir === 1 ? 3.5 : -0.39, col, t, 0, 0.44);
        }
        break;
      case 'Black Lotus':
        comet(cast || p, p, col, t, name, 0, 0.54);
        for (let i = 0; i < 8; i++) {
          const a = (i * PI) / 4 + u * 0.75;
          const tip = ray(p, a, r * ease(u * 2.47));
          const petals = [p, ray(p, a - 0.4, r * 0.53), tip, ray(p, a + 0.4, r * 0.53), p];
          path(petals, col[0], sin(PI * u) * 0.65);
          path(petals, col[2], sin(PI * u), 3);
          star(tip, 8, col[3], sin(PI * u));
        }
        break;
      case 'Thunderclap':
        lightning(p, r, col, t);
        break;
      case 'Meteor': {
        const top = add(p, r * 1.43, -r * 1.69);
        const rock = between(top, p, q * q);
        const alpha = at(t, 0.2, 0.36) * (1 - at(t, 0.51, 0.64));
        for (let j = -2; j <= 2; j++) {
          const tail = add(rock, q * r * (0.9 + j * 0.21), q * r * (-1 + j * 0.16));
          streak(tail, rock, r * 0.21, col[2 - abs(j)], alpha);
        }
        fireOrb(rock, r * 0.45, col, alpha);
        disk(rock, r * 0.31, '#74273c', alpha);
        for (let i = 0; i < 5; i++) disk(ray(rock, i * 2.4 + t * 5, r * 0.19), r * 0.07, col[1], alpha);
        erupt(p, r, col, t);
        break;
      }
      default:
        return false;
    }
    return true;
  }
  // Briars burst out of the ground in a double spiral around each target.
  function thornStorm(a, p, r, col, t) {
    const grow = ease(at(t, 0.25, 0.61));
    const fade = 1 - at(t, 0.68, 0.93);
    const alpha = grow * fade;
    const base = add(p, 0, r * 0.79);
    for (let j = 0; j < 10; j++) {
      const f = at(t - j * 0.019, 0.12, 0.42);
      const breeze = add(between(a, base, f), 0, sin(PI * f) * r * (rand(j) * 2 - 0.45));
      const leafTip = ray(breeze, sin(PI * f * 3 + j), 24);
      shard(breeze, leafTip, 6, col, sin(PI * f));
      streak(add(breeze, -67, 9), breeze, 3.5, col[2], sin(PI * f) * 0.65);
    }
    disk(base, r * 0.97, col[1], alpha, r * 0.26, 3.5);
    for (const side of [-1, 1]) {
      const vine = [];
      for (let j = 0; j <= 22; j++) {
        const v = (j / 22) * grow;
        const a = v * 5.8 + t * 4;
        const pt = add(base, side * r * (0.29 + 0.47 * cos(a)), -v * r * 1.84);
        vine.push(pt);
        if (j % 4 === 2) {
          const tip = ray(pt, -PI / 2 + side * 1.15, r * 0.36 * grow);
          shard(pt, tip, r * 0.086, col, alpha);
        }
      }
      path(vine, col[0], alpha, 11);
      path(vine, col[1], alpha, 6);
      path(vine, col[3], alpha * 0.7, 1.8);
      star(vine.at(-1), 14, col[2], alpha, t * side * 4);
    }
    for (let j = 0; j < 12; j++) {
      const v = (t * 1.53 + rand(j)) % 1;
      const angle = j * 2.41 + t * 10;
      const pos = add(p, r * cos(angle) * (1.25 - v * 0.37), r * (1 - v * 2.31));
      shard(pos, ray(pos, angle - 1.5, 17), 5.5, col, sin(PI * v) * alpha);
    }
  }

  function snowflake(p, r, alpha, angle, col) {
    if (alpha <= 0 || r < 2) return;
    for (let j = 0; j < 6; j++) {
      const a = angle + (j * PI) / 3;
      const tip = ray(p, a, r),
        stem = ray(p, a, r * 0.54);
      path([p, tip], col[1], alpha, 6);
      path([p, tip], col[3], alpha, 2);
      for (const side of [-1, 1]) {
        path([stem, ray(stem, a + side * 0.76, r * 0.36)], col[2], alpha, 3);
      }
      star(tip, 8, col[3], alpha);
    }
  }

  function iceStorm(a, p, r, col, t, boss) {
    const fade = sin(PI * at(t, 0.11, 0.86));
    for (let j = 0; j < (boss ? 30 : 14); j++) {
      const v = clamp((t - 0.1 - rand(j) * 0.24) / 0.43);
      const pt = add(
        between(a, p, v),
        r * (v * v * 0.46 - 0.08),
        r * (rand(j + 21) - 0.5) * 2.36 + sin(v * 6 + j) * 29,
      );
      const alpha = sin(v * PI);
      const tail = add(pt, -22 - rand(j) * 66, cos(j + v * 5) * 14);
      streak(tail, pt, 2 + rand(j) * 3, col[1 + (j % 3)], alpha * 0.81);
      if (boss && j % 9 === 0) snowflake(pt, 14, alpha * 0.8, v * 2, col);
      else if (j % 4 === 0) star(pt, 9, col[3], alpha);
    }
    halo(p, r * 1.27, col[1], fade * 0.47);
    if (!boss) return;
    const freeze = at(t, 0.37, 0.92);
    snowflake(p, r * (0.2 + 0.9 * ease(freeze * 2)), sin(PI * freeze) * 0.88, freeze * 1.23, col);
    const foot = add(p, 0, r * 0.83);
    for (let j = -2; j <= 2; j++) {
      const root = add(foot, r * j * 0.34, 0);
      const rise = ease(at(t, 0.47 + 0.025 * abs(j), 0.69));
      const tip = add(root, j * r * 0.18 * rise, -r * rise * (0.55 + 0.27 * abs(j)));
      shard(root, tip, r * 0.18 * rise, col, 0.95 * (1 - at(t, 0.69, 0.95)));
    }
  }

  function starRift(a, p, r, col, t) {
    const tear = add(p, 0, -r * 1.28);
    const flight = at(t, 0.09, 0.36);
    const lead = add(between(a, tear, flight), 0, -sin(PI * flight) * r * 1.09);
    const tail = add(between(a, tear, flight * 0.67), 0, -sin(PI * flight * 0.67) * r * 1.09);
    streak(tail, lead, 8, col[1], sin(PI * flight));
    streak(tail, lead, 3, col[2], sin(PI * flight));
    star(lead, 17, col[3], sin(PI * flight), flight * PI);
    const open = ease(at(t, 0.17, 0.39)) * (1 - at(t, 0.55, 0.83));
    const fall = at(t, 0.32, 0.54) ** 1.75;
    const after = at(t, 0.52, 0.96);
    const radius = r * 1.09 * open;
    halo(tear, radius * 1.22, col[1], open * 0.72);
    disk(tear, radius, col[0], open, radius * 0.27);
    disk(tear, radius, col[2], open, radius * 0.27, 4);
    disk(tear, radius * 0.84, col[1], open, radius * 0.17, 3);
    for (let j = 0; j < 7; j++) {
      const a = (j * tau) / 7 + t * 7;
      star(add(tear, cos(a) * radius, sin(a) * radius * 0.27), 8, col[3], open);
    }
    const end = between(tear, p, fall);
    const bottom = add(end, 0, after * r * 0.77);
    const alpha = open * (1 - after);
    if (fall > 0) {
      streak(tear, bottom, r * 0.33, col[1], alpha * 0.91);
      streak(tear, bottom, r * 0.19, col[2], alpha);
      streak(tear, bottom, r * 0.06, col[3], alpha);
    }
    star(end, r * 0.7, col[2], open, t * 3);
    star(end, r * 0.43, col[3], open, t * 3 + 0.72);
    for (let j = 0; j < 8; j++) {
      const a = (j * PI) / 4 + after * 0.61;
      const end = ray(p, a, r * (0.37 + ease(after) * 0.84));
      shard(ray(p, a, r * 0.64), end, r * 0.09, col, sin(PI * after));
    }
  }

  function areaSpell(name, a, p, r, col, t, i) {
    const u = at(t, 0.38, 0.87),
      alpha = sin(u * PI);
    const v = at(t, 0.18, 0.54),
      center = between(a, p, v);
    switch (name) {
      case 'Briar Storm':
        thornStorm(a, p, r, col, t);
        break;
      case 'Whiteout':
      case 'Snow Blind':
        iceStorm(a, p, r, col, t, name === 'Whiteout');
        break;
      case 'Starfall Rift':
        starRift(a, p, r, col, t);
        break;
      case 'Spore Cloud':
        for (let j = 0; j < 15; j++) {
          const seed = add(center, r * (rand(j) - 0.5) * 1.67, r * (rand(j + 8) - 0.46 - u));
          disk(seed, 3 + rand(j) * 10, col[1], sin(PI * at(t, 0.17, 0.89)) * 0.56);
          disk(seed, 3, col[3], sin(PI * at(t, 0.17, 0.89)));
        }
        break;
      case 'Needle Rain':
        for (let j = -2; j <= 2; j++) {
          const q = at(t + 0.04 * j, 0.27, 0.56);
          const tip = add(p, r * (j * 0.33 + q - 0.98), r * (q * q - 1) * 1.72);
          shard(add(tip, -13, -39), tip, 4, col, sin(PI * q));
        }
        break;
      case 'Stampede':
        for (let j = 0; j < 3; j++) {
          const q = at(t - 0.06 * j, 0.15, 0.58);
          const pos = add(between(a, p, q), 0, r * (0.66 - 0.38 * abs(sin(q * 9))));
          disk(pos, r * 0.46, col[1], sin(PI * q) * 0.57, r * 0.32);
          streak(add(pos, -67, 0), pos, 5, col[3], sin(PI * q));
        }
        disk(add(p, 0, r * 0.69), r * ease(u), col[2], alpha, r * 0.24, 4);
        break;
      case 'Cold Snap':
        snowflake(p, r * ease(u * 2), alpha, t * 5, col);
        break;
      case 'Frozen Howl':
      case 'Void Cry':
        volley(a, p, col, t, 'Sonic Wave', i);
        if (name === 'Void Cry') slash(p, r * 1.22, 1.99, col, t, 31, 0.75);
        else snowflake(p, r * 0.62, alpha, -t * 2, col);
        break;
      case 'Dusk Veil':
        disk(p, r * ease(u * 2), col[0], alpha * 0.62);
        for (let j = 0; j < 5; j++) {
          const angle = t * 4 + (j * tau) / 5;
          star(ray(p, angle, r * 0.82), 13, col[2], alpha);
        }
        break;
      case 'Rift Pulse':
        for (let j = 0; j < 3; j++) {
          const q = at(t - j * 0.04, 0.25, 0.71);
          disk(center, r * ease(q), col[j + 1], sin(PI * q), r * ease(q), 4);
        }
        break;
    }
  }

  function render(fx, points, t) {
    const { name, type, source, hits } = fx;
    const col = hues[name] || hues[type] || ruby;
    const actor = points[source];
    const enemy = source >= 4;
    const cast = actor && add(actor, actor.h * (enemy ? 0.29 : -0.36), actor.h * (enemy ? -0.014 : -0.07));
    const targets = hits
      .filter(
        ([i, , kind]) => points[i] && (kind === 'hurt' || kind === 'crit' || (enemy && kind === 'buff')),
      )
      .map(([i]) => points[i]);
    const magical =
      fx.sound === 'magic' ||
      fx.sound === 'heal' ||
      type === 'Buff' ||
      ['Briar Storm', 'Whiteout', 'Starfall Rift'].includes(name);
    const skill = !enemy && fx.skill > 0 && fx.skill !== 3;
    const grand = enemy && (fx.big || ['Inferno', 'Briar Storm', 'Whiteout', 'Starfall Rift'].includes(name));
    const power = skill ? (magical ? 1 : 0.8) : grand ? 1.1 : magical ? 0.55 : 0;
    const blow = skill ? 1 : grand ? 1.1 : enemy ? 0.45 : 0.55;
    const element = type === 'Fire' || name === 'Inferno' ? 'fire' : type === 'Dark' ? 'dark' : '';
    if (actor && (targets.length || !enemy)) stage(actor, col, t, power);
    const melee = ['Slash', 'Dagger', 'Piercing', 'Blunt'].includes(type) || name === 'Strike';
    if (actor && !enemy && melee && targets.length) trails(fx, actor, targets[0], col, t);
    if (cast && (targets.length || !enemy)) {
      if (name === 'Inferno') inferno(cast, targets, t);
      else
        channel(
          cast,
          col,
          t,
          fx.sound === 'magic' ||
            fx.sound === 'heal' ||
            type === 'Buff' ||
            ['Briar Storm', 'Whiteout', 'Starfall Rift'].includes(name),
        );
    }
    // A party heal blooms on every hero, even those already at full health.
    const shown =
      !enemy && ['Blessing', 'Spirit Ward'].includes(name) && fx.source >= 0
        ? [0, 1, 2, 3].filter((i) => points[i] && !hits.some(([j]) => j === i)).map((i) => [i, '', 'heal'])
        : [];
    for (const [i, text, kind] of [...hits, ...shown]) {
      const p = points[i];
      if (!p) continue;
      // Hero skills and big enemy moves fill far more of the frame (as in the
      // reference clip); plain attacks keep their tight hit.
      const field = min(p.h * 0.56, 94) * (skill ? 1.45 : grand ? 1.35 : 1);
      // Lightning keeps the glow down so the bolt itself reads.
      const zap = lightningMoves.has(name) || layered(name);
      if ((skill || grand) && (kind === 'hurt' || kind === 'crit') && !zap) overexpose(p, field, col, t - i * 0.01);
      if ((skill || grand) && (kind === 'hurt' || kind === 'crit'))
        emberStorm(p, field, col, t - i * 0.01, zap ? 40 : max(90, round(320 / max(1, targets.length))));
      if (kind === 'hurt' || kind === 'crit')
        library(name, p, field, t, i, kind === 'crit', !magical && !['Dark', 'Fire', 'Ice', 'Light'].includes(type));
      if (kind === 'dot') {
        impact(p, field * 0.67, venom, t);
        continue;
      }
      if (kind === 'heal' || (kind === 'buff' && !enemy)) {
        const tint = kind === 'heal' && source !== -1 ? leaf : col;
        const glow = sin(PI * at(t, 0.28, 0.98));
        if (kind === 'heal') pillar(add(p, 0, p.h * 0.48), field * 0.95, field * 3.4, tint, glow * 0.45, true);
        else pillar(add(p, 0, p.h * 0.48), field * 0.7, field * 2.2, tint, glow * 0.35);
        motes(add(p, 0, p.h * 0.4), field * 0.9, tint, t, 0.3, 0.98, kind === 'heal' ? 16 : 8, 1.6);
        if (name === 'Sanctuary') {
          const alpha = sin(PI * t);
          seal(add(p, 0, field * 0.68), field * 0.82, sun, alpha, -t * 2, 0.29);
          disk(add(p, 0, -field * 0.79), field * 0.41, sun[2], alpha, field * 0.11, 3);
          blessing(p, field, sun, t, 'Bulwark', i);
        } else blessing(p, field, tint, t, name === 'Aegis Blow' ? 'Bulwark' : name, i);
        continue;
      }
      if (technique(name, cast, p, field, col, t)) {
        impact(p, field * (kind === 'crit' ? 0.9 : 0.71), col, t);
        continue;
      }
      if (zoneSpells[name] && cast) {
        areaSpell(name, cast, p, field, col, t - i * 0.008, i);
      } else if (name === 'Inferno') {
        erupt(p, field, fire, t - i * 0.012);
      } else if (['Gold Rush', 'Acid Rain', 'Sonic Wave', 'Flare'].includes(name) && cast) {
        volley(cast, p, col, t, name, i);
        if (name === 'Acid Rain') physical(p, field, col, t, name);
      } else if (lightningMoves.has(name)) {
        lightning(p, field, ice, t, i, true, !layered(name));
      } else if (type === 'Light') {
        holy(p, field, col, t, name === 'Sunburst');
      } else if (['Dark', 'Ice', 'Fire'].includes(type) && cast) {
        comet(cast, p, col, t, name, 0, skill ? 1.7 : grand ? 1.5 : 1);
        if (type === 'Fire') erupt(p, field * (skill ? 1.1 : 1), col, t);
        // Their starburst, shock ring and embers on top of our burst, facing
        // back along the fireball's flight.
        if (name === 'Fireball' && cast) strip('fireburst', p, field * 1.9, at(t, 0.52, 0.9), 1.1, cast.x < p.x);
        if (type === 'Ice') {
          for (const j of [-1, 1]) comet(cast, p, col, t, name, 0.042 * j, 0.71);
          const q = at(t, 0.45, 0.93),
            alpha = clamp(4 * (1 - q));
          const base = add(p, 0, field * 0.68);
          for (let j = -3; j <= 3; j++) {
            const a = -PI / 2 + j * 0.28;
            const len = field * (1.9 - abs(j) * 0.26) * ease(q * 3.7 - abs(j) * 0.21);
            const tip = ray(base, a, len);
            shard(base, tip, len * 0.144, col, alpha);
            star(tip, len * 0.07, col[2], alpha);
          }
        }
        if (name === 'Nightfall') {
          const q = at(t, 0.41, 0.87);
          disk(p, field * ease(q * 3), col[0], sin(PI * q) * 0.78);
          for (let j = 0; j < 3; j++) {
            const a = (j * tau) / 3 + q * 3.6;
            disk(p, field * ease(q * 3), col[j + 1], sin(PI * q), field * ease(q * 3), 7 - j * 2, a, 0.9);
          }
        } else if (type === 'Dark') {
          seal(p, field * 1.25 * ease(at(t, 0.46, 0.82)), col, sin(PI * at(t, 0.46, 0.86)), t * 5);
        }
      } else {
        if (cast) {
          const speed = at(t, 0.23, 0.52);
          for (let j = -2; j <= 2; j++) {
            const off = j * (8 + rand(j) * 7);
            const head = add(between(cast, p, speed ** 1.48), 0, off);
            const tail = add(between(cast, p, max(0, speed ** 1.48 - 0.28)), 0, off + 7);
            streak(tail, head, j === 0 ? 5 : 2, col[2 + (abs(j) % 2)], sin(PI * speed) * 0.85);
          }
          if (name === 'Intercept') blessing(actor, actor.h * 0.51, ice, t, name, i);
        }
        physical(p, field, col, t, name);
      }
      if (text === 'Block') blessing(p, field, ice, t, 'Block', i);
      else {
        land(p, field, col, t - i * 0.01, blow * (kind === 'crit' ? 1.25 : 1), element);
        const size =
          field * (kind === 'crit' ? 1.22 : 1) * (fx.sound === 'hit' || name === 'Strike' ? 0.78 : 1);
        impact(p, size, col, t, enemy ? 0.72 : 1.25);
      }
    }
  }

  // Draw at full resolution on two scratch layers (solid body + additive light)
  // using character-relative bounds, so the same attack works in portrait.
  // `glowCtx` is the screen-blended light plane; without one the light layer is
  // added onto `ctx` directly.
  const layer = () => document.createElement('canvas').getContext('2d');
  window.spellIsLightning = (fx) => !!fx && lightningMoves.has(fx.name);
  // Moves with a library layer keep the white-out and bloom down so it reads.
  window.spellLayered = (fx) => !!fx && (lightningMoves.has(fx.name) || layered(fx.name));
  window.drawSpell = (ctx, fx, points, phase, glowCtx, floorCtx) => {
    if (!fx || !points || phase <= 0 || phase >= 1) return;
    const all = points.filter(Boolean);
    if (!all.length) return;
    const unit = max(0.48, min(1.6, (points.slice(0, 4).find(Boolean)?.h || 120) / 120));
    const pad = 660 * unit; // room for the big blooms (overexpose)
    const ox = +ctx.canvas.dataset.ox || 0; // canvas x of stage x = 0
    const left = Math.floor(max(-ox, min(...all.map((p) => p.x)) - pad));
    const top = Math.floor(max(0, min(...all.map((p) => p.y)) - pad));
    const w = Math.ceil(min(ctx.canvas.width - ox, max(...all.map((p) => p.x)) + pad) - left);
    const h = Math.ceil(min(ctx.canvas.height, max(...all.map((p) => p.y)) + pad) - top);
    if (w <= 0 || h <= 0) return;
    if (!body) (body = layer()), (light = layer()), (floor = layer());
    for (const k of [body, light, floor]) {
      if (k.canvas.width < w) k.canvas.width = w;
      if (k.canvas.height < h) k.canvas.height = h;
      k.resetTransform();
      k.globalCompositeOperation = 'source-over';
      k.clearRect(0, 0, w, h);
      k.scale(unit, unit);
    }
    light.globalCompositeOperation = 'lighter';
    floor.globalCompositeOperation = 'lighter';
    c = body;
    const relative = points.map((p) => p && { x: (p.x - left) / unit, y: (p.y - top) / unit, h: p.h / unit });
    edge = { l: (-ox - left) / unit, t: -top / unit, r: (ctx.canvas.width - ox - left) / unit, b: (ctx.canvas.height - top) / unit };
    render(fx, relative, phase);
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.drawImage(body.canvas, 0, 0, w, h, left + ox, top, w, h);
    (floorCtx || glowCtx || ctx).drawImage(floor.canvas, 0, 0, w, h, left + ox, top, w, h);
    if (glowCtx) glowCtx.drawImage(light.canvas, 0, 0, w, h, left + ox, top, w, h);
    else {
      ctx.globalCompositeOperation = 'lighter';
      ctx.drawImage(light.canvas, 0, 0, w, h, left + ox, top, w, h);
    }
    ctx.restore();
  };
})();
