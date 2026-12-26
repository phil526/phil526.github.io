/* Procedural textures for the walk-in hall: everything is drawn on canvases at load,
   so the page ships no big image files. Game screens and side art use each game's own
   thumbnail from thumbs/<repo>.webp. */

import { brickMaps, paverMaps, macroMap } from './surfaces.js';

function mk(w, h){ const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function rng(seed){ let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }

// value noise on a small grid, drawn up with smoothing: cheap and good enough for grime
// Noise is only ever multiplied over art as grain, so a few variants per size are plenty: cache them, since
// redrawing one for every cabinet panel was a large part of the start-up time.
const noiseCache = new Map();
function noiseCanvas(w, h, cells, seed, octaves = 4){
  const key = `${w}x${h}x${cells}x${octaves}x${seed % 3}`;
  if (!noiseCache.has(key)) noiseCache.set(key, makeNoiseCanvas(w, h, cells, seed % 3 + 1, octaves));
  return noiseCache.get(key);
}
function makeNoiseCanvas(w, h, cells, seed, octaves){
  const [c, x] = mk(w, h);
  const r = rng(seed);
  x.fillStyle = '#808080'; x.fillRect(0, 0, w, h);
  for (let o = 0; o < octaves; o++) {
    const n = cells * (1 << o);
    const [s, sx] = mk(n, Math.max(1, Math.round(n * h / w)));
    const img = sx.createImageData(s.width, s.height);
    for (let i = 0; i < img.data.length; i += 4) { const v = r() * 255; img.data[i] = img.data[i+1] = img.data[i+2] = v; img.data[i+3] = 255; }
    sx.putImageData(img, 0, 0);
    x.globalAlpha = 0.55 / (o + 1);
    x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
    x.drawImage(s, 0, 0, w, h);
  }
  x.globalAlpha = 1;
  return c;
}

export function buildTextures(THREE, renderer){
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const small = !(window.devicePixelRatio > 1.3 && !/Xbox/i.test(navigator.userAgent)) && (navigator.maxTouchPoints > 1 || /Xbox/i.test(navigator.userAgent));
  const tex = (canvas, { srgb = true, repeat = true } = {}) => {
    const t = new THREE.CanvasTexture(canvas);
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    t.anisotropy = aniso;
    return t;
  };
  const TX = {};
  const lowCPU = /Xbox/i.test(navigator.userAgent);

  /* ---------- physically based brick and paver maps ----------
     Drawn pixel by pixel, which took over a second on an iPad, so the repo ships them pre-baked in hall/tex/
     (made with ?hallbake, see README). If a baked file is missing they're drawn here as before. */
  const BAKE = /[?&]hallbake\b/.test(location.search);
  const waits = [];
  const bakedGroup = (name, parts, make, opts) => {
    const texes = parts.map((p, k) => { const t = new THREE.Texture(); Object.assign(t, { anisotropy: aniso }); if (opts[k].srgb !== false) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; });
    const useCanvases = cs => { cs.forEach((c, k) => { texes[k].image = c; texes[k].needsUpdate = true; if (BAKE) (window.__bake = window.__bake || {})[name + parts[k]] = c; }); };
    if (BAKE) { useCanvases(make()); return texes; }
    waits.push(Promise.all(parts.map((p, k) => new Promise((res, rej) => { const im = new Image(); im.decoding = 'async'; im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => res(im)); im.onerror = rej; im.src = `hall/tex/${name}${p}.webp?v=1`; })))
      .then(ims => ims.forEach((im, k) => { texes[k].image = im; texes[k].needsUpdate = true; }))
      .catch(() => useCanvases(make())));
    return texes;
  };
  {
    const S = lowCPU && !BAKE ? 512 : 1024;
    [TX.brickC, TX.brickN, TX.brickR] = bakedGroup('brick', ['C', 'N', 'R'], () => { const b = brickMaps(S, 23); return [b.color, b.normal, b.rough]; }, [{}, { srgb: false }, { srgb: false }]);
    [TX.paverC, TX.paverN, TX.paverD] = bakedGroup('paver', ['C', 'N', 'D'], () => { const p = paverMaps(S, 7); return [p.color, p.normal, p.data]; }, [{}, { srgb: false }, { srgb: false }]);
    [TX.macro] = bakedGroup('macro', [''], () => [macroMap(256, 5)], [{ srgb: false }]);
  }
  TX.ready = () => Promise.all(waits);

  /* ---------- wet chequered floor ---------- */
  {
    const S = 1024, n = 8, ts = S / n;
    const [c, x] = mk(S, S);
    const r = rng(7);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const red = r() < 0.28;
      const v = 0.7 + r() * 0.5;
      x.fillStyle = red ? `rgb(${Math.round(70*v)},${Math.round(22*v)},${Math.round(18*v)})` : `rgb(${Math.round(30*v)},${Math.round(27*v)},${Math.round(26*v)})`;
      x.fillRect(i*ts, j*ts, ts, ts);
    }
    const g = noiseCanvas(S, S, 16, 3, 5);
    x.globalCompositeOperation = 'multiply'; x.globalAlpha = 0.85; x.drawImage(g, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    // grout
    x.strokeStyle = 'rgba(30,26,24,0.95)'; x.lineWidth = 4;
    for (let k = 0; k <= n; k++) { x.beginPath(); x.moveTo(k*ts, 0); x.lineTo(k*ts, S); x.stroke(); x.beginPath(); x.moveTo(0, k*ts); x.lineTo(S, k*ts); x.stroke(); }
    // cracks and chips
    x.strokeStyle = 'rgba(0,0,0,0.6)'; x.lineWidth = 1.2;
    for (let k = 0; k < 26; k++) { let px = r()*S, py = r()*S; x.beginPath(); x.moveTo(px, py); for (let s = 0; s < 6; s++) { px += (r()-0.5)*40; py += (r()-0.5)*40; x.lineTo(px, py); } x.stroke(); }
    TX.floor = tex(c);
    TX.floorStd = TX.floor;

    // wet mask (R) + ripple normals (G,B)
    const W = 512;
    const m = noiseCanvas(W, W, 5, 11, 4);
    const md = m.getContext('2d').getImageData(0, 0, W, W).data;
    const rip = noiseCanvas(W, W, 32, 19, 3);
    const rd = rip.getContext('2d').getImageData(0, 0, W, W).data;
    const [wc, wx] = mk(W, W); const out = wx.createImageData(W, W);
    const [rc, rx] = mk(W, W); const ro = rx.createImageData(W, W);
    for (let y = 0; y < W; y++) for (let x0 = 0; x0 < W; x0++) {
      const i = (y*W + x0)*4;
      const v = md[i] / 255;
      const wet = Math.min(1, Math.max(0, (v - 0.47) * 6));
      const xr = ((x0 + 1) % W), yd = ((y + 1) % W);
      const gx = rd[(y*W + xr)*4] - rd[i], gy = rd[(yd*W + x0)*4] - rd[i];
      out.data[i] = wet * 255; out.data[i+1] = 128 + gx*2.2; out.data[i+2] = 128 + gy*2.2; out.data[i+3] = 255;
      const rough = 0.55 - wet*0.5 + (rd[i]/255 - 0.5)*0.15;
      ro.data[i] = ro.data[i+1] = ro.data[i+2] = Math.max(0, Math.min(255, rough*255)); ro.data[i+3] = 255;
    }
    wx.putImageData(out, 0, 0); rx.putImageData(ro, 0, 0);
    TX.floorWet = tex(wc, { srgb: false });
    TX.floorWetStd = tex(rc, { srgb: false });
  }

  /* ---------- brick wall (2 m x 2 m per repeat) ---------- */
  {
    const S = small ? 512 : 1024, k = S / 1024;
    const [c, x] = mk(S, S); const [rc, rx] = mk(S, S);
    const r = rng(23);
    x.fillStyle = '#3a3532'; x.fillRect(0, 0, S, S);
    rx.fillStyle = '#ffffff'; rx.fillRect(0, 0, S, S);
    const bw = 110*k, bh = 34*k, mortar = 5*k;
    for (let row = 0, y = 0; y < S; row++, y += bh) {
      for (let xx = (row % 2) * -bw/2; xx < S; xx += bw) {
        const h = 8 + r()*14, s = 35 + r()*25, l = 18 + r()*16;
        x.fillStyle = `hsl(${h},${s}%,${l}%)`;
        x.fillRect(xx + mortar/2, y + mortar/2, bw - mortar, bh - mortar);
        if (r() < 0.25) { x.fillStyle = `rgba(0,0,0,${0.2 + r()*0.4})`; x.fillRect(xx + mortar/2, y + mortar/2, bw - mortar, bh - mortar); }
        rx.fillStyle = `rgb(${190 + r()*40|0},${190 + r()*40|0},${190 + r()*40|0})`;
        rx.fillRect(xx + mortar/2, y + mortar/2, bw - mortar, bh - mortar);
      }
    }
    const g = noiseCanvas(S, S, 12, 29, 5);
    x.globalCompositeOperation = 'multiply'; x.drawImage(g, 0, 0); x.drawImage(g, 0, 0);
    x.globalCompositeOperation = 'source-over';
    // soot and damp streaks from the top
    const grd = x.createLinearGradient(0, 0, 0, S); grd.addColorStop(0, 'rgba(0,0,0,0.55)'); grd.addColorStop(0.5, 'rgba(0,0,0,0.1)'); grd.addColorStop(1, 'rgba(0,0,0,0.25)');
    x.fillStyle = grd; x.fillRect(0, 0, S, S);
    for (let s = 0; s < 40; s++) { const xx = r()*S; x.fillStyle = `rgba(10,8,6,${0.1 + r()*0.2})`; x.fillRect(xx, 0, 3 + r()*10, S*(0.2 + r()*0.6)); }
    TX.brick = tex(c);
    TX.brickRough = tex(rc, { srgb: false });
  }

  /* ---------- white Victorian wall tiles ---------- */
  {
    const S = 512; const [c, x] = mk(S, S); const r = rng(31);
    const n = 13, ts = S / n;
    x.fillStyle = '#4a463e'; x.fillRect(0, 0, S, S);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const v = 200 + r()*30; x.fillStyle = `rgb(${v},${v-4},${v-14})`; x.fillRect(i*ts + 2, j*ts + 2, ts - 4, ts - 4); }
    const g = noiseCanvas(S, S, 8, 37, 4); x.globalCompositeOperation = 'multiply'; x.drawImage(g, 0, 0); x.drawImage(g, 0, 0); x.globalCompositeOperation = 'source-over';
    TX.wallTile = tex(c);
  }

  /* ---------- concrete, grime, wear ---------- */
  {
    const c = noiseCanvas(512, 512, 8, 41, 6);
    const x = c.getContext('2d');
    x.globalCompositeOperation = 'multiply'; x.fillStyle = '#6b6966'; x.fillRect(0, 0, 512, 512); x.globalCompositeOperation = 'source-over';
    const r = rng(43); for (let s = 0; s < 30; s++) { x.fillStyle = `rgba(0,0,0,${r()*0.25})`; x.beginPath(); x.arc(r()*512, r()*512, 10 + r()*60, 0, 7); x.fill(); }
    TX.concrete = tex(c);
    TX.grime = tex(noiseCanvas(256, 256, 6, 47, 5));
    TX.wear = tex(noiseCanvas(256, 256, 16, 53, 4), { srgb: false });
  }

  /* ---------- galvanised spiral duct: spangle mottling, a helical lock seam, dust on top ---------- */
  {
    const W = 512, H = 512; const [c, x] = mk(W, H); const [bc, bx] = mk(W, H); const r = rng(67);
    x.fillStyle = '#8e9294'; x.fillRect(0, 0, W, H);
    for (let k = 0; k < 900; k++) { const v = 120 + r()*60 | 0; x.fillStyle = `rgba(${v},${v + 3},${v + 5},0.35)`; x.beginPath(); const px = r()*W, py = r()*H, s2 = 6 + r()*22; x.moveTo(px, py); for (let q = 0; q < 6; q++) x.lineTo(px + (r() - 0.5)*s2*2, py + (r() - 0.5)*s2*2); x.fill(); }
    const g = noiseCanvas(W, H, 6, 69, 4); x.globalCompositeOperation = 'multiply'; x.drawImage(g, 0, 0); x.globalCompositeOperation = 'source-over';
    bx.fillStyle = '#808080'; bx.fillRect(0, 0, W, H);
    // helical seam: 4 turns per texture height, wraps cleanly around u
    for (let k = -1; k < 6; k++) for (const [col, w, off] of [['#3a3c3d', 7, 0], ['#c8cccd', 3, -4]]) {
      x.strokeStyle = col; x.lineWidth = w; x.globalAlpha = col === '#3a3c3d' ? 0.55 : 0.35; x.beginPath(); x.moveTo(0, k*H/4 + off); x.lineTo(W, k*H/4 + H/4 + off); x.stroke();
      bx.strokeStyle = col === '#3a3c3d' ? '#202020' : '#e0e0e0'; bx.lineWidth = w; bx.beginPath(); bx.moveTo(0, k*H/4 + off); bx.lineTo(W, k*H/4 + H/4 + off); bx.stroke();
    }
    x.globalAlpha = 1;
    // dust and soot on the upper half of the tube (u 0.25..0.75 faces up once mapped)
    const dg = x.createLinearGradient(0, 0, W, 0); dg.addColorStop(0, 'rgba(40,32,26,0)'); dg.addColorStop(0.5, 'rgba(40,32,26,0.55)'); dg.addColorStop(1, 'rgba(40,32,26,0)');
    x.fillStyle = dg; x.fillRect(0, 0, W, H);
    TX.ductC = tex(c); TX.ductB = tex(bc, { srgb: false });
  }

  /* ---------- dark wood ---------- */
  {
    const [c, x] = mk(256, 512); const r = rng(59);
    x.fillStyle = '#2a1b11'; x.fillRect(0, 0, 256, 512);
    for (let k = 0; k < 90; k++) { x.strokeStyle = `rgba(${60 + r()*40},${35 + r()*20},${18},${0.15 + r()*0.25})`; x.lineWidth = 1 + r()*2; const xx = r()*256; x.beginPath(); x.moveTo(xx, 0); x.bezierCurveTo(xx + (r()-0.5)*30, 170, xx + (r()-0.5)*30, 340, xx + (r()-0.5)*20, 512); x.stroke(); }
    TX.woodDark = tex(c);
  }

  /* ---------- cardboard ---------- */
  {
    const [c, x] = mk(256, 256); x.fillStyle = '#8a6a43'; x.fillRect(0, 0, 256, 256);
    const g = noiseCanvas(256, 256, 8, 61, 4); x.globalCompositeOperation = 'multiply'; x.drawImage(g, 0, 0); x.globalCompositeOperation = 'source-over';
    x.fillStyle = 'rgba(200,180,120,0.55)'; x.fillRect(0, 110, 256, 30);
    x.fillStyle = 'rgba(40,30,20,0.7)'; x.font = 'bold 22px sans-serif'; x.fillText('THIS WAY UP ↑', 20, 70); x.fillText('FRAGILE', 30, 200);
    TX.cardboard = tex(c);
  }

  /* ---------- posters / flyers atlas (4 x 2) ---------- */
  function posterAtlas(W, H, seed){
    const [c, x] = mk(W, H); const r = rng(seed);
    const cw = W/4, ch = H/2;
    const lines = [
      ['LIVE GAMES', 'TOURNAMENT', 'SAT 14TH · ALL PLAYERS WELCOME'], ['HIGH SCORE', 'NIGHT', 'EVERY FRIDAY · 8PM'],
      ['TROCADERO', 'ARCADE', 'LONDON W1 · OPEN LATE'], ['2 CREDITS', 'FOR £1', 'ASK AT THE COUNTER'],
      ['NEON', 'RIOT', 'LIVE AT THE VAULT'], ['NO FOOD', 'NO DRINKS', 'IN THE ARCADE'],
      ['RETRO', 'ALL-NIGHTER', 'DOORS 10PM'], ['UNDERGROUND', 'GAMING', 'IN LONDON'],
    ];
    const pal = [['#f1e4c3', '#c4161c', '#111'], ['#111', '#ffcc29', '#f3f3f3'], ['#e9dcc0', '#1d3b8f', '#111'], ['#ffd400', '#111', '#c4161c'], ['#1a1a1a', '#ff3d8b', '#f2f2f2'], ['#f6f1e6', '#111', '#c4161c'], ['#2b2f6b', '#ffd34d', '#ffffff'], ['#c4161c', '#111', '#f3e6c8']];
    for (let k = 0; k < 8; k++) {
      const ox = (k % 4) * cw, oy = (1 - Math.floor(k/4)) * ch; // atlas row 0 = bottom in UV terms
      const [bg, a, b] = pal[k];
      x.save(); x.translate(ox, oy);
      // torn edge clip
      x.beginPath(); x.moveTo(8, 10);
      for (let t = 0; t <= 1; t += 0.05) x.lineTo(8 + t*(cw - 16), 8 + r()*8);
      for (let t = 0; t <= 1; t += 0.05) x.lineTo(cw - 8 - r()*8, 8 + t*(ch - 16));
      for (let t = 1; t >= 0; t -= 0.05) x.lineTo(8 + t*(cw - 16), ch - 8 - r()*10);
      for (let t = 1; t >= 0; t -= 0.05) x.lineTo(8 + r()*8, 8 + t*(ch - 16));
      x.closePath(); x.clip();
      x.fillStyle = bg; x.fillRect(0, 0, cw, ch);
      x.fillStyle = a; x.fillRect(0, ch*0.08, cw, ch*0.02);
      x.textAlign = 'center'; x.fillStyle = a;
      const fit = (txt, size, face, max) => { let fs = size; x.font = `${fs}px ${face}`; while (x.measureText(txt).width > max && fs > 8) { fs -= 1; x.font = `${fs}px ${face}`; } };
      fit(lines[k][0], Math.round(cw*0.17), 'Bungee, Impact, sans-serif', cw*0.8); x.fillText(lines[k][0], cw/2, ch*0.3);
      x.fillStyle = b; fit(lines[k][1], Math.round(cw*0.19), 'Bungee, Impact, sans-serif', cw*0.8); x.fillText(lines[k][1], cw/2, ch*0.5);
      x.fillStyle = a; fit(lines[k][2], Math.round(cw*0.055), 'bold Rubik, Arial, sans-serif'.replace('bold ', ''), cw*0.8); x.fillText(lines[k][2], cw/2, ch*0.86);
      // a simple graphic
      x.strokeStyle = b; x.lineWidth = 3; x.beginPath(); x.arc(cw/2, ch*0.67, cw*0.09, 0, 7); x.stroke();
      // age: grime, fold lines, tape
      const g = noiseCanvas(Math.round(cw), Math.round(ch), 6, seed + k, 4);
      x.globalCompositeOperation = 'multiply'; x.globalAlpha = 0.9; x.drawImage(g, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
      x.strokeStyle = 'rgba(0,0,0,0.18)'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, ch/2); x.lineTo(cw, ch/2 + 6); x.stroke();
      x.fillStyle = 'rgba(230,220,190,0.55)'; x.fillRect(cw*0.4, 4, cw*0.2, 18);
      x.restore();
    }
    return c;
  }
  TX.posters = tex(posterAtlas(1024, 768, 71), { repeat: false });
  TX.flyers = tex(posterAtlas(512, 384, 73), { repeat: false });

  /* ---------- graffiti band (two halves, transparent) ---------- */
  {
    const W = small ? 1024 : 2048, H = W/4; const [c, x] = mk(W, H); const r = rng(79);
    const cols = ['#e8e3d6', '#ff2a6d', '#05d9e8', '#f9c80e', '#7bff6b', '#ff6b1a', '#9d4edd'];
    const words = ['TROC', 'LDN', 'W1', 'KAOS', 'ARCADE', 'SKORE', 'ZONE', 'NITE', 'REKT', '1UP'];
    for (let k = 0; k < 16; k++) {
      const px = r()*W, py = H*0.25 + r()*H*0.6, size = H*(0.18 + r()*0.3);
      x.save(); x.translate(px, py); x.rotate((r() - 0.5)*0.4);
      x.font = `${size|0}px Bungee, Impact, sans-serif`;
      const word = words[(r()*words.length)|0];
      x.lineJoin = 'round';
      x.lineWidth = size*0.16; x.strokeStyle = 'rgba(10,10,10,0.85)'; x.strokeText(word, 0, 0);
      x.fillStyle = cols[(r()*cols.length)|0]; x.globalAlpha = 0.75 + r()*0.25; x.fillText(word, 0, 0);
      // drips
      x.globalAlpha = 0.6; for (let d = 0; d < 5; d++) { x.fillRect(r()*size*2, 0, 2 + r()*3, size*(0.2 + r()*0.6)); }
      x.restore();
    }
    // scribble tags
    for (let k = 0; k < 40; k++) {
      x.strokeStyle = cols[(r()*cols.length)|0]; x.globalAlpha = 0.5 + r()*0.4; x.lineWidth = 2 + r()*5;
      let px = r()*W, py = H*0.2 + r()*H*0.7; x.beginPath(); x.moveTo(px, py);
      for (let s = 0; s < 8; s++) { x.quadraticCurveTo(px + (r()-0.5)*80, py + (r()-0.5)*60, px += (r()-0.3)*40, py += (r()-0.5)*30); }
      x.stroke();
    }
    x.globalAlpha = 1;
    // fade at top and bottom so the band melts into the bricks
    x.globalCompositeOperation = 'destination-in';
    const grd = x.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, 'rgba(0,0,0,0)'); grd.addColorStop(0.2, 'rgba(0,0,0,0.85)'); grd.addColorStop(0.85, 'rgba(0,0,0,0.85)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = grd; x.fillRect(0, 0, W, H);
    x.globalCompositeOperation = 'source-over';
    TX.graffiti = tex(c, { repeat: false });
  }

  /* ---------- light: haze cone, floor glow ---------- */
  {
    const [c, x] = mk(64, 256);
    const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.6, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 256);
    const r = rng(83); x.globalCompositeOperation = 'destination-out'; for (let k = 0; k < 14; k++) { x.fillStyle = `rgba(0,0,0,${r()*0.5})`; x.fillRect(r()*64, 0, 2 + r()*6, 256); }
    TX.cone = tex(c, { srgb: false, repeat: false });
    const [gc, gx] = mk(128, 128);
    const rg = gx.createRadialGradient(64, 64, 0, 64, 64, 64); rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(0.4, 'rgba(255,255,255,0.45)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
    gx.fillStyle = rg; gx.fillRect(0, 0, 128, 128);
    TX.glow = tex(gc, { srgb: false, repeat: false });
  }

  /* ---------- neon signs: glass tubes, a hot core fading to coloured edges ---------- */
  function neon(text, W, H, colour, font, glowOnly, core = '#ffb4a8'){
    const [c, x] = mk(W, H);
    x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = font; x.lineJoin = 'round'; x.lineCap = 'round';
    { let px = parseInt(/(\d+)px/.exec(font)[1], 10); while (x.measureText(text).width > W*0.88 && px > 10) { px -= 4; font = font.replace(/\d+px/, px + 'px'); x.font = font; } }
    const px = parseInt(/(\d+)px/.exec(font)[1], 10);
    const tw = Math.max(2, px*0.075);           // tube thickness
    if (glowOnly) {
      x.filter = `blur(${Math.round(H*0.09)}px)`; x.strokeStyle = colour; x.lineWidth = tw*3; x.globalAlpha = 0.9; x.strokeText(text, W/2, H/2);
      x.filter = `blur(${Math.round(H*0.03)}px)`; x.globalAlpha = 0.7; x.lineWidth = tw*1.6; x.strokeText(text, W/2, H/2);
      x.filter = 'none'; x.globalAlpha = 1; return c;
    }
    // the tube itself: coloured glass, then a blurred bright core clipped inside it so the tube looks round
    const [tc, tx] = mk(W, H); tx.textAlign = 'center'; tx.textBaseline = 'middle'; tx.font = font; tx.lineJoin = 'round'; tx.lineCap = 'round';
    tx.strokeStyle = colour; tx.lineWidth = tw; tx.strokeText(text, W/2, H/2);
    tx.globalCompositeOperation = 'source-atop';
    tx.filter = `blur(${Math.max(1, tw*0.28).toFixed(1)}px)`; tx.strokeStyle = core; tx.lineWidth = tw*0.42; tx.strokeText(text, W/2, H/2);
    tx.filter = 'none'; tx.globalCompositeOperation = 'source-over';
    // a soft bloom halo hugging the glass
    x.filter = `blur(${Math.round(tw*1.2)}px)`; x.globalAlpha = 0.35; x.drawImage(tc, 0, 0); x.filter = 'none'; x.globalAlpha = 1;
    x.drawImage(tc, 0, 0);
    return c;
  }
  TX.neonTrocadero = tex(neon('TROCADERO', 1024, 224, '#ff1a2a', '500 168px Rubik, Arial, sans-serif'), { repeat: false });
  TX.neonTrocaderoGlow = tex(neon('TROCADERO', 1024, 224, '#ff1a2a', '500 168px Rubik, Arial, sans-serif', true), { repeat: false });
  {
    const [c, x] = mk(512, 176); x.fillStyle = '#000'; x.fillRect(0, 0, 512, 176);
    // border tube
    const [bc, bx] = mk(512, 176); bx.strokeStyle = '#ff2236'; bx.lineWidth = 6; bx.beginPath(); bx.roundRect(16, 16, 480, 144, 20); bx.stroke();
    bx.globalCompositeOperation = 'source-atop'; bx.filter = 'blur(1.5px)'; bx.strokeStyle = '#ffd6d0'; bx.lineWidth = 2.5; bx.beginPath(); bx.roundRect(16, 16, 480, 144, 20); bx.stroke();
    x.filter = 'blur(7px)'; x.globalAlpha = 0.35; x.drawImage(bc, 0, 0); x.filter = 'none'; x.globalAlpha = 1; x.drawImage(bc, 0, 0);
    x.globalCompositeOperation = 'lighter'; x.drawImage(neon('ARCADE', 512, 176, '#ff2236', '500 100px Rubik, Arial, sans-serif'), 0, 2);
    TX.neonArcade = tex(c, { repeat: false });
  }
  {
    const [c, x] = mk(1024, 330); x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 330);
    x.globalCompositeOperation = 'lighter';
    x.drawImage(neon('PLAY ON', 1024, 200, '#24f2dc', '500 140px Rubik, Arial, sans-serif', false, '#e6fffb'), 0, 10);
    x.drawImage(neon('INSERT COIN', 1024, 120, '#ff2236', '500 72px Rubik, Arial, sans-serif'), 0, 200);
    TX.neonFar = tex(c, { repeat: false });
  }

  /* ---------- back room glow, street, haze ---------- */
  {
    const [c, x] = mk(512, 512);
    const g = x.createRadialGradient(256, 300, 10, 256, 300, 330); g.addColorStop(0, '#b8402a'); g.addColorStop(0.4, '#4a1210'); g.addColorStop(1, '#0a0304');
    x.fillStyle = g; x.fillRect(0, 0, 512, 512);
    const r = rng(97);
    for (let k = 0; k < 9; k++) { const px = r()*512; x.fillStyle = `rgba(0,0,0,${0.3 + r()*0.4})`; x.fillRect(px, 0, 20 + r()*60, 512); }
    x.fillStyle = 'rgba(0,0,0,0.55)'; x.fillRect(0, 380, 512, 132);
    { const [bc, bx] = mk(512, 512); bx.filter = 'blur(6px)'; bx.drawImage(c, 0, 0); TX.backRoom = tex(bc, { repeat: false }); }
    // the view up the steps: a wet road, then the terrace across the street under sodium lamps, night sky above
    const SW = 512, SH = 672; const [sc, sx] = mk(SW, SH);
    const sg = sx.createLinearGradient(0, 0, 0, SH); sg.addColorStop(0, '#05070d'); sg.addColorStop(0.45, '#0e1220'); sg.addColorStop(0.72, '#2a1e1a'); sg.addColorStop(1, '#120c0a');
    sx.fillStyle = sg; sx.fillRect(0, 0, SW, SH);
    const roadY = SH*0.8;  // street level, just above the top step
    // terrace opposite: four bays of London stock brick with sash windows
    for (let b = 0; b < 4; b++) {
      const bx0 = -30 + b*150, top = SH*0.16 + (b % 2)*14;
      sx.fillStyle = ['#1b1512', '#211915', '#1a1411', '#1e1713'][b]; sx.fillRect(bx0, top, 152, roadY - top);
      sx.fillStyle = '#0c0908'; sx.fillRect(bx0, top - 10, 152, 12); // parapet
      for (let fl = 0; fl < 3; fl++) for (let w = 0; w < 2; w++) {
        const wx = bx0 + 28 + w*62, wy = top + 30 + fl*92, lit = r() < 0.4;
        sx.fillStyle = '#060506'; sx.fillRect(wx - 3, wy - 3, 40, 66);
        if (lit) { const lg = sx.createLinearGradient(0, wy, 0, wy + 60); lg.addColorStop(0, '#ffcf8a'); lg.addColorStop(1, '#c9743a'); sx.fillStyle = lg; sx.fillRect(wx, wy, 34, 60);
          if (r() < 0.6) { sx.fillStyle = 'rgba(120,40,30,0.75)'; sx.fillRect(wx, wy, 12, 60); } }
        else { sx.fillStyle = '#121620'; sx.fillRect(wx, wy, 34, 60); }
        sx.fillStyle = '#070606'; sx.fillRect(wx, wy + 29, 34, 3); sx.fillRect(wx + 16, wy, 2, 60);
      }
      // shop front at street level, shutter down on most
      sx.fillStyle = b === 2 ? '#6a4a2a' : '#2a2a2c'; sx.fillRect(bx0 + 10, roadY - 74, 130, 70);
      if (b !== 2) for (let k = 0; k < 14; k++) { sx.fillStyle = 'rgba(0,0,0,0.35)'; sx.fillRect(bx0 + 10, roadY - 74 + k*5, 130, 1.5); }
    }
    // sodium lamp post and its glow
    const lx = SW*0.72; sx.fillStyle = '#050505'; sx.fillRect(lx, SH*0.3, 6, roadY - SH*0.3); sx.fillRect(lx - 30, SH*0.3, 36, 5);
    const lgw = sx.createRadialGradient(lx - 28, SH*0.31, 2, lx - 28, SH*0.31, 150); lgw.addColorStop(0, 'rgba(255,190,110,0.95)'); lgw.addColorStop(0.1, 'rgba(255,150,70,0.45)'); lgw.addColorStop(1, 'rgba(255,120,50,0)');
    sx.globalCompositeOperation = 'lighter'; sx.fillStyle = lgw; sx.fillRect(0, 0, SW, SH); sx.globalCompositeOperation = 'source-over';
    // wet road with streaky reflections of the lamp and windows
    const rg = sx.createLinearGradient(0, roadY, 0, SH); rg.addColorStop(0, '#2a1e16'); rg.addColorStop(1, '#0c0a09'); sx.fillStyle = rg; sx.fillRect(0, roadY, SW, SH - roadY);
    sx.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 40; k++) { const xx = lx - 28 + (r() - 0.5)*30; sx.fillStyle = `rgba(255,150,70,${0.05 + r()*0.12})`; sx.fillRect(xx, roadY + r()*(SH - roadY), 4 + r()*10, 2); }
    sx.globalCompositeOperation = 'source-over';
    // kerb at the top of the steps
    sx.fillStyle = '#3a3532'; sx.fillRect(0, roadY - 2, SW, 5);
    TX.street = tex(sc, { repeat: false });
    const hz = noiseCanvas(256, 128, 3, 101, 3); const hx = hz.getContext('2d');
    hx.globalCompositeOperation = 'destination-in';
    const hg = hx.createRadialGradient(128, 64, 10, 128, 64, 128); hg.addColorStop(0, 'rgba(0,0,0,1)'); hg.addColorStop(1, 'rgba(0,0,0,0)');
    hx.fillStyle = hg; hx.fillRect(0, 0, 256, 128);
    TX.haze = tex(hz, { srgb: false, repeat: false });
  }

  /* ---------- green fire exit sign (running figure, arrow, words) ---------- */
  {
    const [c, x] = mk(512, 192); x.fillStyle = '#0c9a44'; x.fillRect(0, 0, 512, 192);
    x.fillStyle = '#f4fff6';
    // doorway
    x.fillRect(30, 30, 70, 132); x.fillStyle = '#0c9a44'; x.fillRect(40, 40, 50, 122); x.fillStyle = '#f4fff6';
    // running figure
    x.beginPath(); x.arc(150, 52, 13, 0, 7); x.fill();
    x.lineWidth = 16; x.lineCap = 'round'; x.strokeStyle = '#f4fff6';
    x.beginPath(); x.moveTo(140, 72); x.lineTo(126, 112); x.stroke();                 // body
    x.beginPath(); x.moveTo(140, 80); x.lineTo(168, 92); x.lineTo(182, 78); x.stroke(); // front arm
    x.beginPath(); x.moveTo(138, 82); x.lineTo(112, 92); x.stroke();                    // back arm
    x.beginPath(); x.moveTo(126, 112); x.lineTo(150, 130); x.lineTo(146, 160); x.stroke(); // front leg
    x.beginPath(); x.moveTo(126, 112); x.lineTo(106, 140); x.lineTo(84, 142); x.stroke(); // back leg
    // arrow
    x.beginPath(); x.moveTo(206, 84); x.lineTo(250, 84); x.lineTo(250, 66); x.lineTo(282, 96); x.lineTo(250, 126); x.lineTo(250, 108); x.lineTo(206, 108); x.closePath(); x.fill();
    x.font = 'bold 50px Rubik, Arial, sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('FIRE', 300, 70); x.fillText('EXIT', 300, 126);
    TX.exitSign = tex(c, { repeat: false });
  }

  /* ---------- PRESS START strip ---------- */
  {
    const [c, x] = mk(512, 96);
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '40px "Press Start 2P", monospace';
    x.fillStyle = '#000'; x.globalAlpha = 0.65; x.fillRect(40, 14, 432, 68); x.globalAlpha = 1;
    x.fillStyle = '#ffe14a'; x.fillText('PRESS START', 256, 50);
    TX.pressStart = tex(c, { repeat: false });
  }

  /* ---------- coin door: brushed steel plate, two lit coin entries, coin return, lock ---------- */
  {
    const W = 256, H = 384; const [c, x] = mk(W, H); const [ec, ex] = mk(W, H); const r = rng(89);
    x.fillStyle = '#6a6d71'; x.fillRect(0, 0, W, H);
    for (let k = 0; k < 400; k++) { x.strokeStyle = `rgba(${r() < 0.5 ? '255,255,255' : '0,0,0'},${0.03 + r()*0.05})`; x.lineWidth = 1; const yy = r()*H; x.beginPath(); x.moveTo(0, yy); x.lineTo(W, yy + (r() - 0.5)*3); x.stroke(); }
    const g = noiseCanvas(W, H, 8, 91, 4); x.globalCompositeOperation = 'multiply'; x.drawImage(g, 0, 0); x.globalCompositeOperation = 'source-over';
    x.strokeStyle = '#2a2c2f'; x.lineWidth = 8; x.strokeRect(6, 6, W - 12, H - 12);
    x.strokeStyle = 'rgba(255,255,255,0.18)'; x.lineWidth = 2; x.strokeRect(12, 12, W - 24, H - 24);
    ex.fillStyle = '#000'; ex.fillRect(0, 0, W, H);
    for (const cx2 of [90, 166]) {
      // lit coin entry: an orange window with the price, a slot on top
      x.fillStyle = '#1a1b1d'; x.fillRect(cx2 - 22, 62, 44, 84);
      const lg = x.createLinearGradient(0, 80, 0, 140); lg.addColorStop(0, '#ff9a3a'); lg.addColorStop(1, '#e2401c');
      x.fillStyle = lg; x.fillRect(cx2 - 16, 80, 32, 58);
      x.fillStyle = '#2a0d05'; x.font = 'bold 17px Rubik, Arial, sans-serif'; x.textAlign = 'center'; x.fillText('£1', cx2, 116);
      x.fillStyle = '#0a0a0a'; x.fillRect(cx2 - 3, 66, 6, 12);
      ex.fillStyle = lg; ex.fillRect(cx2 - 16, 80, 32, 58); ex.fillStyle = '#3a1206'; ex.font = 'bold 17px Rubik, Arial, sans-serif'; ex.textAlign = 'center'; ex.fillText('£1', cx2, 116);
      // coin reject button
      x.fillStyle = '#2b2c2e'; x.beginPath(); x.arc(cx2, 170, 10, 0, 7); x.fill(); x.fillStyle = '#8a8c90'; x.beginPath(); x.arc(cx2, 170, 6, 0, 7); x.fill();
    }
    x.fillStyle = '#141516'; x.fillRect(70, 270, 116, 56); x.fillStyle = '#050505'; x.fillRect(80, 280, 96, 36); // coin return
    x.beginPath(); x.arc(128, 222, 11, 0, 7); x.fillStyle = '#c9b46a'; x.fill(); x.fillStyle = '#3a3220'; x.fillRect(126, 214, 4, 16); // lock
    TX.coinDoor = tex(c, { repeat: false }); TX.coinDoorE = tex(ec, { repeat: false });
  }

  /* ---------- per-game art: screen, marquee, side panels ---------- */
  const SW = small ? 256 : 384, SH = SW * 2;
  const loader = new THREE.TextureLoader();
  const skyline = (x, w, h, base, col, r) => { // London-ish silhouettes along the bottom edge
    x.fillStyle = col; x.beginPath(); x.moveTo(0, base);
    let px = 0;
    while (px < w) {
      const k = r();
      if (k < 0.12) { // clock tower
        const tw = w*0.07; x.lineTo(px, base - h*0.55); x.lineTo(px + tw/2, base - h*0.75); x.lineTo(px + tw, base - h*0.55); px += tw;
      } else if (k < 0.24) { // dome
        const dw = w*0.16; x.lineTo(px, base - h*0.3); x.arc(px + dw/2, base - h*0.3, dw/2, Math.PI, 0); x.lineTo(px + dw/2 + 2, base - h*0.3); px += dw;
      } else { const bw = w*(0.04 + r()*0.06); const bh = h*(0.12 + r()*0.25); x.lineTo(px, base - bh); x.lineTo(px + bw, base - bh); px += bw; }
    }
    x.lineTo(w, base); x.closePath(); x.fill();
  };
  function distress(x, w, h, r, amount){
    x.save(); x.globalCompositeOperation = 'source-atop';
    for (let k = 0; k < amount; k++) { // chips showing wood
      x.fillStyle = `rgba(${90 + r()*40|0},${60 + r()*20|0},${30},${0.6 + r()*0.4})`;
      x.beginPath(); const px = r()*w, py = r()*h, s = 2 + r()*10*(w/384);
      x.moveTo(px, py); for (let q = 0; q < 5; q++) x.lineTo(px + (r()-0.5)*s*2, py + (r()-0.5)*s*2); x.fill();
    }
    x.strokeStyle = 'rgba(220,210,180,0.18)'; x.lineWidth = 1;
    for (let k = 0; k < amount/2; k++) { x.beginPath(); const px = r()*w, py = r()*h; x.moveTo(px, py); x.lineTo(px + (r()-0.5)*60, py + (r()-0.5)*20); x.stroke(); }
    const g = noiseCanvas(w, h, 8, (r()*1e6)|0, 3); x.globalCompositeOperation = 'multiply'; x.globalAlpha = 0.8; x.drawImage(g, 0, 0); x.globalAlpha = 1;
    x.restore();
  }
  // woodgrain laminate, the other common cabinet finish
  const woodCache = new Map();
  function woodgrain(w, h, seed){ // three boards per size, shared between cabinets
    const key = `${w}x${h}x${seed % 3}`;
    if (!woodCache.has(key)) woodCache.set(key, makeWood(w, h, seed % 3 + 300));
    return woodCache.get(key);
  }
  function makeWood(w, h, seed){
    const [c, x] = mk(w, h); const r = rng(seed);
    x.fillStyle = '#3b2616'; x.fillRect(0, 0, w, h);
    for (let k = 0; k < 140; k++) {
      const xx = r()*w, a = 0.06 + r()*0.18, sh = r() < 0.5 ? '20,10,4' : '96,62,34';
      x.strokeStyle = `rgba(${sh},${a})`; x.lineWidth = 0.6 + r()*2.4;
      x.beginPath(); x.moveTo(xx, 0);
      for (let y = 0; y <= h; y += h/10) x.lineTo(xx + Math.sin(y*0.004 + k)*6*r() + (r() - 0.5)*2, y);
      x.stroke();
    }
    const g = noiseCanvas(w, h, 6, seed + 3, 4); x.globalCompositeOperation = 'multiply'; x.globalAlpha = 0.5; x.drawImage(g, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    return c;
  }
  // scuffs, sun-fade and chipped laminate: what years of feet and bags do to a cabinet
  function wearIt(x, w, h, r, kickZone){
    x.save();
    const g = noiseCanvas(w, h, 6, (r()*1e6)|0, 4); x.globalCompositeOperation = 'multiply'; x.globalAlpha = 0.45; x.drawImage(g, 0, 0);
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    for (let k = 0; k < 60*(w/384); k++) { // fine scratches
      x.strokeStyle = `rgba(230,220,200,${0.04 + r()*0.12})`; x.lineWidth = 0.6 + r();
      const px = r()*w, py = r()*h, l = 8 + r()*50; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (r() - 0.5)*l, py + (r() - 0.5)*l*0.3); x.stroke();
    }
    for (let k = 0; k < 18*(w/384); k++) { // chips through to the board
      x.fillStyle = `rgba(${120 + r()*30|0},${96 + r()*20|0},${70},${0.7})`;
      const px = r() < 0.6 ? (r() < 0.5 ? r()*10 : w - r()*10) : r()*w, py = r()*h, s = 1.5 + r()*5*(w/384);
      x.beginPath(); x.moveTo(px, py); for (let q = 0; q < 5; q++) x.lineTo(px + (r() - 0.5)*s*2, py + (r() - 0.5)*s*2); x.fill();
    }
    if (kickZone) { // shoe scuffs low down
      for (let k = 0; k < 40; k++) { x.fillStyle = `rgba(${r() < 0.5 ? '15,12,10' : '160,150,140'},${0.05 + r()*0.12})`; x.beginPath(); x.ellipse(r()*w, h - r()*h*kickZone, 4 + r()*16, 1 + r()*4, (r() - 0.5)*0.6, 0, 7); x.fill(); }
    }
    x.restore();
  }
  const ARTW = small ? 320 : 512, ARTH = ARTW * 2;
  // cabinets past the first rows draw their art after the reveal, a few at a time, so they don't hold up the start
  const NEAR = 10; let openGate; TX.artGate = new Promise(r => { openGate = r; }); TX.openArtGate = () => openGate();
  TX.sideArt = (g, i) => {
    const r = rng(1000 + i*97);
    const style = [0, 0, 1, 0, 2, 1, 0, 2, 0, 1][i % 10];            // 0 full colour print, 1 black + logo decal, 2 woodgrain + decal
    const trim = [0, 0, 0, 1, 0, 0, 2, 0, 0, 1, 0, 0, 0, 2][i % 14];  // 0 black, 1 red, 2 chrome T-moulding
    const [sc, sx] = mk(ARTW, ARTH);
    const wood = style === 2 ? woodgrain(ARTW, ARTH, 300 + i) : null;
    const base = () => { if (wood) sx.drawImage(wood, 0, 0); else { sx.fillStyle = '#0e0d0f'; sx.fillRect(0, 0, ARTW, ARTH); } };
    base();
    const map = tex(sc, { repeat: false });
    const [fc, fx] = mk(256, 320);
    const front = tex(fc, { repeat: false });
    const drawFront = (final) => {
      if (style === 2) fx.drawImage(woodgrain(256, 320, 700 + i), 0, 0); else { fx.fillStyle = '#121113'; fx.fillRect(0, 0, 256, 320); }
      // speaker grille holes on some fronts
      if (i % 3 === 0) { fx.fillStyle = 'rgba(0,0,0,0.75)'; for (let yy = 0; yy < 4; yy++) for (let xx = 0; xx < 9; xx++) { fx.beginPath(); fx.arc(52 + xx*19, 40 + yy*14, 3.5, 0, 7); fx.fill(); } }
      if (final) wearIt(fx, 256, 320, r, 0.3);
      front.needsUpdate = true;
    };
    drawFront();
    const [pc, px] = mk(512, 256);
    const panel = tex(pc, { repeat: false });
    const [mc, mx] = mk(640, 190);
    const marquee = tex(mc, { repeat: false });
    const screen = new THREE.Texture(); // filled from the same picture as the side art, so it's fetched and decoded once
    screen.colorSpace = THREE.SRGBColorSpace; screen.anisotropy = aniso;
    const fitFont = (ctx, text, max, size, face) => { let fs = size; ctx.font = `${fs}px ${face}`; while (ctx.measureText(text).width > max && fs > 14) { fs -= 2; ctx.font = `${fs}px ${face}`; } return fs; };
    const drawPanel = (accent, img) => {
      // control panel overlay: printed vinyl under the buttons
      px.fillStyle = '#141216'; px.fillRect(0, 0, 512, 256);
      if (img) { px.globalAlpha = 0.28; const ar = img.width/img.height; px.drawImage(img, 256 - 128*ar, 0, 256*ar, 256); px.globalAlpha = 1; const fg = px.createLinearGradient(0, 0, 0, 256); fg.addColorStop(0, 'rgba(10,9,11,0.2)'); fg.addColorStop(1, 'rgba(10,9,11,0.85)'); px.fillStyle = fg; px.fillRect(0, 0, 512, 256); }
      px.fillStyle = accent; px.fillRect(0, 6, 512, 6); px.fillRect(0, 244, 512, 6);
      // rings under the stick and the six buttons (panel x -0.328..0.328 -> 0..512, z -0.171..0.171 -> 256..0)
      const P = (lx, lz) => [(lx + 0.328)/0.656*512, (lz + 0.171)/0.342*256]; // plane lies with v=1 at local -z
      const [jx, jy] = P(-0.17, 0); px.strokeStyle = 'rgba(240,230,210,0.55)'; px.lineWidth = 3; px.beginPath(); px.arc(jx, jy, 34, 0, 7); px.stroke();
      for (const [bxx, bz] of [[0.02, 0.025], [0.075, 0.035], [0.13, 0.035], [0.035, -0.03], [0.09, -0.02], [0.145, -0.02]]) { const [qx, qy] = P(bxx, bz); px.fillStyle = 'rgba(0,0,0,0.55)'; px.beginPath(); px.arc(qx, qy, 17, 0, 7); px.fill(); px.strokeStyle = accent; px.lineWidth = 2; px.stroke(); }
      px.fillStyle = 'rgba(240,232,214,0.85)'; px.textAlign = 'left'; px.font = 'bold 15px Rubik, Arial, sans-serif'; px.fillText('1 PLAYER', 18, 232); px.textAlign = 'right'; px.fillText('PUSH START', 494, 232);
      px.textAlign = 'left'; fitFont(px, g.title.toUpperCase(), 210, 22, 'Bungee, Impact, sans-serif'); px.fillStyle = accent; px.fillText(g.title.toUpperCase(), 18, 40);
      if (img) wearIt(px, 512, 256, r, 0); // wear only on the final draw, not the placeholder
      panel.needsUpdate = true;
    };
    const drawMarquee = (accent, img) => {
      // backlit translucent print: key art behind, the title big and bold
      mx.fillStyle = '#0d0b0c'; mx.fillRect(0, 0, 640, 190);
      if (img) { const ar = img.width/img.height; mx.globalAlpha = 1; mx.filter = 'blur(5px) brightness(0.6) saturate(1.25)'; /* soft, so the art's own logo never doubles our title */ mx.drawImage(img, 0, (190 - 640/ar)/2 - 30, 640, 640/ar); mx.filter = 'none'; mx.globalAlpha = 1; }
      const vg = mx.createLinearGradient(0, 0, 0, 190); vg.addColorStop(0, 'rgba(0,0,0,0.15)'); vg.addColorStop(0.55, 'rgba(0,0,0,0.35)'); vg.addColorStop(1, 'rgba(0,0,0,0.6)');
      mx.fillStyle = vg; mx.fillRect(0, 0, 640, 190);
      mx.textAlign = 'center'; mx.textBaseline = 'middle';
      const fs = fitFont(mx, g.title.toUpperCase(), 580, 78, 'Bungee, Impact, sans-serif');
      mx.lineJoin = 'round'; mx.lineWidth = fs*0.22; mx.strokeStyle = '#0b0809'; mx.strokeText(g.title.toUpperCase(), 320, 92);
      const tg = mx.createLinearGradient(0, 92 - fs/2, 0, 92 + fs/2); tg.addColorStop(0, '#fff6d8'); tg.addColorStop(0.5, accent); tg.addColorStop(1, '#ffffff');
      mx.fillStyle = tg; mx.fillText(g.title.toUpperCase(), 320, 92);
      mx.font = 'bold 17px Rubik, Arial, sans-serif'; mx.fillStyle = 'rgba(255,246,226,0.9)'; mx.fillText(g.genre.toUpperCase(), 320, 160);
      mx.fillStyle = 'rgba(0,0,0,0.9)'; mx.fillRect(0, 0, 640, 6); mx.fillRect(0, 184, 640, 6);
      marquee.needsUpdate = true;
    };
    drawMarquee('#f2c14e', null); drawPanel('#f2c14e', null);
    const ready = new Promise(resolve => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => (i < NEAR ? Promise.resolve() : TX.artGate.then(() => new Promise(r => setTimeout(r, (i - NEAR)*40)))).then(() => {
        screen.image = img; screen.needsUpdate = true;
        // average colour for lights and accents
        const [ac, ax] = mk(16, 16); ax.drawImage(img, 0, 0, 16, 16);
        const d = ax.getImageData(0, 0, 16, 16).data; let rr = 0, gg = 0, bb = 0;
        for (let k = 0; k < d.length; k += 4) { rr += d[k]; gg += d[k+1]; bb += d[k+2]; }
        const n = d.length/4; rr /= n*255; gg /= n*255; bb /= n*255;
        const col = new THREE.Color().setRGB(rr, gg, bb, THREE.SRGBColorSpace);
        const hsl = {}; col.getHSL(hsl); col.setHSL(hsl.h, Math.min(1, hsl.s*1.6 + 0.15), Math.max(0.35, Math.min(0.6, hsl.l*1.3)));
        const accent = `hsl(${(hsl.h*360)|0},${Math.min(92, hsl.s*160 + 35)|0}%,58%)`;
        drawMarquee(accent, img); drawPanel(accent, img);
        base();
        if (style === 0) {
          // full-height printed side art: the key art cropped tall, lightly faded like an old print, black border
          const ar = img.width/img.height, dh = ARTH*0.86, dw = dh*ar;
          sx.save(); sx.beginPath(); sx.rect(ARTW*0.04, ARTH*0.06, ARTW*0.92, ARTH*0.88); sx.clip();
          sx.filter = 'saturate(0.85) contrast(1.08)';
          const focusX = [0.25, 0.5, 0.7][i % 3];
          sx.drawImage(img, ARTW/2 - dw*focusX, ARTH*0.08, dw, dh);
          sx.filter = 'none'; sx.restore();
          const fg = sx.createLinearGradient(0, ARTH*0.06, 0, ARTH*0.3); fg.addColorStop(0, 'rgba(14,13,15,0.95)'); fg.addColorStop(1, 'rgba(14,13,15,0)');
          sx.fillStyle = fg; sx.fillRect(0, ARTH*0.06, ARTW, ARTH*0.24);
          const bg2 = sx.createLinearGradient(0, ARTH*0.7, 0, ARTH*0.94); bg2.addColorStop(0, 'rgba(14,13,15,0)'); bg2.addColorStop(1, 'rgba(14,13,15,0.92)');
          sx.fillStyle = bg2; sx.fillRect(0, ARTH*0.7, ARTW, ARTH*0.24);
          // printed title up the side
          sx.save(); sx.translate(ARTW*0.5, ARTH*0.18); const fs = fitFont(sx, g.title.toUpperCase(), ARTW*0.86, ARTW*0.16, 'Bungee, Impact, sans-serif');
          sx.textAlign = 'center'; sx.textBaseline = 'middle'; sx.lineJoin = 'round'; sx.lineWidth = fs*0.18; sx.strokeStyle = '#0b0809'; sx.strokeText(g.title.toUpperCase(), 0, 0); sx.fillStyle = accent; sx.fillText(g.title.toUpperCase(), 0, 0); sx.restore();
          // sun fade toward the top
          const sf = sx.createLinearGradient(0, 0, 0, ARTH); sf.addColorStop(0, 'rgba(200,190,170,0.10)'); sf.addColorStop(0.5, 'rgba(200,190,170,0.0)');
          sx.fillStyle = sf; sx.fillRect(0, 0, ARTW, ARTH);
        } else {
          // laminate side with a big slanted logo decal and racing stripes in the game's colour
          sx.save(); sx.translate(ARTW*0.5, ARTH*0.66); sx.rotate(-Math.PI/2*0.12);
          sx.fillStyle = accent; for (let k = 0; k < 3; k++) sx.fillRect(-ARTW*0.7, ARTH*0.1 + k*ARTW*0.07, ARTW*1.4, ARTW*0.035);
          const fs = fitFont(sx, g.title.toUpperCase(), ARTW*0.74, ARTW*0.18, 'Bungee, Impact, sans-serif');
          sx.textAlign = 'center'; sx.textBaseline = 'middle'; sx.lineJoin = 'round';
          sx.lineWidth = fs*0.26; sx.strokeStyle = '#f4ead2'; sx.strokeText(g.title.toUpperCase(), 0, 0);
          sx.lineWidth = fs*0.12; sx.strokeStyle = '#0b0809'; sx.strokeText(g.title.toUpperCase(), 0, 0);
          sx.fillStyle = accent; sx.fillText(g.title.toUpperCase(), 0, 0);
          // a cut-out of the key art as a sticker below the logo
          const ar = img.width/img.height, sw2 = ARTW*0.7, sh2 = sw2/ar;
          sx.translate(0, -ARTH*0.16 - sh2/2); sx.fillStyle = '#f4ead2'; sx.fillRect(-sw2/2 - 6, -sh2/2 - 6, sw2 + 12, sh2 + 12); sx.drawImage(img, -sw2/2, -sh2/2, sw2, sh2);
          sx.restore();
        }
        wearIt(sx, ARTW, ARTH, r, 0.12);
        map.needsUpdate = true;
        drawFront(true);
        resolve(col);
      });
      // the hall's own 768 px copies (a third of the download); a game added since falls back to its full thumbnail
      img.onerror = () => { if (img.src.includes('hall/thumbs/')) img.src = `thumbs/${g.repo}.webp`; else resolve(new THREE.Color(0.5, 0.4, 0.6)); };
      img.src = `hall/thumbs/${g.repo}.webp`;
    });
    return { map, front, panel, marquee, screen, ready, trim, style };
  };

  /* ---------- wheat-pasted fly-poster clusters ----------
     Real arches are layered: old posters torn back to the paste, newer gig-style posters slapped over them.
     Each cluster is one 1.0 x 1.1 m sheet: colour (with a torn alpha edge), and a normal map for the paste wrinkles. */
  TX.posterWall = (games, seed) => {
    const W = 640, H = 704, PX = W / 1.0; // px per metre
    const r = rng(seed);
    const [c, x] = mk(W, H);
    const [hc, hx] = mk(W, H);   // height: wrinkles + paper edges
    const map = tex(c, { repeat: false });
    const [nc] = mk(W, H); const normal = tex(nc, { srgb: false, repeat: false });
    const picks = []; for (let k = 0; k < 3; k++) picks.push(games[Math.floor(r()*games.length)]);
    const imgs = new Array(picks.length).fill(null);
    const tornPath = (ctx, w, h, rr, jag) => {
      ctx.beginPath(); ctx.moveTo(0, 0);
      for (let t = 0; t <= 1.0001; t += 0.04) ctx.lineTo(t*w, rr()*jag);
      for (let t = 0; t <= 1.0001; t += 0.04) ctx.lineTo(w - rr()*jag, t*h);
      for (let t = 1; t >= -0.0001; t -= 0.04) ctx.lineTo(t*w, h - rr()*jag);
      for (let t = 1; t >= -0.0001; t -= 0.04) ctx.lineTo(rr()*jag, t*h);
      ctx.closePath();
    };
    // fixed layout so redraws after the art loads land in the same place
    const L = [];
    const rr0 = rng(seed*7 + 1);
    for (let k = 0; k < 4; k++) L.push({ old: true, x: rr0()*W*0.7 - 40, y: rr0()*H*0.6 - 30, w: 0.42*PX, h: 0.59*PX, rot: (rr0() - 0.5)*0.06, hue: Math.floor(rr0()*4), tear: rr0() });
    const slots = [[0.04, 0.03], [0.5, 0.0], [0.24, 0.42]];
    picks.forEach((g, k) => L.push({ game: k, x: slots[k][0]*W + (rr0() - 0.5)*20, y: slots[k][1]*H + rr0()*20, w: 0.42*PX, h: 0.594*PX, rot: (rr0() - 0.5)*0.05, tear: rr0() }));
    const draw = (withNormals) => {
      x.clearRect(0, 0, W, H); hx.fillStyle = '#000'; hx.fillRect(0, 0, W, H);
      const rd = rng(seed*13 + 5);
      // paste-stained backing of torn-off older layers
      for (const p of L) {
        x.save(); x.translate(p.x + p.w/2, p.y + p.h/2); x.rotate(p.rot); x.translate(-p.w/2, -p.h/2);
        hx.save(); hx.translate(p.x + p.w/2, p.y + p.h/2); hx.rotate(p.rot); hx.translate(-p.w/2, -p.h/2);
        tornPath(x, p.w, p.h, rd, 7); x.save(); x.clip();
        if (p.old) {
          const bg = ['#d9cfb8', '#c9b48a', '#9fb3c2', '#d8c2c0'][p.hue];
          x.fillStyle = bg; x.fillRect(0, 0, p.w, p.h);
          x.fillStyle = ['#7a1c18', '#1f2f5a', '#222', '#5a3a12'][p.hue];
          x.font = `${Math.round(p.w*0.16)}px Bungee, Impact, sans-serif`; x.textAlign = 'center';
          x.fillText(['CLUB', 'LIVE', 'RAVE', 'SALE'][p.hue], p.w/2, p.h*0.3); x.fillText(['NIGHT', 'MUSIC', 'ON', 'NOW'][p.hue], p.w/2, p.h*0.48);
          x.fillRect(p.w*0.15, p.h*0.62, p.w*0.7, p.h*0.02);
          // most of it torn away: scrape back to grey paste
          x.globalCompositeOperation = 'destination-out';
          for (let k = 0; k < 7; k++) { x.beginPath(); const cx = rd()*p.w, cy = rd()*p.h, rad = p.w*(0.15 + rd()*0.35);
            for (let a = 0; a < 6.3; a += 0.4) x.lineTo(cx + Math.cos(a)*rad*(0.6 + rd()*0.6), cy + Math.sin(a)*rad*(0.6 + rd()*0.6)); x.fill(); }
          x.globalCompositeOperation = 'source-over';
        } else {
          const g = picks[p.game], img = imgs[p.game];
          x.fillStyle = '#0d0b0c'; x.fillRect(0, 0, p.w, p.h);
          const artH = p.h*0.64;
          if (img) { // cover-crop the 16:9 key art into the portrait panel
            const s = Math.max(p.w / img.width, artH / img.height), dw = img.width*s, dh = img.height*s;
            x.drawImage(img, (p.w - dw)/2, (artH - dh)/2, dw, dh);
            const fade = x.createLinearGradient(0, artH*0.7, 0, artH); fade.addColorStop(0, 'rgba(13,11,12,0)'); fade.addColorStop(1, 'rgba(13,11,12,1)');
            x.fillStyle = fade; x.fillRect(0, artH*0.7, p.w, artH*0.3 + 1);
          }
          x.textAlign = 'center';
          let fs = Math.round(p.w*0.15); x.font = `${fs}px Bungee, Impact, sans-serif`;
          const title = g.title.toUpperCase(); while (x.measureText(title).width > p.w*0.88 && fs > 10) { fs--; x.font = `${fs}px Bungee, Impact, sans-serif`; }
          x.fillStyle = '#f4e9cf'; x.fillText(title, p.w/2, artH + p.h*0.1);
          x.font = `600 ${Math.round(p.w*0.05)}px Rubik, Arial, sans-serif`; x.fillStyle = '#f2c14e';
          x.fillText((g.genre || '').toUpperCase(), p.w/2, artH + p.h*0.17);
          x.fillStyle = 'rgba(244,233,207,0.75)'; x.font = `500 ${Math.round(p.w*0.04)}px Rubik, Arial, sans-serif`;
          x.fillText('NOW PLAYING · TROCADERO ARCADE', p.w/2, artH + p.h*0.27);
          x.fillText('UNDER THE ARCHES · OPEN LATE', p.w/2, artH + p.h*0.32);
          // a torn-off corner on some
          if (p.tear > 0.45) { x.globalCompositeOperation = 'destination-out'; x.beginPath(); const tx = p.tear > 0.7 ? p.w : 0;
            x.moveTo(tx, p.h); x.lineTo(tx + (tx ? -1 : 1)*p.w*(0.25 + rd()*0.2), p.h); for (let t = 0; t < 1; t += 0.1) x.lineTo(tx + (tx ? -1 : 1)*p.w*0.25*(1 - t) + (rd() - 0.5)*10, p.h - p.h*0.22*t); x.lineTo(tx, p.h - p.h*0.25); x.fill(); x.globalCompositeOperation = 'source-over'; }
        }
        x.restore(); x.restore();
        // paper edge ridge + wrinkles in the height map
        tornPath(hx, p.w, p.h, rd, 7); hx.fillStyle = 'rgba(70,70,70,1)'; hx.fill();
        hx.strokeStyle = 'rgba(120,120,120,0.9)'; hx.lineWidth = 3; hx.stroke();
        for (let k = 0; k < 9; k++) { // paste bubbles and creases
          const y0 = rd()*p.h, x0 = rd()*p.w; hx.strokeStyle = `rgba(${150 + rd()*80|0},${150 + rd()*80|0},${150 + rd()*80|0},${0.25 + rd()*0.3})`;
          hx.lineWidth = 2 + rd()*5; hx.beginPath(); hx.moveTo(x0, y0); hx.bezierCurveTo(x0 + rd()*60 - 30, y0 + rd()*60, x0 + rd()*80 - 40, y0 + 40 + rd()*80, x0 + rd()*40 - 20, y0 + 90 + rd()*60); hx.stroke();
        }
        hx.restore();
      }
      // grime, sun fade and drips over everything
      const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(40,30,20,0.25)'); gr.addColorStop(0.6, 'rgba(40,30,20,0)'); gr.addColorStop(1, 'rgba(30,22,14,0.35)');
      x.globalCompositeOperation = 'source-atop'; x.fillStyle = gr; x.fillRect(0, 0, W, H);
      for (let k = 0; k < 26; k++) { x.fillStyle = `rgba(30,24,16,${0.05 + rd()*0.12})`; const dx = rd()*W, dy = rd()*H*0.6; x.fillRect(dx, dy, 1 + rd()*3, 40 + rd()*220); }
      x.globalCompositeOperation = 'source-over';
      // normals from the height map (the layout doesn't change when the art arrives, so only once)
      if (withNormals) {
      const hd = hx.getImageData(0, 0, W, H).data, nctx = nc.getContext('2d'), out = nctx.createImageData(W, H), o = out.data;
      for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
        const k = j*W + i, hL = hd[(j*W + Math.max(i - 1, 0))*4], hR = hd[(j*W + Math.min(i + 1, W - 1))*4];
        const hU = hd[(Math.max(j - 1, 0)*W + i)*4], hD = hd[(Math.min(j + 1, H - 1)*W + i)*4];
        let nx = (hL - hR)/255*2.2, ny = (hD - hU)/255*2.2, nz = 1; const il = 1/Math.hypot(nx, ny, nz);
        o[k*4] = (nx*il*0.5 + 0.5)*255; o[k*4 + 1] = (ny*il*0.5 + 0.5)*255; o[k*4 + 2] = (nz*il*0.5 + 0.5)*255; o[k*4 + 3] = 255;
      }
      nctx.putImageData(out, 0, 0); normal.needsUpdate = true;
      }
      map.needsUpdate = true;
    };
    draw(true);
    const ready = Promise.all(picks.map((g, k) => new Promise(res => { const im = new Image(); im.onload = () => { imgs[k] = im; res(); }; im.onerror = () => { if (im.src.includes('hall/thumbs/')) im.src = `thumbs/${g.repo}.webp`; else res(); }; im.src = `hall/thumbs/${g.repo}.webp`; })))
      .then(() => draw(false));
    return { map, normal, ready };
  };

  return TX;
}
