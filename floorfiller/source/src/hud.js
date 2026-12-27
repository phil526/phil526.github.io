// The DJ's eyes: scrolling three-band waveforms with the beat grid (top of the screen), and the players' own
// screens and jog displays on the 3D gear. Waveforms are drawn in real seconds at the current pitch, so two
// records at different tempos visibly drift apart, and line up when they're matched.
const FONT = '"Barlow Condensed", "Arial Narrow", sans-serif';
const MONO = '"IBM Plex Mono", ui-monospace, monospace';
const DECK_COL = ['#3fb6ff', '#ff4f6d'];

function fmtTime(s) { s = Math.max(0, s); const m = Math.floor(s / 60), r = Math.floor(s % 60); return `${m}:${String(r).padStart(2, '0')}`; }
function wrap(x, m) { return ((x % m) + m) % m; }

// overview images are drawn once per track
const overviewCache = new Map();
function overview(meta, w, h) {
  const key = meta.id + ':' + w + 'x' + h;
  if (overviewCache.has(key)) return overviewCache.get(key);
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  const { low, mid, high } = meta.wave, n = low.length;
  for (let x = 0; x < w; x++) {
    const i0 = Math.floor(x / w * n), i1 = Math.max(i0 + 1, Math.floor((x + 1) / w * n));
    let l = 0, m = 0, hh = 0; for (let i = i0; i < i1; i++) { l = Math.max(l, low[i]); m = Math.max(m, mid[i]); hh = Math.max(hh, high[i]); }
    const y = h / 2;
    g.fillStyle = '#1d4f9a'; const L = l / 255 * h * 0.5; g.fillRect(x, y - L, 1, L * 2);
    g.fillStyle = '#e0a03a'; const M = m / 255 * h * 0.42; g.fillRect(x, y - M, 1, M * 2);
    g.fillStyle = '#f4efe6'; const H = hh / 255 * h * 0.3; g.fillRect(x, y - H, 1, H * 2);
  }
  overviewCache.set(key, c); return c;
}

export function drawWave(g, deck, x, y, w, h, secs = 6, opts = {}) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = '#060607'; g.fillRect(x, y, w, h);
  const d = deck.data;
  if (!d) { g.fillStyle = '#3a3c42'; g.font = `600 ${Math.round(h * 0.32)}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(opts.empty || 'NO TRACK LOADED', x + w / 2, y + h / 2); g.restore(); return; }
  const rate = 1 + deck.pitch, sr = d.sr, pos = deck.heardPos();
  const hop = d.wave.hop, n = d.wave.low.length;
  const spp = secs * sr * rate / w;       // source samples per pixel
  const cx = x + w * 0.5, mid = y + h / 2;
  // loop region
  if (deck.loop.on) { const a = cx + (deck.loop.a - pos) / spp, b = cx + (deck.loop.b - pos) / spp; g.fillStyle = 'rgba(255,176,32,0.16)'; g.fillRect(a, y, b - a, h); }
  const step = opts.step || 1;
  for (let px = 0; px < w; px += step) {
    const s0 = pos + (px - w * 0.5) * spp, s1 = s0 + spp * step;
    if (s1 < 0 || s0 > d.length) continue;
    const i0 = Math.max(0, Math.floor(s0 / hop)), i1 = Math.min(n, Math.max(i0 + 1, Math.ceil(s1 / hop)));
    let l = 0, m = 0, hh = 0; for (let i = i0; i < i1; i++) { const a = d.wave.low[i], b = d.wave.mid[i], c = d.wave.high[i]; if (a > l) l = a; if (b > m) m = b; if (c > hh) hh = c; }
    const past = px < w * 0.5;
    const L = Math.pow(l / 255, 1.4) * h * 0.42, M = Math.pow(m / 255, 1.1) * h * 0.34, H = (hh / 255) * h * 0.25;
    g.fillStyle = past ? '#12284c' : '#1f55b0'; g.fillRect(x + px, mid - L, step, L * 2);
    g.fillStyle = past ? '#7a5620' : '#f0a93a'; g.fillRect(x + px, mid - M, step, M * 2);
    g.fillStyle = past ? '#8a8780' : '#fbf6ec'; g.fillRect(x + px, mid - H, step, H * 2);
  }
  // beat grid
  const spb = d.spb; const b0 = Math.floor((pos - w * 0.5 * spp) / spb), b1 = Math.ceil((pos + w * 0.5 * spp) / spb);
  for (let b = b0; b <= b1; b++) {
    if (b < 0) continue;
    const gx = cx + (b * spb - pos) / spp;
    const bar = b % 4 === 0, phrase = b % 64 === 0;
    g.fillStyle = phrase ? 'rgba(255,60,60,0.95)' : bar ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.18)';
    g.fillRect(gx - (phrase ? 1 : 0.5), y, phrase ? 2 : 1, bar ? h : h * 0.18);
    if (bar && !phrase) g.fillRect(gx - 0.5, y + h * 0.82, 1, h * 0.18);
  }
  // hot cues and cue point
  deck.hot.forEach((hc, i) => { if (hc == null) return; const hx = cx + (hc - pos) / spp; g.fillStyle = ['#ff2a5a', '#2ad1ff', '#7dff3a', '#ffa21a', '#b05cff', '#ff5fd2', '#21f0b8', '#ffe03a']; g.fillRect(hx - 1, y, 2, h); g.font = `700 ${Math.round(h * 0.22)}px ${FONT}`; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText('ABCDEFGH'[i], hx + 3, y + 2); });
  const cxp = cx + (deck.cue - pos) / spp; g.fillStyle = '#ff8a00'; g.beginPath(); g.moveTo(cxp - 5, y); g.lineTo(cxp + 5, y); g.lineTo(cxp, y + 7); g.fill();
  // playhead
  g.fillStyle = '#ffffff'; g.fillRect(cx - 1, y, 2, h);
  g.restore();
}

export function drawOverview(g, deck, x, y, w, h) {
  const d = deck.data; g.fillStyle = '#060607'; g.fillRect(x, y, w, h);
  if (!d) return;
  // section bands
  const secCol = { Intro: '#203040', Groove: '#253a28', Build: '#4a3a18', Breakdown: '#2a2440', Drop: '#4a1a1e', Outro: '#203040' };
  for (const s of d.sections) { g.fillStyle = secCol[s.name] || '#222'; g.fillRect(x + s.start / d.bars * w, y + h - 3, s.bars / d.bars * w, 3); }
  g.drawImage(overview(d, Math.max(8, Math.round(w)), Math.max(8, Math.round(h - 4))), x, y, w, h - 4);
  const p = deck.heardPos() / d.length;
  g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(x, y, w * p, h - 4);
  g.fillStyle = '#fff'; g.fillRect(x + w * p - 1, y, 2, h);
  deck.hot.forEach((hc, i) => { if (hc == null) return; g.fillStyle = ['#ff2a5a', '#2ad1ff', '#7dff3a', '#ffa21a', '#b05cff', '#ff5fd2', '#21f0b8', '#ffe03a']; g.fillRect(x + hc / d.length * w - 1, y, 2, h); });
}

// ---------------------------------------------------------------- top-of-screen HUD
export class Hud {
  constructor(canvas) { this.c = canvas; this.g = canvas.getContext('2d'); }
  resize(w, h, dpr) { this.c.width = Math.round(w * dpr); this.c.height = Math.round(h * dpr); this.c.style.width = w + 'px'; this.c.style.height = h + 'px'; this.dpr = dpr; this.w = w; this.h = h; }
  draw(state) {
    const g = this.g, dpr = this.dpr, W = this.w, H = this.h;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    const { decks, session, layout, geo } = state;
    const bandH = layout.waveH;
    const pad = geo.pad;
    // backing strip
    const grd = g.createLinearGradient(0, 0, 0, bandH + 24); grd.addColorStop(0, 'rgba(0,0,0,0.86)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd; g.fillRect(0, 0, W, bandH + 24);
    const infoW = geo.infoW, wx = geo.wx, ww = W - wx * 2, rowH = geo.rowH;
    decks.forEach((d, i) => {
      const yy = geo.top + pad + i * (rowH + pad);
      const ovH = Math.max(6, Math.round(rowH * 0.2));
      drawWave(g, d, wx, yy, ww, rowH - ovH - 1, 7, { step: W > 1400 ? 1 : 2, empty: i === 0 ? 'DECK 1 — open the crate to load a record' : 'DECK 2 — open the crate to load a record' });
      drawOverview(g, d, wx, yy + rowH - ovH, ww, ovH);
      g.strokeStyle = DECK_COL[i]; g.globalAlpha = 0.6; g.lineWidth = 1; g.strokeRect(wx + 0.5, yy + 0.5, ww - 1, rowH - 1); g.globalAlpha = 1;
      // deck info: left for deck 1, right for deck 2
      const ix = i === 0 ? pad + geo.sf : W - pad - infoW - geo.sf;
      this.deckInfo(g, d, ix, yy, infoW, rowH, i, session);
    });
    // phase meter between the waveforms when both play
    if (session && session.phaseView != null) {
      // phase meter like a CDJ's: each segment is about 10 ms, centre green when the beats sit together
      const sv = session.phaseView, mx = W / 2, my = geo.top + pad + rowH + pad / 2;
      const n = 9, sw = Math.max(10, Math.round(W * 0.012)), sh = Math.max(4, pad * 0.9), gap = 3;
      const off = Math.max(-4, Math.min(4, Math.round(sv / 10)));
      g.fillStyle = 'rgba(0,0,0,0.85)'; g.fillRect(mx - (n * (sw + gap)) / 2 - 4, my - sh / 2 - 3, n * (sw + gap) + 8, sh + 6);
      for (let k = 0; k < n; k++) {
        const rel = k - 4, x = mx - (n * (sw + gap)) / 2 + k * (sw + gap) + gap / 2;
        const on = off === 0 ? rel === 0 : (off > 0 ? rel > 0 && rel <= off : rel < 0 && rel >= off);
        g.fillStyle = on ? (Math.abs(off) <= 1 ? '#40ff80' : Math.abs(off) <= 3 ? '#ffb020' : '#ff3040') : (rel === 0 ? '#1d3a26' : '#222');
        g.fillRect(x, my - sh / 2, sw, sh);
      }
    }
  }
  deckInfo(g, d, x, y, w, h, i, session) {
    g.fillStyle = 'rgba(8,8,10,0.75)'; g.fillRect(x, y, w, h);
    g.fillStyle = DECK_COL[i]; g.fillRect(i === 0 ? x : x + w - 3, y, 3, h);
    const al = i === 0 ? 'left' : 'right', tx = i === 0 ? x + 10 : x + w - 10;
    g.textAlign = al; g.textBaseline = 'top';
    if (!d.data) { g.fillStyle = '#6b6e76'; g.font = `600 ${Math.round(h * 0.22)}px ${FONT}`; g.fillText(`DECK ${i + 1}`, tx, y + 6); return; }
    const t = d.track;
    g.fillStyle = '#f4f4f4'; g.font = `700 ${Math.round(h * 0.3)}px ${FONT}`;
    g.fillText(fit(g, t.title.toUpperCase(), w - 20), tx, y + h * 0.07);
    g.fillStyle = '#8f939c'; g.font = `500 ${Math.round(h * 0.2)}px ${FONT}`;
    g.fillText(fit(g, t.artist, w - 20), tx, y + h * 0.42);
    const pc = (d.pitch >= 0 ? '+' : '') + (d.pitch * 100).toFixed(1) + '%';
    const parts = [[d.bpm().toFixed(1), '#fff'], [t.camelot, '#fff'], [pc, Math.abs(d.pitch) < 0.0005 ? '#8f939c' : '#ffb020'], ['-' + fmtTime(d.secLeft()), d.secLeft() < 30 ? '#ff4050' : '#8f939c']];
    g.font = `600 ${Math.round(h * 0.2)}px ${MONO}`;
    const seq = i === 0 ? parts : parts.slice().reverse();
    let cx = tx; const gap = Math.round(h * 0.22);
    for (const [txt, col] of seq) { g.fillStyle = col; g.fillText(txt, cx, y + h * 0.7); cx += (i === 0 ? 1 : -1) * (g.measureText(txt).width + gap); }
    if (d.secLeft() < 30 && d.playing) { g.fillStyle = (performance.now() % 600 < 300) ? '#ff3040' : 'transparent'; g.fillRect(i === 0 ? x + w - 8 : x + 4, y + 4, 4, h - 8); }
  }
}
function fit(g, s, w) { if (g.measureText(s).width <= w) return s; while (s.length > 3 && g.measureText(s + '…').width > w) s = s.slice(0, -1); return s + '…'; }

// ---------------------------------------------------------------- the players' own screens
export function drawPlayerScreen(scr, deck, i, master) {
  const g = scr.ctx, W = scr.w, H = scr.h;
  g.fillStyle = '#050608'; g.fillRect(0, 0, W, H);
  const d = deck.data;
  g.textBaseline = 'top';
  if (!d) {
    g.fillStyle = '#2b2e34'; g.font = `700 64px ${FONT}`; g.textAlign = 'center'; g.fillText('NO TRACK', W / 2, H * 0.36);
    g.font = `500 32px ${FONT}`; g.fillStyle = '#4a4e56'; g.fillText('OPEN THE CRATE TO LOAD', W / 2, H * 0.52);
    scr.tex.needsUpdate = true; return;
  }
  const t = deck.track;
  g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = `700 54px ${FONT}`; g.fillText(t.title.toUpperCase().slice(0, 28), 24, 18);
  g.fillStyle = '#9aa0aa'; g.font = `500 36px ${FONT}`; g.fillText(t.artist, 24, 78);
  // big numbers
  g.textAlign = 'right'; g.fillStyle = '#fff'; g.font = `600 70px ${MONO}`; g.fillText(deck.bpm().toFixed(1), W - 24, 14);
  g.font = `500 30px ${MONO}`; g.fillStyle = Math.abs(deck.pitch) < 0.0005 ? '#9aa0aa' : '#ffb020'; g.fillText(`${deck.pitch >= 0 ? '+' : ''}${(deck.pitch * 100).toFixed(2)}%`, W - 24, 92);
  g.textAlign = 'left'; g.fillStyle = '#7dff9a'; g.font = `600 38px ${MONO}`; g.fillText(t.camelot + '  ' + t.keyName, 24, 128);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = `600 44px ${MONO}`;
  g.fillText('-' + fmtTime(deck.secLeft()), W * 0.5, 124);
  // beat / phrase counter
  const beat = deck.heardPos() / d.spb, bar = Math.floor(beat / 4);
  const ph = Math.floor(wrap(bar, 16)) + 1, bt = Math.floor(wrap(beat, 4)) + 1;
  g.textAlign = 'right'; g.fillStyle = '#ffb020'; g.font = `600 38px ${MONO}`; g.fillText(`${String(ph).padStart(2, '0')}.${bt}`, W - 24, 128);
  if (master) { g.fillStyle = '#3aa8ff'; g.font = `700 30px ${FONT}`; g.textAlign = 'left'; g.fillText('MASTER', W * 0.62 - 120, 132); }
  drawWave(g, deck, 0, 184, W, H - 184 - 92, 5, { step: 3 });
  drawOverview(g, deck, 0, H - 86, W, 86);
  // last 30 seconds: the screen edge and the time flash red, like the real thing
  if (deck.playing && deck.secLeft() < 30 && (performance.now() % 1000) < 500) { g.strokeStyle = '#ff2030'; g.lineWidth = 10; g.strokeRect(5, 5, W - 10, H - 10); }
  scr.tex.needsUpdate = true;
}
export function drawJog(c, tex, deck, angle) {
  const g = c.getContext('2d'), s = c.width;
  g.fillStyle = '#05070a'; g.beginPath(); g.arc(s / 2, s / 2, s / 2, 0, Math.PI * 2); g.fill();
  if (deck.data) {
    // position ring: one turn per 1.8 s at normal speed, like a real record
    for (let k = 0; k < 60; k++) {
      const a = k / 60 * Math.PI * 2 - Math.PI / 2;
      g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(s / 2 + Math.cos(a) * s * 0.42 - 3, s / 2 + Math.sin(a) * s * 0.42 - 3, 6, 6);
    }
    const a = angle - Math.PI / 2;
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(s / 2 + Math.cos(a) * s * 0.42, s / 2 + Math.sin(a) * s * 0.42, 9, 0, Math.PI * 2); g.fill();
    const p = deck.heardPos() / deck.data.length;
    g.strokeStyle = deck.playing ? '#3aa8ff' : '#ff8a00'; g.lineWidth = 10; g.beginPath(); g.arc(s / 2, s / 2, s * 0.34, -Math.PI / 2, -Math.PI / 2 + p * Math.PI * 2); g.stroke();
    g.fillStyle = '#fff'; g.font = `600 44px ${MONO}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(deck.bpm().toFixed(1), s / 2, s / 2);
  }
  tex.needsUpdate = true;
}

// the mixer's little beat FX display: effect, beat length, which channel, on/off
export function drawFxScreen(scr, fx, bpm) {
  const g = scr.ctx, W = scr.w, H = scr.h;
  g.fillStyle = '#04080a'; g.fillRect(0, 0, W, H);
  g.textBaseline = 'middle'; g.textAlign = 'left';
  g.fillStyle = fx.on ? '#40ffd0' : '#3c8a78'; g.font = `700 ${Math.round(H * 0.36)}px "Barlow Condensed", "Arial Narrow", sans-serif`;
  g.fillText(fx.type.toUpperCase(), W * 0.06, H * 0.3);
  const b = { 0.5: '1/2', 0.75: '3/4', 1: '1', 2: '2' }[fx.beats] || fx.beats;
  g.textAlign = 'right'; g.fillStyle = '#e8f4f0'; g.fillText(b, W * 0.94, H * 0.3);
  g.font = `600 ${Math.round(H * 0.24)}px "IBM Plex Mono", monospace`; g.textAlign = 'left'; g.fillStyle = '#9fb8b0';
  g.fillText(`CH ${fx.target === 'A' ? '1' : fx.target === 'B' ? '2' : 'MST'}`, W * 0.06, H * 0.74);
  g.textAlign = 'right'; g.fillText(bpm ? `${Math.round(bpm * 10) / 10}` : '---', W * 0.94, H * 0.74);
  if (fx.on) { g.strokeStyle = '#40ffd0'; g.lineWidth = H * 0.05; g.strokeRect(2, 2, W - 4, H - 4); }
  scr.tex.needsUpdate = true;
}
