/* Status effects drawn on the fighters themselves, so a burning, chilled,
   poisoned or hexed body reads at a glance in battle. Each fighter canvas is
   520x360 with the feet at (260, 354). The sprite is tinted with the status
   colour (source-atop keeps the tint inside the silhouette), then the status's
   own particles are drawn over and around it. */
const StatusFX = (() => {
  'use strict';
  const CX = 260,
    FOOT = 354;
  // Strongest first: only the top status tints the body, the rest add particles.
  const looks = {
    burn: { tint: '#ff4a10', a: 0.42 },
    chill: { tint: '#7fdcff', a: 0.55 },
    poison: { tint: '#4fdc3c', a: 0.45 },
    Hex: { tint: '#9a3cff', a: 0.48 },
    Slow: { tint: '#3f6dff', a: 0.48 },
    Frail: { tint: '#b9a48c', a: 0.45 },
    weaken: { tint: '#55556e', a: 0.45 },
    expose: { tint: '#ff2f45', a: 0.25 },
  };
  const order = Object.keys(looks);
  const hash = (i, k) => {
    const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  function tint(ctx, key, t) {
    const look = looks[key];
    ctx.save();
    ctx.globalCompositeOperation = 'source-atop';
    ctx.globalAlpha = look.a * (0.78 + 0.22 * Math.sin(t * 5.3));
    ctx.fillStyle = look.tint;
    ctx.fillRect(0, 0, 520, 360);
    ctx.restore();
  }
  function flame(ctx, x, y, s, a) {
    ctx.globalAlpha = a;
    const g = ctx.createRadialGradient(x, y, 0, x, y - s * 0.4, s);
    g.addColorStop(0, '#fff3b0');
    g.addColorStop(0.35, '#ffb02e');
    g.addColorStop(0.75, '#ff4b12');
    g.addColorStop(1, '#ff2a0000');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x, y - s * 1.6);
    ctx.quadraticCurveTo(x + s * 0.9, y - s * 0.2, x, y + s * 0.5);
    ctx.quadraticCurveTo(x - s * 0.9, y - s * 0.2, x, y - s * 1.6);
    ctx.fill();
  }
  function burn(ctx, t, top) {
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 10; i++) {
      const k = (t * (0.7 + hash(i, 1) * 0.6) + hash(i, 2)) % 1;
      const x = CX + (hash(i, 3) - 0.5) * 130 + Math.sin(t * 4 + i) * 8;
      const y = FOOT - 20 - k * (FOOT - top + 10);
      flame(ctx, x, y, 20 + hash(i, 4) * 18 * (1 - k * 0.6), Math.sin(k * Math.PI));
    }
    // Embers drifting up off the body.
    ctx.fillStyle = '#ffd37a';
    for (let i = 0; i < 10; i++) {
      const k = (t * 0.5 + hash(i, 7)) % 1;
      ctx.globalAlpha = (1 - k) * 0.9;
      ctx.fillRect(CX + (hash(i, 8) - 0.5) * 150 + Math.sin(t * 3 + i) * 10, top - k * 70 + 40, 6, 6);
    }
  }
  function crystal(ctx, x, y, s, r) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(r);
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.lineTo(s * 0.32, 0);
    ctx.lineTo(0, s * 0.35);
    ctx.lineTo(-s * 0.32, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  function chill(ctx, t, top) {
    // Ice crust at the feet.
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(200,244,255,0.78)';
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 9; i++) {
      const x = CX + (i - 4) * 15 + (hash(i, 1) - 0.5) * 8;
      crystal(ctx, x, FOOT - 2, 22 + hash(i, 2) * 30, (hash(i, 3) - 0.5) * 0.9);
    }
    // Frost sparkles around the body.
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 12; i++) {
      const k = (t * 0.35 + hash(i, 5)) % 1;
      const x = CX + (hash(i, 6) - 0.5) * 150,
        y = top + hash(i, 9) * (FOOT - top) - k * 20;
      const tw = Math.max(0, Math.sin(k * Math.PI));
      ctx.globalAlpha = tw;
      ctx.strokeStyle = '#e6fbff';
      ctx.lineWidth = 4;
      const r = 8 + 8 * tw;
      ctx.beginPath();
      ctx.moveTo(x - r, y);
      ctx.lineTo(x + r, y);
      ctx.moveTo(x, y - r);
      ctx.lineTo(x, y + r);
      ctx.stroke();
    }
  }
  function poison(ctx, t, top) {
    ctx.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 12; i++) {
      const k = (t * (0.4 + hash(i, 1) * 0.3) + hash(i, 2)) % 1;
      const x = CX + (hash(i, 3) - 0.5) * 120 + Math.sin(t * 2.5 + i * 2) * 8;
      const y = FOOT - 30 - k * (FOOT - top + 30);
      const r = 8 + hash(i, 4) * 12;
      ctx.globalAlpha = Math.sin(k * Math.PI) * 0.9;
      ctx.fillStyle = '#7dff5a88';
      ctx.strokeStyle = '#d4ffb0';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f4ffe6';
      ctx.fillRect(x - r * 0.45, y - r * 0.5, 4, 4);
    }
  }
  function ring(ctx, t, color, r, spin, marks) {
    ctx.save();
    ctx.translate(CX, FOOT - 4);
    ctx.scale(1, 0.28);
    ctx.rotate(t * spin);
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.globalAlpha = 0.75;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < marks; i++) {
      const a = (i / marks) * Math.PI * 2;
      ctx.save();
      ctx.rotate(a);
      ctx.translate(r * 0.89, 0);
      ctx.rotate(Math.PI / 4);
      ctx.strokeRect(-5, -5, 10, 10);
      ctx.restore();
    }
    ctx.restore();
  }
  function hex(ctx, t, top) {
    ctx.globalCompositeOperation = 'lighter';
    ring(ctx, t, '#c27bff', 92, 0.9, 6);
    // Runes orbiting the head.
    ctx.fillStyle = '#d9a8ff';
    ctx.font = 'bold 20px serif';
    ctx.textAlign = 'center';
    const runes = '\u16df\u16b9\u16c9\u16de';
    for (let i = 0; i < 4; i++) {
      const a = t * 1.6 + (i * Math.PI) / 2;
      ctx.globalAlpha = 0.55 + 0.45 * Math.sin(a);
      ctx.fillText(runes[i], CX + Math.cos(a) * 62, top + 10 + Math.sin(a) * 12);
    }
  }
  function slow(ctx, t, top) {
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = '#8fb4ff';
    ctx.lineWidth = 3;
    // A slow clock face with a dragging hand over the head.
    const x = CX + 46,
      y = top - 2;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.arc(x, y, 15, 0, Math.PI * 2);
    ctx.stroke();
    const a = t * 0.9;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * 11, y + Math.sin(a) * 11);
    ctx.stroke();
    // Heavy droplets sliding down.
    ctx.fillStyle = '#9fc0ff';
    for (let i = 0; i < 8; i++) {
      const k = (t * 0.45 + hash(i, 2)) % 1;
      ctx.globalAlpha = Math.sin(k * Math.PI) * 0.8;
      ctx.beginPath();
      ctx.ellipse(CX + (hash(i, 3) - 0.5) * 120, top + 20 + k * (FOOT - top - 30), 3, 6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  function frail(ctx, t, top) {
    // Cracks of light across the body: it will break under the next blow.
    ctx.globalCompositeOperation = 'source-atop';
    ctx.strokeStyle = '#fff1d8';
    ctx.lineWidth = 2.5;
    ctx.globalAlpha = 0.65 + 0.25 * Math.sin(t * 6);
    for (let c = 0; c < 3; c++) {
      let x = CX - 30 + c * 30,
        y = top + 30 + c * 22;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let s = 0; s < 5; s++) {
        x += (hash(c, s) - 0.5) * 34;
        y += 14 + hash(s, c) * 12;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = '#e8d6bd';
    for (let i = 0; i < 6; i++) {
      const k = (t * 0.6 + hash(i, 4)) % 1;
      ctx.globalAlpha = (1 - k) * 0.8;
      ctx.fillRect(CX + (hash(i, 5) - 0.5) * 110, top + 60 + k * 120, 5, 3);
    }
  }
  function arrows(ctx, t, top, color, down) {
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const k = (t * 0.8 + i / 3) % 1;
      const x = CX + (i - 1) * 46,
        y = down ? top + k * 90 : FOOT - 40 - k * 120;
      ctx.globalAlpha = Math.sin(k * Math.PI) * 0.9;
      ctx.beginPath();
      const d = down ? 1 : -1;
      ctx.moveTo(x - 10, y - 8 * d);
      ctx.lineTo(x, y);
      ctx.lineTo(x + 10, y - 8 * d);
      ctx.moveTo(x - 10, y - 18 * d);
      ctx.lineTo(x, y - 10 * d);
      ctx.lineTo(x + 10, y - 18 * d);
      ctx.stroke();
    }
  }
  function reticle(ctx, t, top) {
    ctx.globalCompositeOperation = 'lighter';
    const y = top + (FOOT - top) * 0.42,
      r = 34 + 4 * Math.sin(t * 6);
    ctx.strokeStyle = '#ff4b5c';
    ctx.lineWidth = 3;
    ctx.globalAlpha = 0.9;
    ctx.beginPath();
    ctx.arc(CX, y, r, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + t * 0.6;
      ctx.beginPath();
      ctx.moveTo(CX + Math.cos(a) * (r - 10), y + Math.sin(a) * (r - 10));
      ctx.lineTo(CX + Math.cos(a) * (r + 12), y + Math.sin(a) * (r + 12));
      ctx.stroke();
    }
  }
  // An anger mark bobbing over a provoked or challenged foe's head.
  function anger(ctx, t, top) {
    ctx.globalCompositeOperation = 'source-over';
    const x = CX - 40,
      y = top - 6 + Math.sin(t * 7) * 4,
      s = 1 + 0.12 * Math.sin(t * 9);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.strokeStyle = '#ff2d2d';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 2);
      ctx.beginPath();
      ctx.moveTo(5, -14);
      ctx.quadraticCurveTo(5, -5, 14, -5);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }
  function regen(ctx, t, top) {
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = '#7dffa0';
    for (let i = 0; i < 6; i++) {
      const k = (t * 0.5 + hash(i, 1)) % 1;
      const x = CX + (hash(i, 2) - 0.5) * 120,
        y = FOOT - 40 - k * (FOOT - top);
      ctx.globalAlpha = Math.sin(k * Math.PI) * 0.85;
      ctx.fillRect(x - 7, y - 2, 14, 4);
      ctx.fillRect(x - 2, y - 7, 4, 14);
    }
  }
  function rally(ctx, t, top) {
    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(CX, FOOT - 70, 10, CX, FOOT - 70, 120);
    g.addColorStop(0, '#ffb34a00');
    g.addColorStop(0.6, '#ff8a2a2a');
    g.addColorStop(1, '#ff8a2a00');
    ctx.globalAlpha = 0.6 + 0.3 * Math.sin(t * 5);
    ctx.fillStyle = g;
    ctx.fillRect(CX - 130, top - 20, 260, FOOT - top + 30);
    arrows(ctx, t, top, '#ffc35a', false);
  }
  function taunt(ctx, t) {
    ctx.globalCompositeOperation = 'lighter';
    ring(ctx, t, '#ff6a3d', 84, -0.6, 4);
  }
  const painters = {
    burn,
    chill,
    poison,
    Hex: hex,
    Slow: slow,
    Frail: frail,
    weaken: (ctx, t, top) => arrows(ctx, t, top, '#9a9ab8', true),
    expose: reticle,
    provoke: anger,
    challenge: anger,
    regen,
    rally,
    taunt,
    ward: () => {},
  };
  // A badge per status above the head, in the status colour, so each one can be
  // named at a glance even when the body effects overlap.
  const badgeColour = {
    burn: '#ff5a1a',
    chill: '#59cfff',
    poison: '#47c93a',
    Hex: '#a24dff',
    Slow: '#4a78ff',
    Frail: '#c8b190',
    weaken: '#7a7a96',
    expose: '#ff3348',
    provoke: '#ff3030',
    challenge: '#ff3030',
    regen: '#3fd27a',
    rally: '#ff9a2a',
    taunt: '#ff6a3d',
    ward: '#7fc6ff',
  };
  function glyph(ctx, k) {
    ctx.strokeStyle = '#fff';
    ctx.fillStyle = '#fff';
    ctx.lineWidth = 3.2;
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.beginPath();
    switch (k) {
      case 'burn':
        ctx.moveTo(0, -13);
        ctx.quadraticCurveTo(12, 0, 0, 12);
        ctx.quadraticCurveTo(-12, 0, 0, -13);
        ctx.fill();
        return;
      case 'chill':
        for (let i = 0; i < 3; i++) {
          const a = (i * Math.PI) / 3;
          ctx.moveTo(Math.cos(a) * 12, Math.sin(a) * 12);
          ctx.lineTo(-Math.cos(a) * 12, -Math.sin(a) * 12);
        }
        break;
      case 'poison':
        ctx.moveTo(0, -13);
        ctx.bezierCurveTo(10, 0, 9, 11, 0, 11);
        ctx.bezierCurveTo(-9, 11, -10, 0, 0, -13);
        ctx.fill();
        return;
      case 'Hex':
        ctx.ellipse(0, 0, 13, 7, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 4, 0, Math.PI * 2);
        ctx.fill();
        return;
      case 'Slow':
        ctx.arc(0, 0, 11, 0, Math.PI * 2);
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -7);
        ctx.moveTo(0, 0);
        ctx.lineTo(6, 3);
        break;
      case 'Frail':
        ctx.moveTo(-4, -12);
        ctx.lineTo(3, -3);
        ctx.lineTo(-3, 3);
        ctx.lineTo(4, 12);
        break;
      case 'weaken':
        ctx.moveTo(0, -12);
        ctx.lineTo(0, 11);
        ctx.moveTo(-8, 3);
        ctx.lineTo(0, 11);
        ctx.lineTo(8, 3);
        break;
      case 'expose':
        ctx.arc(0, 0, 9, 0, Math.PI * 2);
        ctx.moveTo(-14, 0);
        ctx.lineTo(-5, 0);
        ctx.moveTo(14, 0);
        ctx.lineTo(5, 0);
        ctx.moveTo(0, -14);
        ctx.lineTo(0, -5);
        ctx.moveTo(0, 14);
        ctx.lineTo(0, 5);
        break;
      case 'provoke':
      case 'challenge':
        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 2;
          const c = Math.cos(a),
            s = Math.sin(a);
          ctx.moveTo(c * 3 - s * 11, s * 3 + c * 11);
          ctx.quadraticCurveTo(c * 3 - s * 3, s * 3 + c * 3, c * 11 - s * 3, s * 11 + c * 3);
        }
        break;
      case 'regen':
        ctx.moveTo(-10, 0);
        ctx.lineTo(10, 0);
        ctx.moveTo(0, -10);
        ctx.lineTo(0, 10);
        break;
      case 'rally':
        ctx.moveTo(-9, 2);
        ctx.lineTo(0, -8);
        ctx.lineTo(9, 2);
        ctx.moveTo(-9, 11);
        ctx.lineTo(0, 1);
        ctx.lineTo(9, 11);
        break;
      default:
        // taunt and ward: a shield
        ctx.moveTo(0, -12);
        ctx.lineTo(10, -7);
        ctx.quadraticCurveTo(10, 8, 0, 13);
        ctx.quadraticCurveTo(-10, 8, -10, -7);
        ctx.closePath();
        if (k === 'taunt') ctx.fill();
        else ctx.stroke();
        return;
    }
    ctx.stroke();
  }
  function badges(ctx, keys, t, top) {
    const shown = keys.slice(0, 5);
    const gap = 50,
      y = Math.max(30, top - 34);
    shown.forEach((k, i) => {
      const x = CX + (i - (shown.length - 1) / 2) * gap,
        bob = Math.sin(t * 3 + i) * 3;
      ctx.save();
      ctx.translate(x, y + bob);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 0.96;
      ctx.fillStyle = '#0b0912';
      ctx.beginPath();
      ctx.arc(0, 0, 23, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = badgeColour[k];
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff3d0';
      ctx.lineWidth = 2;
      ctx.stroke();
      glyph(ctx, k);
      ctx.restore();
    });
  }
  // Which statuses a fighter shows, in drawing order.
  function active(buffs = {}) {
    return Object.keys(painters).filter((k) => buffs[k]);
  }
  // Where the head is: the first opaque row of the freshly drawn body, measured
  // once per fighter and kept (sprites keep the same height between frames).
  const heads = new Map();
  function head(ctx, key) {
    if (heads.has(key)) return heads.get(key);
    let top = 164;
    try {
      const img = ctx.getImageData(130, 0, 260, 360).data;
      for (let y = 0; y < 360; y += 2) {
        let solid = 0;
        for (let x = 0; x < 260; x += 4) if (img[(y * 260 + x) * 4 + 3] > 60) solid++;
        if (solid > 2) {
          top = y;
          break;
        }
      }
    } catch {}
    top = Math.max(60, Math.min(290, top));
    heads.set(key, top);
    return top;
  }
  function draw(ctx, buffs, t, key) {
    const keys = active(buffs);
    if (!keys.length) return;
    const top = head(ctx, key);
    ctx.save();
    const lead = order.find((k) => buffs[k]);
    if (lead) tint(ctx, lead, t);
    for (const k of keys) {
      ctx.save();
      painters[k](ctx, t, top);
      ctx.restore();
    }
    // A plain shield ring for every hero with a starting ward is noise: badge only.
    badges(ctx, keys, t, top);
    ctx.restore();
  }
  // A boss's second form: a turning rune circle under its feet (drawn behind
  // the body), power marks orbiting it and pillars of light rising past it.
  function form(ctx, t, tone, key) {
    const top = head(ctx, key);
    const cx = 260,
      fy = 350;
    // Light pillars and orbiting marks on top.
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 5; i++) {
      const a = t * 0.9 + i * 1.257;
      const x = cx + Math.cos(a) * 150;
      const depth = Math.sin(a);
      if (depth < -0.2) continue;
      const rise = (t * 0.7 + i * 0.37) % 1;
      const g = ctx.createLinearGradient(0, fy, 0, top - 30);
      g.addColorStop(0, tone + '00');
      g.addColorStop(0.3 + rise * 0.3, tone + '88');
      g.addColorStop(1, tone + '00');
      ctx.fillStyle = g;
      ctx.globalAlpha = 0.45 + 0.35 * depth;
      ctx.fillRect(x - 7, top - 30, 14, fy - top + 30);
    }
    ctx.restore();
    ctx.save();
    for (let i = 0; i < 6; i++) {
      const a = t * 1.6 + (i / 6) * Math.PI * 2;
      const x = cx + Math.cos(a) * 118;
      const y = (top + fy) / 2 + Math.sin(a) * 26 - 20 + Math.sin(t * 3 + i) * 8;
      const s = 9 + 3 * Math.sin(t * 4 + i);
      ctx.globalAlpha = Math.sin(a) > -0.3 ? 1 : 0.35;
      ctx.translate(x, y);
      ctx.rotate(Math.PI / 4 + t);
      ctx.fillStyle = tone;
      ctx.shadowColor = tone;
      ctx.shadowBlur = 14;
      ctx.fillRect(-s, -s, s * 2, s * 2);
      ctx.fillStyle = '#fffbe8';
      ctx.fillRect(-s * 0.45, -s * 0.45, s * 0.9, s * 0.9);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    }
    // Twin horn marks of power above the head.
    ctx.globalAlpha = 0.75 + 0.25 * Math.sin(t * 5);
    ctx.strokeStyle = tone;
    ctx.lineWidth = 6;
    ctx.shadowColor = tone;
    ctx.shadowBlur = 16;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + side * 22, top - 6);
      ctx.quadraticCurveTo(cx + side * 46, top - 30, cx + side * 34, top - 56);
      ctx.stroke();
    }
    ctx.restore();
  }
  // The second form's rune circle, drawn on the boss's aura canvas (which sits
  // behind the body and reaches past it) so the glow never meets a canvas edge.
  function formGround(ctx, t, tone) {
    const w = ctx.canvas.width,
      h = ctx.canvas.height;
    const r = w * 0.3;
    ctx.save();
    ctx.translate(w / 2, h * 0.86);
    ctx.scale(1, 0.3);
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.1);
    glow.addColorStop(0, tone + 'aa');
    glow.addColorStop(0.6, tone + '33');
    glow.addColorStop(1, tone + '00');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.1, 0, 7);
    ctx.fill();
    ctx.strokeStyle = '#fff6e0';
    ctx.lineWidth = 3.4;
    for (const [k, spin, n] of [
      [1, 0.5, 12],
      [0.74, -0.8, 8],
    ]) {
      ctx.save();
      ctx.rotate(t * spin);
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.arc(0, 0, r * k, 0, 7);
      ctx.stroke();
      for (let i = 0; i < n; i++) {
        ctx.save();
        ctx.rotate((i / n) * Math.PI * 2);
        ctx.translate(r * k - 8, 0);
        ctx.rotate(Math.PI / 4);
        ctx.strokeRect(-3.5, -3.5, 7, 7);
        ctx.restore();
      }
      ctx.restore();
    }
    ctx.restore();
  }
  return { draw, form, formGround, active, keys: Object.keys(painters) };
})();
