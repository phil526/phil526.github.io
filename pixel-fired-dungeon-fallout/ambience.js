/* Animated details for the six battle paintings. All measurements refer to the
   960 × 540 composition, including the places where light strikes the floor. */
const Ambience = (() => {
  const { sin, cos, PI, round, floor, abs, max, min } = Math;
  const tau = PI * 2;
  const frac = (x) => x - floor(x);
  const pulse = (t) => (1 + sin(t)) * 0.5;
  const bell = (f) => sin(PI * f);
  const sprites = new Map();
  let ctx,
    drawn = false;

  // Cache the soft falloff once per tint. Hard edges (sparks, flame tips,
  // reflected light and waterfalls) are always stepped on the native grid.
  function halo(x, y, w, h, color, alpha) {
    if (alpha < 0.006) return;
    let c = sprites.get(color);
    if (!c) {
      c = document.createElement('canvas');
      c.width = c.height = 96;
      const brush = c.getContext('2d'),
        gradient = brush.createRadialGradient(48, 48, 0, 48, 48, 48);
      gradient.addColorStop(0, color);
      gradient.addColorStop(0.24, color + 'c4');
      gradient.addColorStop(0.52, color + '57');
      gradient.addColorStop(0.8, color + '17');
      gradient.addColorStop(1, color + '00');
      brush.fillStyle = gradient;
      brush.fillRect(0, 0, 96, 96);
      sprites.set(color, c);
    }
    ctx.globalAlpha = alpha;
    ctx.drawImage(c, x - w, y - h, 2 * w, 2 * h);
  }
  function dot(x, y, w, h, color, alpha) {
    if (alpha < 0.006) return;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.fillRect(round(x), round(y), w, h);
  }
  function glint(x, y, r, color, alpha) {
    if (alpha < 0.02) return;
    const d = round(r);
    dot(x - d, y, 2 * d + 1, 1, color, alpha * 0.68);
    dot(x, y - d, 1, 2 * d + 1, color, alpha * 0.68);
    dot(x, y, 1, 1, '#fffefa', alpha);
    halo(x, y, 3 * r, 3 * r, color, alpha * 0.46);
  }
  function beam(x, y, X, Y, width, color, alpha) {
    // Fan out from the opening in the canopy or the nearest high window.
    const g = ctx.createLinearGradient(x, y, X, Y);
    g.addColorStop(0, color + '00');
    g.addColorStop(0.17, color + 'dc');
    g.addColorStop(0.53, color);
    g.addColorStop(1, color + '00');
    ctx.globalAlpha = alpha;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x - width * 0.24, y);
    ctx.lineTo(x + width * 0.24, y);
    ctx.lineTo(X + width, Y);
    ctx.lineTo(X - width, Y);
    ctx.closePath();
    ctx.fill();
  }
  // Alternating folds of light, bounded by the embroidered edges of a banner.
  function pennant(t, points, tint) {
    const [a, b, c, d, e, f, g, h] = points;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(a, b);
    ctx.lineTo(c, d);
    ctx.lineTo(e, f);
    ctx.lineTo(g, h);
    ctx.clip();
    const shift = sin(t * 1.48 + a) * 0.16 + cos(t * 2.41 + b) * 0.09;
    const x = a + (c - a) * shift;
    const folds = ctx.createLinearGradient(x, b, x + c - a, b + (c - a) * 0.11 * sin(t * 1.73 + b));
    folds.addColorStop(0, '#24102100');
    folds.addColorStop(0.18, '#251328');
    folds.addColorStop(0.32, tint);
    folds.addColorStop(0.56, '#26163216');
    folds.addColorStop(0.68, '#251735');
    folds.addColorStop(0.87, tint);
    folds.addColorStop(1, '#26132900');
    ctx.globalAlpha = 0.095;
    ctx.fillStyle = folds;
    ctx.fillRect(a - 6, b - 12, c - a + 14, f - b + 20);
    ctx.restore();
  }
  function haze(t, x, y, w, h, color, alpha) {
    for (let i = 0; i < 6; i++) {
      const f = frac(i * 0.38196 + t * (0.033 - 0.003 * (i % 3)));
      const k = bell(f);
      halo(
        x + w * (f - 0.5),
        y + sin(i * 19 + t * 0.8) * h * 0.24,
        w * (0.2 + 0.06 * (i % 3)),
        h * (0.7 + 0.24 * (i % 3)),
        color,
        alpha * k,
      );
    }
  }
  function stars(t, points, color) {
    for (let i = 0; i < points.length; i += 2) {
      const fade = pulse(t * (1.2 + (i % 5) * 0.28) + i * 7.348) ** 4;
      if (fade > 0.05) glint(points[i], points[i + 1], 1 + 3 * fade, color, fade * 0.87);
    }
  }
  function flock(t, x, y, span, period, count, shade) {
    // Each bird follows its own small glide and alternates flapping and coasting.
    const f = frac(t / period);
    for (let i = 0; i < count; i++) {
      const k = f - i * 0.021;
      if (k <= 0 || k >= 0.91) continue;
      const X = round(x + k * span),
        Y = round(y + 7 * sin(6 * k) + 2 * sin(t * 0.88 + i) + i * (i % 2 ? 3 : -2));
      const alpha = 0.74 * min(1, k * 9, (0.91 - k) * 14);
      const tilt = sin(t * 2.5 + i * 1.3) > 0.42 ? -1 : round(2 * sin(t * (11 + i * 0.28) + i));
      dot(X - 1, Y, 3, 1, shade, alpha);
      for (const side of [-1, 1]) {
        dot(X + side * 2, Y + round(tilt * 0.5), 1, 1, shade, alpha);
        dot(X + side * 3, Y + tilt, 1, 1, shade, alpha * 0.8);
        if (!i || i === 2) dot(X + side * 4, Y + tilt, 1, 1, shade, alpha * 0.66);
      }
    }
  }
  function butterfly(t, x, y, w, h, tint) {
    const cx = round(x + w * sin(t * 0.83) + 6 * cos(t * 1.7)),
      cy = round(y - h * cos(t * 0.63) - 5 * sin(t * 2.6));
    const beat = sin(t * 19.2),
      wing = round(1.5 + beat * 1.2);
    dot(cx, cy - 1, 1, 4, '#362447', 0.9);
    for (const side of [-1, 1]) {
      dot(cx + side * (1 + floor(wing * 0.5)) - floor(wing * 0.5), cy - 1, wing, 2, tint, 0.9);
      dot(cx + side * wing, cy - 2 - round(beat), 1, 2, '#fffedc', 0.96);
      dot(cx + side, cy + 1, 1, 1, '#ffd771', 0.9);
    }
  }
  function water(t, x, y, h, w, bend, speed, density) {
    // A runnel descends from the lip and turns outward toward the spray.
    for (let i = 0; i < density; i++) {
      const l = frac(i * 0.618034 + 0.28),
        f = frac(i * 0.7139 + t * speed * (0.82 + 0.18 * (i % 4)));
      const yy = y + (f * 0.62 + f * f * 0.38) * h;
      const xx = x + l * w + bend * (0.5 - 0.5 * cos(PI * f)) + 0.5 * sin(t * 3 + i * 8);
      const length = round(min(h * 0.24, 2 + frac(i * 0.477) * h * 0.17));
      const a = bell(f) * (0.32 + 0.24 * sin(i * 21) ** 2);
      dot(xx, yy - length * 0.4, 1, length, i % 3 ? '#ecffff' : '#72ddff', a);
      if (i % 4 === 0) dot(xx + 1, yy, 1, round(length * 0.7), '#ffffff', a * 0.52);
    }
  }
  function shimmer(t, x, y, width, depth, color, alpha, count = 12) {
    for (let i = 0; i < count; i++) {
      const phase = frac(i * 0.359 + t * (0.45 + 0.11 * (i % 5)));
      const xx = x + width * sin(i * 15.319 + sin(t * 0.91 + i) * 0.14);
      const yy = y + depth * sin(i * 5.216);
      const len = round((2 + width * 0.19 * (0.5 + 0.5 * cos(i * 2.74))) * bell(phase));
      dot(xx - len * 0.5, yy, len, 1, color, bell(phase) ** 2 * alpha);
    }
  }
  function fire(t, x, y, r, reflection, red = false) {
    const k = t + x * 0.031,
      scale = r / 20;
    const flicker = 0.56 + 0.2 * sin(k * 7) + 0.14 * sin(k * 11.31 + 1) + 0.08 * cos(k * 15.8);
    const firelight = red ? '#ff3d38' : '#ff8b22',
      gold = red ? '#ff7544' : '#ffc531';
    const flickerRadius = r * (2.4 + flicker * 0.4);
    halo(x, y - r * 0.3, flickerRadius, flickerRadius * 0.95, firelight, 0.21 + 0.19 * flicker);
    halo(x, y - r * 0.32, r * 1.45, r * 1.52, gold, 0.22 + 0.18 * flicker);
    halo(x, reflection, r * 2.2, r * 0.7, firelight, 0.12 + 0.16 * flicker);
    halo(x + (x < 480 ? 12 : -12), reflection + 31, r * 1.4, r * 3.2, firelight, 0.08 + 0.11 * flicker);
    shimmer(k, x, reflection + 5, r * 0.8, r * 0.7, gold, 0.24 + 0.23 * flicker, 10);
    for (let i = 0; i < 4; i++) {
      const f = frac(i * 0.251 + k * 0.35);
      halo(
        x + scale * (8 * sin(k * 1.9 - 5 * f) + 6 * f),
        y - r * (0.97 + 1.9 * f),
        r * (0.36 + 0.55 * f),
        r * (0.3 + 0.7 * f),
        red ? '#d67693' : '#a69b9f',
        bell(f) * 0.1,
      );
    }
    // Pixel tongues curve upward independently. Their bases remain inside the bowl.
    for (let i = -1; i <= 1; i++) {
      const p = k * 6 + i * 4.87;
      const height = round(r * (i ? 0.72 : 1.48) * (0.9 + 0.18 * sin(p * 0.57) + 0.11 * sin(p * 1.73)));
      const size = r * (i ? 0.2 : 0.34);
      for (let j = 0; j < height; j += 2) {
        const f = j / height;
        const mid =
          x + r * i * 0.41 + scale * (sin(p - 6 * f) * 3.7 * f + cos(p * 0.71 - 10 * f) * 2.4);
        const w = max(1, round(size * (1 - f) ** 1.22));
        dot(mid - w, y - j - 2, 2 * w, 2, firelight, 0.73);
        const inside = round(w * 0.72);
        if (inside) dot(mid - inside, y - j - 2, inside * 2, 2, f < 0.43 ? '#fff9bb' : gold, 0.87);
      }
    }
    for (let i = 0; i < 7; i++) {
      const f = frac(k * (0.54 + 0.09 * (i % 4)) + i * 0.815);
      const px = x + r * 0.54 * sin(i * 12.62 + k * 1.94 + f * 2) + r * 0.33 * cos(i * 11.31);
      dot(px, y - r * (0.29 + 2.3 * f), i % 3 ? 1 : 2, 2, i % 2 ? gold : '#ffe9ae', bell(f) * 0.86);
    }
  }

  const scenes = {
    garden(t) {
      const sway = sin(t * 0.49),
        lit = pulse(t * 0.92);
      halo(127 + 5 * sway, 47, 103, 70, '#ffdf86', 0.13 + 0.11 * lit);
      beam(37, 55, 218 + 17 * sway, 243, 21, '#fff0ae', 0.1 + 0.075 * lit);
      beam(64, 51, 264 + 23 * sway, 229, 9, '#fff7c8', 0.12 - 0.054 * lit);
      beam(194, 82, 321 + 16 * sway, 238, 31, '#fff5b0', 0.07 + 0.087 * lit);
      halo(258 + 19 * sway, 247, 106, 28, '#ffca67', 0.1 + 0.06 * lit);
      pennant(t, [844, 79, 873, 70, 869, 150, 839, 159], '#ffc185');
      flock(t + 2, 363, 34, 340, 19, 5, '#564955');
      water(t, 658, 127, 21, 11, -4, 0.95, 10);
      halo(661, 148, 16, 6, '#fff9f6', 0.21 + 0.12 * lit);
      shimmer(t, 558, 159, 15, 5, '#fffffa', 0.75);
      shimmer(t + 0.28, 591, 173, 23, 7, '#fff6dd', 0.9);
      shimmer(t + 0.41, 614, 191, 12, 6, '#fffdfa', 0.78);
      haze(t, 458, 131, 175, 11, '#ffe5cd', 0.13);
      butterfly(t, 272, 200, 30, 12, '#ffe781');
      butterfly(t + 2.74, 711, 189, 38, 15, '#fff7d5');
      butterfly(t * 0.84 + 1.1, 836, 413, 46, 17, '#ffbf58');
    },
    keep(t) {
      const sway = sin(t * 0.42),
        lit = pulse(t * 0.76);
      beam(441, 83, 353 + 12 * sway, 227, 18, '#ffcc80', 0.1 + 0.16 * lit);
      beam(463, 81, 372 + 18 * sway, 258, 7, '#fff1bb', 0.14 + 0.06 * sway);
      beam(505, 93, 435 + 11 * sway, 241, 22, '#ffdbab', 0.055 + 0.08 * lit);
      halo(473, 107, 70, 47, '#ffb96c', 0.15 + 0.09 * lit);
      halo(418 + 14 * sway, 269, 106, 51, '#ffba7e', 0.1 + 0.09 * lit);
      pennant(t, [240, 25, 275, 25, 271, 108, 243, 114], '#ffd2a4');
      pennant(t, [709, 25, 745, 25, 743, 114, 712, 108], '#c2e8ff');
      flock(t + 1.2, 419, 76, 161, 14, 4, '#563948');
      haze(t, 493, 174, 115, 9, '#b9d0ec', 0.18);
      haze(t * 0.88, 222, 174, 140, 17, '#9db8cf', 0.09);
      haze(t + 5, 739, 175, 154, 14, '#9db8cf', 0.09);
      fire(t, 131, 197, 13, 227);
      fire(t, 836, 197, 13, 227);
    },
    summit(t) {
      const heat = pulse(t * 1.21);
      pennant(t, [128, 0, 158, 0, 156, 80, 129, 81], '#fa6438');
      pennant(t, [837, 0, 868, 0, 862, 91, 836, 93], '#fa6438');
      halo(616, 31, 58, 52, '#97cdff', 0.09 + 0.06 * pulse(t * 0.73));
      stars(t, [390, 12, 424, 41, 450, 10, 482, 36, 522, 21, 584, 8, 671, 21, 716, 40], '#adceff');
      flock(t + 4, 504, 29, 239, 17, 4, '#19233d');
      fire(t, 76, 161, 22, 251);
      fire(t, 899, 161, 22, 251);
      haze(t, 405, 158, 174, 9, '#f0afc0', 0.14);
      haze(t * 0.84, 624, 180, 114, 10, '#ff9191', 0.13);
      // Smoke is drawn downwind above the two distant vents.
      for (const x of [319, 678]) {
        const y = x === 319 ? 115 : 144;
        for (let i = 0; i < 9; i++) {
          const f = frac(t * 0.17 + i / 9);
          const slide = 28 * f * f + 5 * sin(t * 1.27 - 6 * f + x);
          halo(x + slide, y - f * 51, 5 + f * 20, 5 + f * 14, '#362137', bell(f) * 0.21);
          halo(x + slide, y - f * 51, 5 + f * 11, 6 + f * 8, '#ff6736', (1 - f) ** 4 * 0.38);
        }
      }
      for (const x of [319, 443, 518, 555, 683]) {
        const y = x === 319 ? 115 : x === 443 ? 193 : x === 683 ? 145 : 128;
        halo(x, y, 28 + (x % 13), 16, '#ff5027', 0.12 + 0.14 * pulse(t * 1.86 + x));
      }
      // Motions follow the winding rivers of lava behind the parapet.
      const paths = [
        [302, 164, 327, 169, 308, 173, 321, 177],
        [666, 145, 704, 150, 662, 157, 690, 164, 667, 175],
        [422, 192, 451, 197, 441, 200, 491, 202],
      ];
      for (const path of paths) {
        const n = path.length / 2 - 1;
        for (let i = 0; i < 8; i++) {
          const f = frac(i * 0.276 + t * 0.12),
            phase = f * n,
            k = floor(phase),
            mix = phase - k;
          const x = path[k * 2] * (1 - mix) + path[k * 2 + 2] * mix;
          const y = path[k * 2 + 1] * (1 - mix) + path[k * 2 + 3] * mix;
          dot(x, y, 3, 1, '#ff943f', bell(f) * 0.7);
          halo(x, y, 9, 4, '#ff6b23', bell(f) * 0.24);
        }
      }
      halo(531, 125, 31, 30, '#ff7820', 0.1 + 0.08 * heat);
      for (const [x, y] of [
        [505, 125],
        [519, 122],
        [541, 121],
        [550, 121],
        [565, 121],
        [578, 123],
      ]) {
        const light = pulse(t * 2.6 + x);
        halo(x, y, 7, 11, '#ff842d', 0.14 + 0.23 * light);
        dot(x, y - 2, 1, 4, '#ffcb66', 0.2 + 0.41 * light);
      }
      shimmer(t, 575, 232, 55, 14, '#c5f0ff', 0.26);
    },
    briar(t) {
      const sway = sin(t * 0.62),
        lit = pulse(t * 0.9);
      beam(207, 42, 298 + 18 * sway, 214, 20, '#fff86c', 0.17 + 0.09 * lit);
      beam(253, 25, 364 + 14 * sway, 181, 11, '#fffa91', 0.16 - 0.05 * lit);
      beam(334, 26, 446 + 15 * sway, 222, 35, '#ffe775', 0.11 + 0.08 * lit);
      beam(445, 14, 528 + 10 * sway, 147, 18, '#ffef82', 0.19 - 0.06 * sway);
      halo(275, 44, 108, 71, '#feff98', 0.16 + 0.12 * lit);
      for (let i = 0; i < 9; i++) {
        const x = 62 + i * 110 + 10 * sin(t * 0.9 + i),
          y = 323 + ((i * 37) % 97) + 5 * cos(t * 0.6 + i);
        halo(x, y, 44, 12, '#fffa73', 0.06 + 0.15 * pulse(t * 1.17 + i * 2.64));
      }
      // Light passes through the carved petals into the seal in the courtyard.
      const glow = pulse(t * 1.33);
      halo(488, 185, 48, 48, '#92ffa3', 0.12 + 0.22 * glow);
      halo(488, 185, 15, 16, '#fff067', 0.23 + 0.34 * glow);
      glint(488, 185, 2 + 4 * glow, '#fffda0', 0.39 + 0.47 * glow);
      for (let i = 0; i < 8; i++) {
        const f = frac(t * 0.28 + 0.25 * (i % 2));
        const a = (i * PI) / 4 + 0.16 * bell(f);
        const x = 488 + cos(a) * (8 + 39 * f);
        const y = 185 + sin(a) * (8 + 37 * f);
        glint(x, y, 1 + bell(f), '#fffa83', bell(f) * 0.82);
      }
      halo(487, 342, 95, 13, '#d9ff5e', 0.09 + 0.13 * glow);
      for (let i = 0; i < 21; i++) {
        const phase = t * 0.84 + i * 5.376;
        const x = 125 + i * 36 + 8 * sin(phase) + 4 * sin(phase * 0.47),
          y = 237 + 22 * sin(i * 57.46) + 11 * cos(phase * 1.2);
        const a = pulse(phase * 1.74) ** 1.6;
        if (a > 0.05) {
          halo(x, y, 8, 8, '#bcff35', a * 0.7);
          dot(x, y, 2, 2, '#fffda5', a * 0.99);
        }
      }
      butterfly(t, 358, 213, 46, 24, '#67f2ff');
      butterfly(t * 0.92 + 1.87, 590, 227, 53, 26, '#fff895');
      butterfly(t * 0.85 + 1.21, 743, 266, 36, 18, '#69e9ff');
    },
    rime(t) {
      // Separate lengths of the aurora remain behind the spires and arch.
      for (let i = 0; i < 3; i++) {
        const x0 = [339, 385, 559][i],
          span = [97, 78, 69][i],
          base = [139, 150, 121][i];
        for (let n = 0; n < span; n += 2) {
          const k = n / span,
            f = t * 0.84 + n * 0.082 + i * 3;
          const edge = base - k * 26 + 4 * sin(f) - 2 * cos(f * 0.46) + 1.5 * sin(n * 0.5 + t * 1.54);
          const length = (18 + 22 * pulse(f * 0.4) + 14 * pulse(f + i)) * bell(k);
          const alpha = (0.12 + 0.26 * pulse(f * 1.2)) * bell(k);
          // Fade each column toward the zenith to avoid a hard edge on top.
          const tint = i === 1 ? '#43d7fe' : '#22d9db';
          dot(x0 + n, edge - length, 2, round(length + 2), tint, alpha * 0.18);
          dot(x0 + n, edge - length * 0.71, 2, round(length * 0.72 + 1), tint, alpha * 0.25);
          dot(x0 + n, edge - length * 0.43, 2, round(length * 0.44 + 1), '#33ffe7', alpha * 0.6);
          dot(x0 + n, edge - length * 0.14, 2, round(length * 0.16 + 1), '#affff3', alpha);
        }
      }
      const wave = pulse(t * 0.68);
      halo(454, 72, 45, 43, '#a5dfff', 0.1 + 0.08 * wave);
      halo(483, 21, 21, 21, '#d2feff', 0.16 + 0.26 * wave);
      beam(126, 23, 309 + 8 * wave, 205, 18, '#c8e8ff', 0.09 + 0.08 * wave);
      water(t, 447, 179, 75, 24, -5, 0.59, 31);
      water(t + 0.13, 469, 175, 85, 19, -1, 0.64, 23);
      water(t + 0.18, 487, 173, 76, 21, 0, 0.71, 26);
      water(t + 0.41, 510, 169, 57, 18, -1, 0.75, 22);
      water(t + 0.52, 527, 167, 39, 9, -1, 0.9, 11);
      water(t + 0.22, 403, 215, 23, 24, 0, 1.16, 14);
      water(t + 0.35, 427, 213, 44, 8, 1, 0.9, 8);
      water(t + 0.14, 615, 226, 26, 22, -2, 1.3, 15);
      haze(t * 1.84, 466, 258, 85, 14, '#edf9ff', 0.42);
      haze(t * 1.37, 488, 282, 90, 13, '#d9fdff', 0.24);
      shimmer(t, 465, 266, 29, 4, '#ffffff', 0.72);
      shimmer(t, 478, 305, 45, 9, '#eaffff', 0.72);
      for (const [x, y] of [
        [45, 189],
        [84, 145],
        [181, 205],
        [260, 228],
        [708, 229],
        [788, 206],
        [884, 145],
        [924, 190],
      ]) {
        const g = 0.12 + 0.19 * pulse(t * 3.1 + x) + 0.05 * sin(t * 6.72 + x);
        halo(x, y, 22, 26, '#ffba3b', g);
        dot(x - 1, y - 3, 3, 7, '#fff8b1', g + 0.19);
      }
      // Diffuse reflection on the ice. Broken caustics only at existing cracks.
      for (let i = 0; i < 6; i++) {
        halo(
          367 + i * 46 + 15 * sin(t * 0.89 + i),
          368 + 14 * sin(t + i),
          26,
          48,
          '#39fff4',
          0.04 + 0.11 * pulse(t + i),
        );
      }
      stars(
        t,
        [
          162, 25, 207, 74, 238, 125, 307, 144, 390, 47, 590, 57, 725, 114, 801, 64, 669, 129, 292, 274,
          433, 217, 615, 230, 347, 344, 407, 362, 449, 333, 466, 413, 540, 381, 596, 366, 624, 416, 239,
          396, 702, 362, 814, 432,
        ],
        '#e1fcff',
      );
    },
    eclipse(t) {
      const heat = pulse(t * 1.11);
      const sunX = 481,
        sunY = 98;
      // The disc stays dark. Each prominence rises and rolls back toward the rim.
      for (let j = 0; j < 33; j++) {
        const theta = (tau * j) / 33 + t * 0.075;
        const f = pulse(t * 1.8 + j * 4.28);
        const cosA = cos(theta),
          sinA = sin(theta);
        if (sinA > 0.9 && abs(cosA) < 0.18) continue;
        const x = sunX + cosA * 70,
          y = sunY + sinA * 68;
        halo(x, y, 19 + 5 * f, 19 + 5 * f, '#ff6124', 0.08 + 0.14 * f);
        if (j % 3 !== 1) continue;
        const life = frac(t * 0.25 + 0.32 * j);
        const a = bell(life);
        const length = (6 + 11 * f) * a;
        for (let n = 0; n < 13; n++) {
          const k = n / 12;
          const r = 68 + length * bell(k);
          const angle = theta + k * 0.14 + sin(k * 4 + t) * 0.013;
          const X = sunX + cos(angle) * r,
            Y = sunY + sin(angle) * (r - 1.4);
          dot(X, Y, 2, 2, n % 2 ? '#ffb63c' : '#ff7934', a * 0.78);
          if (n % 4 === 0) halo(X, Y, 6, 6, '#ff391b', a * 0.38);
        }
      }
      stars(
        t,
        [
          247, 23, 262, 32, 346, 40, 318, 53, 717, 12, 665, 16, 758, 39, 765, 67, 692, 73, 680, 93, 794,
          52, 218, 53, 233, 87, 121, 46, 149, 67, 742, 102,
        ],
        '#d2aaff',
      );
      haze(t, 481, 262, 213, 19, '#ec83ff', 0.14);
      halo(484, 209, 27, 43, '#ff967a', 0.08 + 0.21 * heat);
      for (const x of [109, 253, 368, 601, 728, 867]) fire(t, x, 268, 11, 334, true);
      halo(484, 380, 58, 13, '#ff4464', 0.12 + 0.19 * heat);
      glint(484, 379, 3 + heat * 3, '#ffce76', 0.4 + 0.52 * heat);
      shimmer(t, 484, 322, 13, 8, '#ffb37f', 0.64);
    },
  };

  function draw(key, timeMs) {
    const canvas = document.getElementById('ambience');
    if (!canvas) return;
    if (!ctx || ctx.canvas !== canvas) {
      ctx = canvas.getContext('2d');
      drawn = false;
    }
    if (!ctx) return;
    if (drawn) ctx.clearRect(0, 0, 960, 540);
    drawn = Object.hasOwn(scenes, key);
    if (!drawn) return;
    ctx.save();
    scenes[key](timeMs * 0.001);
    ctx.restore();
  }
  return { draw };
})();
