/* Procedural textures for the walk-in hall: everything is drawn on canvases at load,
   so the page ships no big image files. Game screens and side art use each game's own
   thumbnail from thumbs/<repo>.webp. */

function mk(w, h){ const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function rng(seed){ let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }

// value noise on a small grid, drawn up with smoothing: cheap and good enough for grime
function noiseCanvas(w, h, cells, seed, octaves = 4){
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
      x.font = `${Math.round(cw*0.17)}px Bungee, Impact, sans-serif`; x.fillText(lines[k][0], cw/2, ch*0.3);
      x.fillStyle = b; x.font = `${Math.round(cw*0.19)}px Bungee, Impact, sans-serif`; x.fillText(lines[k][1], cw/2, ch*0.5);
      x.fillStyle = a; x.font = `bold ${Math.round(cw*0.055)}px Rubik, Arial, sans-serif`; x.fillText(lines[k][2], cw/2, ch*0.86);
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

  /* ---------- neon signs ---------- */
  function neon(text, W, H, colour, font, glowOnly){
    const [c, x] = mk(W, H);
    x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = font; x.lineJoin = 'round';
    { let px = parseInt(/(\d+)px/.exec(font)[1], 10); while (x.measureText(text).width > W*0.86 && px > 10) { px -= 4; font = font.replace(/\d+px/, px + 'px'); x.font = font; } }
    const passes = glowOnly ? [[H*0.5, 0.35], [H*0.25, 0.5]] : [[H*0.16, 0.6], [H*0.06, 0.9]];
    for (const [blur, a] of passes) { x.shadowColor = colour; x.shadowBlur = blur; x.strokeStyle = colour; x.globalAlpha = a; x.lineWidth = H*0.06; x.strokeText(text, W/2, H/2); }
    if (!glowOnly) { x.shadowBlur = 0; x.globalAlpha = 1; x.strokeStyle = '#fff2f0'; x.lineWidth = H*0.022; x.strokeText(text, W/2, H/2); }
    return c;
  }
  TX.neonTrocadero = tex(neon('TROCADERO', 1024, 256, '#ff1f2d', '700 170px Rubik, Arial, sans-serif'), { repeat: false });
  TX.neonTrocaderoGlow = tex(neon('TROCADERO', 1024, 256, '#ff1f2d', '700 170px Rubik, Arial, sans-serif', true), { repeat: false });
  {
    const [c, x] = mk(512, 160); x.fillStyle = '#000'; x.fillRect(0, 0, 512, 160);
    x.strokeStyle = '#ff2a3a'; x.shadowColor = '#ff2a3a'; x.shadowBlur = 18; x.lineWidth = 5; x.beginPath(); x.roundRect(14, 14, 484, 132, 22); x.stroke();
    x.drawImage(neon('ARCADE', 512, 160, '#ff2a3a', '700 92px Rubik, Arial, sans-serif'), 0, 0);
    TX.neonArcade = tex(c, { repeat: false });
  }
  {
    const [c, x] = mk(1024, 330); x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 330);
    x.globalCompositeOperation = 'lighter';
    x.drawImage(neon('PLAY ON', 1024, 200, '#28ffe8', '700 140px Rubik, Arial, sans-serif'), 0, 10);
    x.drawImage(neon('★  INSERT COIN  ★', 1024, 120, '#ff2a3a', '700 64px Rubik, Arial, sans-serif'), 0, 200);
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
    const [sc, sx] = mk(256, 256);
    const sg = sx.createLinearGradient(0, 0, 0, 256); sg.addColorStop(0, '#0a1020'); sg.addColorStop(1, '#030306');
    sx.fillStyle = sg; sx.fillRect(0, 0, 256, 256);
    for (let k = 0; k < 5; k++) { sx.fillStyle = 'rgba(255,190,120,0.5)'; sx.beginPath(); sx.arc(30 + k*50, 90 + r()*20, 3, 0, 7); sx.fill(); }
    TX.street = tex(sc, { repeat: false });
    const hz = noiseCanvas(256, 128, 3, 101, 3); const hx = hz.getContext('2d');
    hx.globalCompositeOperation = 'destination-in';
    const hg = hx.createRadialGradient(128, 64, 10, 128, 64, 128); hg.addColorStop(0, 'rgba(0,0,0,1)'); hg.addColorStop(1, 'rgba(0,0,0,0)');
    hx.fillStyle = hg; hx.fillRect(0, 0, 256, 128);
    TX.haze = tex(hz, { srgb: false, repeat: false });
  }

  /* ---------- PRESS START strip ---------- */
  {
    const [c, x] = mk(512, 96);
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '40px "Press Start 2P", monospace';
    x.fillStyle = '#000'; x.globalAlpha = 0.65; x.fillRect(40, 14, 432, 68); x.globalAlpha = 1;
    x.fillStyle = '#ffe14a'; x.fillText('PRESS START', 256, 50);
    TX.pressStart = tex(c, { repeat: false });
  }

  /* ---------- coin door ---------- */
  {
    const [c, x] = mk(256, 384); x.fillStyle = '#5d6064'; x.fillRect(0, 0, 256, 384);
    const g = noiseCanvas(256, 384, 8, 89, 4); x.globalCompositeOperation = 'multiply'; x.drawImage(g, 0, 0); x.globalCompositeOperation = 'source-over';
    x.strokeStyle = '#2a2c2f'; x.lineWidth = 6; x.strokeRect(8, 8, 240, 368);
    x.fillStyle = '#1b1c1e'; x.fillRect(60, 250, 136, 70); // return slot
    x.fillStyle = '#d8d0b0'; x.font = 'bold 26px Rubik, Arial, sans-serif'; x.textAlign = 'center'; x.fillText('£1', 70, 80); x.fillText('£1', 186, 80);
    x.beginPath(); x.arc(128, 210, 12, 0, 7); x.fillStyle = '#2b2b2b'; x.fill();
    TX.coinDoor = tex(c, { repeat: false });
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
  TX.sideArt = (g, i) => {
    const r = rng(1000 + i*97);
    // side panel
    const [sc, sx] = mk(SW, SH);
    sx.fillStyle = '#121012'; sx.fillRect(0, 0, SW, SH);
    const map = tex(sc, { repeat: false });
    // kick panel (front, under the controls)
    const [fc, fx] = mk(256, 320);
    fx.fillStyle = '#131113'; fx.fillRect(0, 0, 256, 320);
    const front = tex(fc, { repeat: false });
    // control panel colour
    const [pc, px] = mk(64, 64); px.fillStyle = '#4a1416'; px.fillRect(0, 0, 64, 64);
    const panel = tex(pc);
    // marquee
    const [mc, mx] = mk(512, 152);
    const marquee = tex(mc, { repeat: false });
    const screen = loader.load(`thumbs/${g.repo}.webp`);
    screen.colorSpace = THREE.SRGBColorSpace; screen.anisotropy = aniso;
    const drawMarquee = (accent) => {
      const bg = mx.createLinearGradient(0, 0, 0, 152); bg.addColorStop(0, '#fff3cf'); bg.addColorStop(1, accent);
      mx.fillStyle = bg; mx.fillRect(0, 0, 512, 152);
      mx.fillStyle = 'rgba(0,0,0,0.85)'; mx.fillRect(0, 0, 512, 10); mx.fillRect(0, 142, 512, 10);
      mx.textAlign = 'center'; mx.textBaseline = 'middle';
      let fs = 64; mx.font = `${fs}px Bungee, Impact, sans-serif`;
      while (mx.measureText(g.title).width > 470 && fs > 22) { fs -= 2; mx.font = `${fs}px Bungee, Impact, sans-serif`; }
      mx.lineJoin = 'round'; mx.lineWidth = fs*0.16; mx.strokeStyle = '#140c0c'; mx.strokeText(g.title, 256, 70);
      mx.fillStyle = '#c4161c'; mx.fillText(g.title, 256, 70);
      mx.font = 'bold 18px Rubik, Arial, sans-serif'; mx.fillStyle = '#1a1010'; mx.fillText(g.genre.toUpperCase(), 256, 122);
      const n = noiseCanvas(512, 152, 6, 500 + i, 3); mx.globalCompositeOperation = 'multiply'; mx.globalAlpha = 0.5; mx.drawImage(n, 0, 0); mx.globalAlpha = 1; mx.globalCompositeOperation = 'source-over';
      marquee.needsUpdate = true;
    };
    drawMarquee('#d9b45a');
    const ready = new Promise(resolve => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        // average colour for lights and accents
        const [ac, ax] = mk(16, 16); ax.drawImage(img, 0, 0, 16, 16);
        const d = ax.getImageData(0, 0, 16, 16).data; let rr = 0, gg = 0, bb = 0;
        for (let k = 0; k < d.length; k += 4) { rr += d[k]; gg += d[k+1]; bb += d[k+2]; }
        const n = d.length/4; rr /= n*255; gg /= n*255; bb /= n*255;
        const col = new THREE.Color().setRGB(rr, gg, bb, THREE.SRGBColorSpace);
        const hsl = {}; col.getHSL(hsl); col.setHSL(hsl.h, Math.min(1, hsl.s*1.6 + 0.15), Math.max(0.35, Math.min(0.6, hsl.l*1.3)));
        const acc = '#' + col.clone().convertLinearToSRGB().getHexString();
        const accent = `hsl(${(hsl.h*360)|0},${Math.min(90, hsl.s*160 + 25)|0}%,45%)`;
        drawMarquee(`hsl(${(hsl.h*360)|0},70%,62%)`);
        // side art: three-tone print of the game's key art, London skyline, distressed
        sx.fillStyle = '#121012'; sx.fillRect(0, 0, SW, SH);
        const [tc, tx] = mk(SW, Math.round(SH*0.62));
        const ar = img.width/img.height, tw = tc.width, th = tc.height;
        const dw = th*ar; tx.drawImage(img, (tw - dw)/2 - dw*0.08, 0, dw, th);
        const td = tx.getImageData(0, 0, tw, th); const p = td.data;
        const cream = [236, 214, 170], ink = [18, 14, 16];
        const ac2 = [Math.round(col.r*255), Math.round(col.g*255), Math.round(col.b*255)];
        const accLin = new THREE.Color(acc); const A = [accLin.r*255, accLin.g*255, accLin.b*255];
        for (let k = 0; k < p.length; k += 4) {
          const l = (p[k]*0.3 + p[k+1]*0.59 + p[k+2]*0.11)/255;
          const t = l < 0.3 ? ink : l < 0.58 ? A : cream;
          p[k] = t[0]; p[k+1] = t[1]; p[k+2] = t[2];
        }
        tx.putImageData(td, 0, 0);
        sx.drawImage(tc, 0, SH*0.18);
        // soft top fade into black, skyline in cream at the bottom
        const fg = sx.createLinearGradient(0, SH*0.16, 0, SH*0.3); fg.addColorStop(0, '#121012'); fg.addColorStop(1, 'rgba(18,16,18,0)');
        sx.fillStyle = fg; sx.fillRect(0, SH*0.16, SW, SH*0.14);
        sx.fillStyle = `rgb(${cream})`; sx.fillRect(0, SH*0.8, SW, SH*0.2);
        skyline(sx, SW, SH*0.2, SH, '#121012', r);
        // a swoosh in the accent colour near the top
        sx.fillStyle = accent; sx.beginPath(); sx.moveTo(0, SH*0.1); sx.bezierCurveTo(SW*0.4, SH*0.05, SW*0.6, SH*0.2, SW, SH*0.13); sx.lineTo(SW, SH*0.17); sx.bezierCurveTo(SW*0.6, SH*0.24, SW*0.4, SH*0.1, 0, SH*0.15); sx.fill();
        distress(sx, SW, SH, r, 140);
        map.needsUpdate = true;
        // kick panel
        fx.fillStyle = '#131113'; fx.fillRect(0, 0, 256, 320);
        fx.fillStyle = `rgb(${cream})`; fx.fillRect(0, 230, 256, 90);
        skyline(fx, 256, 90, 320, '#131113', r);
        fx.fillStyle = accent; fx.fillRect(0, 0, 256, 8);
        distress(fx, 256, 320, r, 50);
        front.needsUpdate = true;
        px.fillStyle = accent; px.fillRect(0, 0, 64, 64); const pn = noiseCanvas(64, 64, 4, 900 + i, 3); px.globalCompositeOperation = 'multiply'; px.drawImage(pn, 0, 0); px.drawImage(pn, 0, 0); px.globalCompositeOperation = 'source-over'; panel.needsUpdate = true;
        resolve(col);
      };
      img.onerror = () => resolve(new THREE.Color(0.5, 0.4, 0.6));
      img.src = `thumbs/${g.repo}.webp`;
    });
    return { map, front, panel, marquee, screen, ready };
  };

  return TX;
}
