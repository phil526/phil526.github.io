/* Physically based surface maps for the arch, drawn per pixel at load:
   London railway-arch brick (English bond, sooty, chipped, recessed mortar) and
   wet clay brick pavers for the floor. Each returns colour, normal and a data map. */

function mk(w, h){ const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }

// tileable value noise: lattice wraps every `period` cells
export function makeNoise(seed){
  const P = new Uint32Array(1024);
  let s = seed >>> 0 || 1;
  for (let i = 0; i < 1024; i++) { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; P[i] = s; }
  const hash = (x, y) => P[(P[x & 1023] + y * 0x9E37) & 1023] / 4294967296;
  const noise = (x, y, period) => {
    const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
    const x0 = ((ix % period) + period) % period, y0 = ((iy % period) + period) % period;
    const x1 = (x0 + 1) % period, y1 = (y0 + 1) % period;
    const ux = fx*fx*(3 - 2*fx), uy = fy*fy*(3 - 2*fy);
    const a = hash(x0, y0), b = hash(x1, y0), c = hash(x0, y1), d = hash(x1, y1);
    return a + (b - a)*ux + (c - a)*uy + (a - b - c + d)*ux*uy;
  };
  const fbm = (x, y, period, oct) => { let v = 0, amp = 0.5, f = 1, n = 0; for (let o = 0; o < oct; o++) { v += noise(x*f, y*f, period*f)*amp; n += amp; amp *= 0.5; f *= 2; } return v / n; };
  return { hash, noise, fbm };
}

const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
const smooth = (a, b, v) => { const t = clamp01((v - a)/(b - a)); return t*t*(3 - 2*t); };

function normalFromHeight(H, S, strength){
  const [c, x] = mk(S, S); const img = x.createImageData(S, S); const d = img.data;
  for (let y = 0; y < S; y++) {
    const yu = ((y - 1 + S) % S)*S, yd = ((y + 1) % S)*S, yr = y*S;
    for (let i = 0; i < S; i++) {
      const l = (i - 1 + S) % S, r = (i + 1) % S;
      const nx = -(H[yr + r] - H[yr + l]) * strength;
      const ny = (H[yd + i] - H[yu + i]) * strength;   // canvas rows run down, texture v runs up
      const inv = 1/Math.sqrt(nx*nx + ny*ny + 1);
      const k = (yr + i)*4;
      d[k] = (nx*inv*0.5 + 0.5)*255; d[k+1] = (ny*inv*0.5 + 0.5)*255; d[k+2] = (inv*0.5 + 0.5)*255; d[k+3] = 255;
    }
  }
  x.putImageData(img, 0, 0); return c;
}

/* Brick: one tile = 8 bricks long x 24 courses (1.8 m x 1.8 m with UK 225 x 75 mm modules).
   English bond: a course of stretchers, then a course of headers. */
export function brickMaps(S, seed){
  const N = makeNoise(seed);
  const H = new Float32Array(S*S);
  const [cc, cx] = mk(S, S); const col = cx.createImageData(S, S); const C = col.data;
  const [rc, rx] = mk(S, S); const rim = rx.createImageData(S, S); const R = rim.data;
  const courses = 24, ch = S / courses, sw = S / 8, hw = sw / 2, mh = S * 0.0034; // mortar half width
  const PAL = [ // sRGB brick faces seen in old London arches: brown, plum, burnt, a few yellow stocks
    [104, 74, 56], [112, 84, 62], [92, 66, 52], [122, 96, 70], [82, 60, 50], [100, 78, 62],
    [130, 104, 76], [74, 54, 46], [108, 70, 52], [118, 92, 70], [88, 66, 56], [116, 80, 58],
  ];
  for (let y = 0; y < S; y++) {
    const row = Math.floor(y / ch), fy = y - row*ch;
    const header = row & 1, w = header ? hw : sw, off = header ? sw*0.25 : 0;
    const perRow = Math.round(S / w);
    for (let x = 0; x < S; x++) {
      let u = x - off; if (u < 0) u += S;
      const cIdx = Math.floor(u / w) % perRow, fx = u - Math.floor(u / w)*w;
      const id = N.hash(cIdx + row*131, row*7 + 3);
      const id2 = N.hash(cIdx*3 + 11, row*13 + 5);
      // distance to the brick edge, eroded by noise so arrises look chipped and worn
      const ex = Math.min(fx, w - fx), ey = Math.min(fy, ch - fy);
      const ero = (N.fbm(x*0.09, y*0.09, S*0.09, 3) - 0.5) * 5.5 + (N.noise(x*0.5, y*0.5, S*0.5) - 0.5)*1.2;
      const edge = Math.min(ex, ey) - mh + ero*0.55 - (id2 < 0.08 ? 3 : 0);
      const grain = N.fbm(x*0.35, y*0.35, S*0.35, 3);
      const pits = N.noise(x*1.3, y*1.3, S*1.3) > 0.86 ? -0.25 : 0;
      const face = smooth(-0.5, 3.2, edge);
      const sand = N.noise(x*0.9, y*0.9, S*0.9);
      const h = face > 0 ? 0.28 + face*(0.62 + grain*0.12 + pits*face) : 0.12 + sand*0.08;
      H[y*S + x] = Math.max(0.1, h);
      // colour
      const p = PAL[Math.floor(id * PAL.length)];
      const flash = 0.9 + 0.16*(fx / w) * (id2 > 0.5 ? 1 : -0.5) + (id2 > 0.5 ? 0 : 0.08); // fire flashing toward one end
      const speck = 0.88 + grain*0.24 + (N.noise(x*2.1, y*2.1, S*2.1) > 0.9 ? -0.2 : 0);
      const soot = 0.62 + 0.5*N.fbm(x*0.008 + 3, y*0.006, S*0.008, 4);
      const damp = smooth(0.6, 0.8, N.fbm(x*0.004 + 9, y*0.012 + 4, S*0.004, 3));
      let r, g, b;
      const mortar = [128, 122, 110];
      const mk2 = 0.62 + sand*0.3;
      const t = face;
      r = (p[0]*flash*speck)*t + mortar[0]*mk2*(1 - t);
      g = (p[1]*flash*speck)*t + mortar[1]*mk2*(1 - t);
      b = (p[2]*flash*speck)*t + mortar[2]*mk2*(1 - t);
      const ao = 0.55 + 0.45*smooth(-2.5, 2.5, edge);
      const efl = (1 - t) * smooth(0.6, 0.78, N.fbm(x*0.02 + 1, y*0.05, S*0.02, 3)) * 0.7; // lime bloom in the joints
      const k = soot * ao * (1 - damp*0.25);
      const i4 = (y*S + x)*4;
      C[i4] = Math.min(255, r*k + efl*120); C[i4+1] = Math.min(255, g*k + efl*115); C[i4+2] = Math.min(255, b*k + efl*105); C[i4+3] = 255;
      const rough = t > 0.5 ? 0.78 + grain*0.12 : 0.95;
      const rr = clamp01(rough - damp*0.4) * 255;
      R[i4] = 255; R[i4+1] = rr; R[i4+2] = 0; R[i4+3] = 255; // ORM layout: G = roughness
    }
  }
  cx.putImageData(col, 0, 0); rx.putImageData(rim, 0, 0);
  return { color: cc, normal: normalFromHeight(H, S, S/1024 * 1.7), rough: rc };
}

/* Floor: clay pavers 200 x 100 mm laid across the aisle in stretcher bond.
   One tile = 1.6 m: 8 pavers across, 16 rows. Each paver sits at its own slight tilt,
   which is what breaks a wet reflection into the shimmering strips you see on a real floor.
   Data map: R = water held (joints, dips), G = dry roughness, B = height. */
export function paverMaps(S, seed){
  // 90-degree herringbone of 200 x 100 mm clay pavers; one tile = 1.6 m = 16 x 16 cells of 100 mm
  const N = makeNoise(seed);
  const H = new Float32Array(S*S);
  const [cc, cx] = mk(S, S); const col = cx.createImageData(S, S); const C = col.data;
  const [dc, dx] = mk(S, S); const dat = dx.createImageData(S, S); const D = dat.data;
  const cell = S/16, gh = S*0.0034;
  const PAL = [[112, 60, 44], [124, 70, 50], [96, 52, 40], [134, 80, 58], [84, 48, 40], [116, 74, 58], [102, 50, 38], [140, 90, 64]];
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    // herringbone: in diagonal bands, bricks alternate horizontal (2x1 cells) and vertical (1x2 cells)
    const gx = x/cell, gy = y/cell;
    const ix = Math.floor(gx), iy = Math.floor(gy);
    const k = ((ix - iy) % 4 + 4) % 4;            // position along the staircase
    let bx0 = ix, by0 = iy, bw = 1, bh = 1;
    if (k === 0) { bw = 2; } else if (k === 1) { bx0 = ix - 1; bw = 2; }   // horizontal pavers
    else if (k === 2) { by0 = iy - 1; bh = 2; } else { bh = 2; }           // vertical pavers
    const fx = (gx - bx0)*cell, fy = (gy - by0)*cell, pw = bw*cell, ph = bh*cell;
    const bid = ((bx0 % 16) + 16) % 16 + (((by0 % 16) + 16) % 16)*17;
    const id = N.hash(bid, 1), id2 = N.hash(bid, 2), id3 = N.hash(bid, 3);
    const ex = Math.min(fx, pw - fx), ey = Math.min(fy, ph - fy);
    const ero = (N.fbm(x*0.07, y*0.07, S*0.07, 3) - 0.5)*6;
    const jit = (id - 0.5)*2.0;
    const corner = Math.hypot(Math.min(fx, pw - fx), Math.min(fy, ph - fy)) < (id3 > 0.8 ? 8 : 3) ? -4 : 0;
    const edge = Math.min(ex, ey) - gh - jit + ero*0.6 + corner;
    const face = smooth(-0.5, 4.5, edge);
    const tx = (id2 - 0.5)*0.9, ty = (id3 - 0.5)*0.9;
    const cxn = fx/pw - 0.5, cyn = fy/ph - 0.5;
    const dish = -(1 - (cxn*cxn*3 + cyn*cyn*3))*0.12*(0.5 + id);
    const grain = N.fbm(x*0.3, y*0.3, S*0.3, 3);
    const h = face > 0 ? 0.35 + face*(0.5 + tx*cxn*0.35 + ty*cyn*0.35 + dish + grain*0.06) : 0.15 + N.noise(x*0.8, y*0.8, S*0.8)*0.06;
    H[y*S + x] = h;
    const p = PAL[Math.floor(id*PAL.length)];
    const worn = 0.85 + grain*0.3;
    const scuff = smooth(0.55, 0.75, N.fbm(x*0.02 + 5, y*0.02 + 2, S*0.02, 4));
    const grime = 0.62 + 0.55*N.fbm(x*0.01 + 7, y*0.01 + 1, S*0.01, 4);
    const sand = 0.8 + N.noise(x*1.1, y*1.1, S*1.1)*0.4;
    const mortar = [96*sand, 86*sand, 72*sand];      // sand-filled joints, not grout
    const t = face;
    const ao = 0.5 + 0.5*smooth(-2, 3, edge);
    let r = (p[0]*worn*(1 + scuff*0.25))*t + mortar[0]*(1 - t);
    let g = (p[1]*worn*(1 + scuff*0.25))*t + mortar[1]*(1 - t);
    let b = (p[2]*worn*(1 + scuff*0.25))*t + mortar[2]*(1 - t);
    const gq = N.hash(Math.floor(x/24) + 400, Math.floor(y/24) + 900);
    if (gq > 0.985) { const gx2 = (Math.floor(x/24) + 0.5)*24, gy2 = (Math.floor(y/24) + 0.5)*24; const gd = Math.hypot(x - gx2, y - gy2); if (gd < 3 + gq*3) { const m = 1 - smooth(1.5, 5, gd); r = r*(1 - m) + 92*m; g = g*(1 - m) + 90*m; b = b*(1 - m) + 86*m; } }
    const kk = grime*ao, i4 = (y*S + x)*4;
    C[i4] = Math.min(255, r*kk); C[i4+1] = Math.min(255, g*kk); C[i4+2] = Math.min(255, b*kk); C[i4+3] = 255;
    const water = clamp01((1 - t)*0.9 + Math.max(0, -dish)*1.4*t);
    D[i4] = water*255; D[i4+1] = clamp01(0.66 + grain*0.2 - scuff*0.25)*255; D[i4+2] = clamp01(h)*255; D[i4+3] = 255;
  }
  cx.putImageData(col, 0, 0); dx.putImageData(dat, 0, 0);
  return { color: cc, normal: normalFromHeight(H, S, S/1024 * 3.2), data: dc };
}

/* Large, soft, non-repeating variation (soot clouds, puddles), sampled in world space. */
export function macroMap(S, seed){
  const N = makeNoise(seed);
  const [c, x] = mk(S, S); const img = x.createImageData(S, S); const d = img.data;
  for (let y = 0; y < S; y++) for (let i = 0; i < S; i++) {
    const k = (y*S + i)*4;
    d[k] = N.fbm(i/S*6, y/S*6, 6, 5)*255;              // R: soot / grime clouds
    d[k+1] = N.fbm(i/S*4 + 11, y/S*4 + 3, 4, 4)*255;   // G: puddles
    d[k+2] = N.fbm(i/S*24 + 5, y/S*24 + 8, 24, 3)*255; // B: fine breakup
    d[k+3] = 255;
  }
  x.putImageData(img, 0, 0); return c;
}
