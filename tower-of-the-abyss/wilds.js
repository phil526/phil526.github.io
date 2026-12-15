/* Field creatures. Build the poses on a 64 by 64 grid and cache them for
   reuse by the battle stage, the map and the small initiative portraits. */
(() => {
  'use strict';
  const previous = window.drawMonster;
  const N = 64,
    pad = 22,
    frames = new Map();
  const ramp = (text) => text.split(' ').map((s) => '#' + s);
  const ink = '#110e22',
    white = '#fffdf1';
  const red = ramp('38132a 691936 a12737 d93732 f86238 ff9c4b ffda86');
  const gold = ramp('422034 733337 af5131 e98932 ffb833 ffdf64 fff3b0');
  const leaf = ramp('142538 174637 277345 599538 97c634 d8ea67 fcffc1');
  const bone = ramp('432b40 74516a a67c6b d4a571 ffcd8d fff0bd fffff0');
  const slate = ramp('21182e 38283e 523750 73506a 986377 d29890 ffce96');
  const blue = ramp('151933 242953 313f76 495a95 687ec5 a7b9eb ececff');
  const ice = ramp('112750 164478 246ca7 37a4d7 64dbf3 acf5ff efffff');
  const frost = ramp('1a2343 2d407b 536aaa 799ada a7cdf5 d7f3ff ffffff');
  const violet = ramp('1c1334 2d1e56 4f307f 7449bc 9b68ea cda6ff f9deff');
  const pink = ramp('301334 551850 952270 d92b89 ff57bb ff9ccd ffe4ed');

  function paint(id, frame, action) {
    const sheet = document.createElement('canvas');
    const gutter = action.step || action.fallen ? pad : 0;
    const W = (sheet.width = N + 2 * gutter),
      H = (sheet.height = N + gutter);
    let ctx = sheet.getContext('2d');
    ctx.translate(gutter, gutter);
    ctx.imageSmoothingEnabled = false;
    const { round, sin, cos, PI, abs } = Math;
    const { attack, cast, defend, hurt, fallen, windup } = action;
    const leap = Math.max(0, attack),
      brace = defend + fallen,
      wince = hurt + fallen;
    const t = (frame * PI) / 8,
      breath = round(sin(t) * 1.25);
    const idle = !action.step && !fallen;
    const blink = wince > 0.43 || (frame === 10 && !action.step);

    // Composite a limb around its joint after drawing it on the pixel grid.
    // This keeps the silhouette crisp throughout a swing, dive or howl.
    function hinge(x, y, angle, draw) {
      if (abs(angle) < 0.012) return draw();
      const parent = ctx;
      const limb = document.createElement('canvas');
      limb.width = W;
      limb.height = H;
      ctx = limb.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      ctx.translate(gutter, gutter);
      draw();
      ctx = parent;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.drawImage(limb, -x - gutter, -y - gutter);
      ctx.restore();
    }

    function at(x, y, fn) {
      ctx.save();
      ctx.translate(round(x), round(y));
      fn();
      ctx.restore();
    }
    function mirror(fn) {
      ctx.save();
      ctx.translate(64, 0);
      ctx.scale(-1, 1);
      fn();
      ctx.restore();
    }
    function pair(fn) {
      fn();
      mirror(fn);
    }
    function box(c, x, y, w = 1, h = 1) {
      ctx.fillStyle = c;
      ctx.fillRect(round(x), round(y), w, h);
    }
    function disk(c, x, y, rx, ry = rx) {
      x = round(x);
      y = round(y);
      ctx.fillStyle = c;
      for (let dy = -ry; dy <= ry; dy++) {
        const d = round(rx * Math.sqrt(1 - (dy * dy) / (ry + 0.35) ** 2));
        ctx.fillRect(x - d, y + dy, d * 2 + 1, 1);
      }
    }
    // Integer line stepping gives even pixel edges at shallow angles.
    function walk(points, dot) {
      let x = round(points[0]),
        y = round(points[1]);
      dot(x, y);
      for (let k = 2; k < points.length; k += 2) {
        const u = round(points[k]),
          v = round(points[k + 1]);
        const dx = abs(u - x),
          dy = -abs(v - y),
          ax = x < u ? 1 : -1,
          ay = y < v ? 1 : -1;
        let e = dx + dy;
        while (x !== u || y !== v) {
          const d = 2 * e;
          if (d >= dy) {
            e += dy;
            x += ax;
          }
          if (d <= dx) {
            e += dx;
            y += ay;
          }
          dot(x, y);
        }
      }
    }
    function line(c, ...pts) {
      ctx.fillStyle = c;
      walk(pts, (x, y) => ctx.fillRect(x, y, 1, 1));
    }
    function shape(c, ...pts) {
      pts = pts.map(round);
      ctx.fillStyle = c;
      let lo = N,
        hi = -N;
      for (let i = 1; i < pts.length; i += 2) {
        lo = Math.min(lo, pts[i]);
        hi = Math.max(hi, pts[i]);
      }
      for (let y = lo; y <= hi; y++) {
        const xs = [];
        for (let i = 0, j = pts.length - 2; i < pts.length; j = i, i += 2) {
          const y0 = pts[j + 1],
            y1 = pts[i + 1];
          if (y0 <= y !== y1 <= y) xs.push(round(pts[j] + ((pts[i] - pts[j]) * (y - y0)) / (y1 - y0)));
        }
        xs.sort((a, b) => a - b);
        for (let i = 0; i < xs.length; i += 2) ctx.fillRect(xs[i], y, xs[i + 1] - xs[i] + 1, 1);
      }
      line(c, ...pts, pts[0], pts[1]);
    }
    function tube(colors, r, ...points) {
      colors.forEach((c, i) => walk(points, (x, y) => disk(c, x, y, r - i)));
    }
    function spark(c, x, y, n = 1) {
      box(c, x - n, y, 2 * n + 1);
      box(c, x, y - n, 1, 2 * n + 1);
      box(white, x, y);
    }
    function gem(colors, x, y, w, h) {
      at(x, y, () => {
        shape(colors[0], -w, 0, 0, -h, w, 0, 0, h);
        shape(colors[3], 1 - w, 0, 0, 1 - h, w - 1, 0, 0, h - 1);
        shape(colors[5], 1 - w, 0, 0, 1 - h, 0, 0);
        shape(colors[1], 0, 0, w - 1, 0, 0, h - 1);
        box(white, -1, -1, 2, 2);
      });
    }
    function tooth(x, y, w, h, dir = -1) {
      at(x, y, () => {
        shape(ink, -w, 0, w, 0, dir * w, h);
        shape(bone[4], 1 - w, 0, w - 1, 0, dir * (w - 1), h - Math.sign(h) * 2);
        line(white, 1 - w, 0, dir * (w - 1), h - Math.sign(h) * 2);
      });
    }
    function tuft(x, y, sway) {
      at(x, y, () => {
        shape(leaf[1], -1, 0, -9, -4, -12, -11, -7, -10, -1, -6, 2, 0);
        shape(leaf[4], -10, -10, -5, -8, 0, -2, -7, -6);
        line(leaf[6], -10, -10, -7, -8);
        shape(leaf[1], 0, 0, 1, -7, 6 + sway, -14, 7 + sway, -9, 5, -3);
        shape(leaf[3], 1, -2, 2, -7, 6 + sway, -13, 5, -7);
        line(leaf[5], 2, -6, 6 + sway, -13);
      });
    }
    function cap() {
      const b = breath;
      const tuck = brace + windup * 0.45;
      const sway = -5 * attack + 4 * hurt,
        hop = -7 * leap - 3 * cast;
      const fist = (x, y) => {
        disk(ink, x, y, 6, 6);
        disk(bone[3], x, y, 5, 5);
        disk(bone[5], x - 1, y - 1, 4, 4);
        line(bone[2], x - 4, y + 1, x - 2, y, x - 1, y - 2);
      };
      // The root boots stay planted while the stalk and cap breathe.
      for (const x of [19, 40])
        at(x + (x < 30 ? -8 : 6) * leap, 56 + hop + (x < 30 ? -3 : 0) * leap, () => {
          disk(ink, 1, 0, 8, 5);
          disk(bone[2], 0, 0, 7, 4);
          disk(bone[4], -2, -1, 5, 3);
          box(bone[5], -6, -2, 4, 2);
          line(bone[1], -7, 1, -6, 3, 0, 4, 5, 3);
        });
      at(sway, b + hop + 3 * tuck + 2 * hurt, () => {
        disk(ink, 31, 45, 13, 11);
        disk(bone[3], 31, 45, 12, 10);
        disk(bone[5], 28, 45, 9, 9);
        const px = 13 - 14 * attack - 5 * cast,
          py = 45 + b - 10 * leap - 12 * cast + 4 * hurt;
        tube([ink, bone[2], bone[4]], 4, 22, 44, px, py);
        fist(px, py);
        fist(46 + 4 * attack + 5 * cast, 46 - b - 12 * cast + 3 * hurt);
        shape(leaf[0], 12, 39, 18, 37, 13, 34, 49, 34, 52, 43, 44, 42, 46, 51, 36, 46, 29, 52, 23, 46, 15, 49, 17, 43);
        shape(leaf[3], 15, 39, 20, 37, 42, 37, 49, 41, 42, 40, 44, 48, 36, 44, 29, 49, 23, 44, 17, 47, 20, 41);
        line(leaf[5], 19, 45, 23, 41, 28, 47, 32, 43);
        line(leaf[1], 34, 42, 29, 48);
        gem(gold, 29, 46, 3, 4);
        disk(ink, 30, 32, 17, 12);
        disk(bone[2], 30, 32, 16, 11);
        disk(bone[4], 28, 33, 14, 9);
        disk(bone[5], 27, 36, 11, 6);
        disk(leaf[1], 45, 38, 3, 1);
        for (const x of [19, 32]) {
          if (blink) {
            line(ink, x - 2, 35, x + 2, 35);
            continue;
          }
          disk(ink, x, 34, 2, 4);
          box(bone[1], x - 1, 36, 2, 2);
          box(white, x - 1, 32, 2, 2);
        }
        line(ink, 16, 30, 22, 32);
        line(ink, 29, 32, 36, 29);
        box(red[4], 15, 37, 3, 2);
        box(red[4], 35, 37, 4, 2);
        if (cast > 0.3 || leap > 0.4) {
          disk(ink, 26, 39, 4, 2);
          box(red[4], 24, 39, 4, 2);
          box(white, 27, 37, 2, 2);
        } else {
          line(slate[1], 23, 38, 26, 39, 29, 38);
          box(white, 27, 39, 2, 2);
        }
        const tilt = idle ? 0.07 * sin(t + 0.35) : -0.2 * attack + 0.21 * hurt - 0.18 * fallen;
        at(-3 * attack, b + 10 * tuck - 6 * cast, () =>
          hinge(31, 26, tilt, () => {
            disk(ink, 31, 24, 26, 8);
            disk(red[0], 31, 25, 25, 6);
            for (let x = 9; x < 56; x += 5) line(bone[2], x, 27, round(30 + (x - 30) * 0.8), 30);
            shape(
              ink,
              4,
              24,
              7,
              19,
              12,
              17,
              16,
              10,
              24,
              6,
              33,
              5,
              42,
              7,
              49,
              12,
              53,
              17,
              59,
              21,
              60,
              25,
              56,
              28,
              47,
              28,
              34,
              26,
              21,
              26,
              11,
              28,
              6,
              27,
            );
            shape(red[2], 5, 24, 9, 19, 14, 17, 17, 11, 24, 7, 34, 6, 42, 8, 49, 14, 52, 18, 58, 22, 59, 25, 54, 27, 31, 25, 10, 27, 6, 26);
            shape(red[3], 7, 24, 11, 19, 15, 17, 18, 11, 27, 7, 35, 7, 41, 10, 45, 16, 48, 18, 46, 23, 31, 21, 12, 25);
            shape(red[4], 12, 20, 19, 11, 28, 7, 36, 8, 40, 12, 33, 13, 30, 18, 21, 18);
            line(red[6], 5, 24, 9, 20, 14, 18, 18, 12, 24, 9, 31, 7);
            line(red[1], 15, 24, 30, 22, 47, 24, 55, 23);
            for (const [x, y, w, h] of [
              [23, 13, 5, 3],
              [38, 18, 4, 4],
              [12, 22, 3, 2],
              [45, 12, 2, 1],
              [51, 22, 2, 2],
              [27, 21, 2, 1],
              [31, 9, 2, 1],
            ]) {
              disk(bone[3], x, y, w, h);
              disk(bone[5], x, y - 1, w - 1, Math.max(1, h - 1));
              box(white, x - 1, y - 1, 2, 1);
            }
            box(red[6], 17, 16, 2, 2);
            line(red[5], 20, 11, 24, 9);
          }),
        );
        if (brace > 0.15) {
          fist(13 + 9 * brace, 47);
          fist(46 - 10 * brace, 47);
        }
      });
      for (let i = 0; i < 4; i++) {
        const x = i % 2 ? 56 : 5,
          y = 52 - ((frame * 2 + i * 9) % 34) - cast * 15;
        spark(leaf[5], x + round(2 * sin(t + i)), y, i === 1 ? 2 : 1);
      }
      if (cast > 0.3)
        for (let i = 0; i < 6; i++) {
          const X = 30 + round((i - 2.5) * 12 * cast),
            Y = 14 - round((18 + (i % 2) * 6) * cast);
          disk(leaf[2], X, Y, 3, 2);
          disk(leaf[5], X, Y - 1, 2);
          box(white, X - 1, Y - 2, 2);
        }
    }

    function hornet() {
      const flap = sin(t * 6),
        b = 2 * breath;
      at(-6 * leap + 4 * hurt, b - 6 * windup + 4 * fallen - 6 * cast, () =>
        hinge(31, 34, -0.29 * attack + 0.27 * cast + 0.23 * wince, () => {
          // Two separate pairs of wing veins around the thorax.
          function wing(x, y, dx, dy) {
            const u = x + dx,
              v = y + dy;
            shape(blue[0], x, y, u - 5, v + 7, u - 5, v + 1, u, v - 2, u + 4, v - 1, u + 6, v + 4, u + 4, v + 10, x + 3, y + 2);
            shape(ice[3], x + 1, y, u - 4, v + 5, u - 3, v + 1, u, v - 1, u + 4, v, u + 5, v + 4, u + 3, v + 9);
            shape(ice[5], x + 1, y - 1, u - 4, v + 5, u - 3, v + 2, u + 2, v, u + 3, v + 4);
            line(ice[1], x + 2, y, u + 3, v + 3, u - 3, v + 6);
            line(ice[2], u, v + 6, u + 4, v + 6);
            line(white, u - 3, v + 2, u, v, u + 2, v);
          }
          wing(28, 32, -3 - 5 * flap + 16 * leap + 9 * brace - 12 * cast, -21 + 3 * flap + 12 * brace - 5 * cast);
          wing(32, 31, 17 + 5 * flap + 7 * leap + 2 * brace + 8 * cast, -20 + 4 * flap + 17 * brace - 6 * cast);
          for (const [x, y, k] of [
            [17, 40, 0],
            [29, 42, 2],
            [35, 41, 6],
          ]) {
            const knee = x + 2 + 5 * leap;
            tube([ink, slate[2]], 2, x, y, knee, 47, x + k - 3 + 10 * leap - 3 * brace, 52 + breath - 5 * brace);
            line(gold[5], x + 1, y + 3, knee, 47);
          }
          // Striped abdomen and the curved ivory barb.
          hinge(36, 35, idle ? 0.11 * cos(t) : 0.55 * brace + 0.41 * cast - 0.34 * leap, () => {
            shape(ink, 34, 28, 46, 28, 52, 31, 56, 37, 54, 44, 48, 49, 43, 52, 37, 51, 41, 46, 34, 42);
            shape(gold[4], 33, 29, 45, 29, 51, 32, 55, 37, 53, 44, 46, 48, 37, 43);
            shape(gold[2], 42, 42, 49, 39, 55, 36, 53, 44, 46, 48, 43, 46);
            shape(blue[0], 40, 29, 45, 30, 49, 36, 48, 40, 44, 46, 41, 44, 44, 38);
            shape(blue[0], 52, 33, 55, 36, 54, 43, 49, 46, 52, 40);
            line(gold[6], 45, 30, 49, 31, 52, 33);
            shape(ink, 44, 47, 49, 49, 44, 55, 36, 57, 40, 53);
            shape(bone[4], 44, 48, 47, 49, 44, 53, 39, 55);
            line(white, 44, 48, 40, 54);
          });
          disk(ink, 30, 34, 12, 11);
          disk(slate[2], 31, 34, 10, 9);
          shape(gold[3], 22, 26, 29, 21, 36, 25, 40, 34, 29, 38);
          shape(gold[5], 27, 24, 33, 24, 38, 31, 31, 29);
          line(gold[6], 31, 23, 37, 27);
          // Sweeping antennae.
          for (const [x, dx] of [
            [13, -7 + breath],
            [21, -3 + round(2 * cos(t))],
          ]) {
            tube([ink, blue[2]], 1, x, 24, x - 2, 16, x + dx, 13 + breath);
            disk(ink, x + dx, 13 + breath, 2);
            box(gold[4], x + dx - 1, 12 + breath, 2, 2);
          }
          disk(ink, 17, 31, 13, 12);
          disk(gold[2], 17, 31, 12, 11);
          disk(gold[4], 16, 29, 11, 9);
          shape(gold[5], 6, 27, 11, 21, 19, 21, 22, 23, 14, 26, 11, 31);
          shape(ink, 6, 25, 11, 30, 10, 36, 6, 35, 5, 30);
          shape(ink, 13, 31, 24, 24, 27, 26, 27, 32, 23, 37, 15, 37);
          shape(ice[2], 15, 32, 25, 26, 25, 33, 23, 35, 16, 36);
          shape(ice[4], 17, 31, 24, 27, 23, 32, 20, 33, 16, 33);
          box(white, 21, 29, 3, 2);
          box(ice[5], 16, 34, 2);
          line(ice[4], 6, 29, 8, 32);
          line(slate[0], 8, 38, 16, 39, 23, 37);
          shape(ink, 9, 38, 14, 39, 10, 45, 6, 45, 8, 43);
          shape(ink, 20, 38, 21, 43, 15, 46, 18, 41);
          line(bone[5], 10, 40, 8, 44);
          line(bone[5], 20, 40, 17, 44);
          line(gold[6], 7, 26, 14, 21, 18, 21);
          // Emerald thorn bracers.
          at(-6 * leap - 4 * brace, breath - 4 * cast, () =>
            hinge(30, 37, 0.9 * leap + 1.4 * brace - 0.4 * windup, () => {
              shape(ink, 30, 36, 35, 40, 30, 49, 18, 54, 23, 48, 26, 42);
              shape(leaf[3], 30, 38, 34, 41, 29, 48, 21, 52, 26, 44);
              line(leaf[5], 30, 38, 26, 44, 23, 50, 31, 44);
            }),
          );
        }),
      );
    }

    function boar() {
      const b = breath;
      const paw = idle ? round(4 * Math.max(0, cos(t * 2))) : 0;
      for (const x of [17, 29, 42, 52])
        at(x, 50 - (x < 32 ? 7 : 3) * leap - (x === 17 ? 8 * windup + paw : 0), () =>
          hinge(0, -5, (x < 32 ? 0.7 : -0.7) * leap + 0.34 * cast + 0.26 * brace, () => {
            shape(ink, -6, -7, 4, -9, 5, 4, 2, 11, -7, 11, -8, 8, -5, 4);
            shape(slate[2], -4, -3, 3, -3, 3, 4, 1, 7, -5, 7);
            box(blue[1], -5, 8, 7, 2);
            line(slate[4], -5, 6, -2, 7, 2, 6);
            line(slate[4], -6, 9, -5, 8, -4, 8);
          }),
        );
      at(-3 * attack, b + 3 * brace - 3 * leap + 2 * fallen, () => {
        const wag = round(3 * sin(2 * t - 0.8));
        tube([ink, slate[3]], 2, 55, 30, 60, 23 + wag, 59, 19 + wag, 56, 17 + wag, 56, 21 + wag);
        disk(ink, 38, 35, 22, 17);
        disk(slate[1], 38, 35, 21, 16);
        disk(slate[2], 37, 32, 21, 13);
        disk(slate[3], 39, 29, 18, 9);
        line(slate[4], 52, 26, 56, 32, 55, 38, 58, 33);
        shape(slate[1], 39, 49, 42, 36, 49, 31, 45, 39, 50, 36, 46, 42, 52, 41, 48, 48);
        // Bristles and clumps of moss.
        shape(
          ink,
          15,
          28,
          18,
          17,
          24,
          20,
          28,
          10,
          32,
          14,
          40,
          8,
          39,
          14,
          47,
          10,
          46,
          15,
          53,
          14,
          57,
          20,
          58,
          26,
          50,
          24,
          43,
          28,
          39,
          26,
          36,
          33,
          27,
          30,
        );
        shape(
          leaf[2],
          16,
          26,
          20,
          19,
          25,
          22,
          29,
          13,
          31,
          17,
          38,
          10,
          37,
          17,
          44,
          12,
          44,
          17,
          53,
          15,
          56,
          24,
          48,
          22,
          43,
          27,
          39,
          24,
          36,
          31,
          27,
          28,
        );
        shape(leaf[4], 28, 19, 29, 13, 32, 19, 37, 13, 35, 20, 43, 15, 41, 20, 51, 16, 47, 20, 41, 23, 37, 22, 35, 27);
        line(leaf[5], 36, 21, 41, 18, 42, 20, 48, 17);
        const swing = round(2 * cos(t + 0.5));
        tube([leaf[0], leaf[3]], 2, 38, 22, 50, 23, 54 + swing, 30, 52 + swing, 33);
        line(leaf[5], 42, 21, 49, 22, 52, 25);
        for (const [x, y] of [
          [41, 18],
          [46, 18],
          [43, 21],
          [54 + swing, 32],
        ]) {
          disk(red[0], x, y, 2);
          disk(red[3], x, y, 1);
          box(red[6], x - 1, y - 1, 2);
        }
        at(-6 * attack + 5 * hurt, b + 2 * defend - 2 * cast, () =>
          hinge(32, 34, 0.27 * leap - 0.22 * windup - 0.27 * brace + 0.42 * (cast + hurt), () => {
            shape(ink, 7, 28, 6, 17, 14, 22, 23, 18, 35, 23, 43, 36, 39, 36, 43, 45, 36, 42, 38, 48, 29, 46, 21, 51, 11, 49, 6, 41);
            shape(slate[2], 8, 29, 8, 21, 13, 25, 25, 20, 34, 24, 40, 34, 36, 32, 41, 42, 34, 39, 36, 46, 27, 43, 17, 49, 9, 43);
            shape(slate[3], 9, 28, 16, 23, 22, 22, 17, 26, 28, 22, 24, 27, 28, 29, 21, 29, 14, 33);
            const flick = (frame > 11 ? round(3 * sin(t * 2)) : 0) + round(7 * brace + 4 * leap);
            shape(ink, 24, 29, 34, 18 + flick, 38, 16 + flick, 37, 28, 31, 35);
            shape(slate[4], 27, 29, 36, 19 + flick, 34, 28, 30, 32);
            shape(red[1], 29, 28, 35, 22 + flick, 33, 28, 31, 30);
            shape(ink, 15, 36, 26, 31, 25, 36, 20, 39, 16, 39);
            if (!blink) {
              shape(red[3], 17, 36, 24, 33, 23, 36, 19, 37);
              line(gold[5], 18, 36, 20, 35);
              box(white, 19, 35);
            }
            line(slate[5], 15, 34, 21, 31, 24, 31);
            disk(ink, 13, 43, 10, 7);
            disk(slate[4], 11, 43, 8, 6);
            disk(red[1], 10, 43, 7, 5);
            disk(slate[4], 9, 42, 6, 4);
            disk(ink, 6, 42, 1, 2);
            disk(ink, 12, 42, 1, 2);
            line(bone[4], 6, 38, 12, 38, 14, 39);
            shape(ink, 16, 47, 22, 44, 27, 42, 32, 35, 32, 43, 28, 49, 22, 50);
            shape(bone[3], 18, 47, 27, 43, 31, 39, 30, 45, 26, 48, 22, 49);
            shape(bone[5], 19, 47, 27, 43, 31, 39, 27, 46, 22, 48);
            line(white, 21, 46, 27, 43, 31, 38);
            line(slate[3], 21, 51, 28, 51, 31, 49);
            if (cast > 0.25)
              for (let j = 0; j < 2; j++) {
                disk(bone[2], -1 - j * 5, 43 - j * 2, j + 1);
                box(bone[5], -2 - j * 5, 42 - j * 2, 2);
              }
          }),
        );
      });
    }

    function wolf() {
      canine(false);
    }
    function hound() {
      canine(true);
    }
    function canine(hot) {
      const a = hot ? [ink, red[0], red[1], red[2], red[3], red[4], red[5]] : frost;
      const e = hot ? gold : ice;
      const curl = round(2 * sin(t + 0.6)),
        wave = round(2 * cos(t));
      const dive = hot ? 4 : 7;
      const growl = round(6 * brace + 2 * windup + 2 * fallen - dive * leap);
      at(0, growl, () =>
        hinge(49, 32, idle ? 0.11 * sin(t + 0.2) : 0.68 * leap + 0.34 * cast - 0.73 * brace - 0.5 * hurt, () => {
          if (hot) {
            tube([ink, red[2], red[4]], 2, 49, 32, 56, 29, 59, 23, 57, 18);
            at(curl, 0, () => {
              shape(red[2], 57, 23, 49, 17, 49, 9, 53, 13, 53, 5 + wave, 59, 12, 60, 18);
              shape(red[4], 57, 22, 51, 16, 51, 13, 55, 16, 54, 9 + wave, 58, 13);
              shape(gold[5], 57, 21, 54, 17, 56, 18, 56, 14 + wave, 58, 17);
            });
          } else {
            at(0, breath, () => {
              shape(
                a[1],
                46,
                32,
                52,
                24,
                49,
                26,
                52,
                16,
                59 + curl,
                9 + wave,
                58 + curl,
                17,
                61,
                15 + wave,
                60,
                26,
                56,
                31,
                59,
                30,
                54,
                35,
              );
              shape(a[3], 49, 32, 55, 23, 50, 25, 53, 17, 59 + curl, 9 + wave, 57, 21, 60, 17 + wave, 57, 26);
              shape(a[5], 51, 24, 53, 17, 59 + curl, 9 + wave, 56, 18, 56, 16);
              line(white, 53, 17, 59 + curl, 9 + wave);
              line(e[4], 53, 29, 56, 25, 58, 23);
            });
          }
        }),
      );
      function leg(x, y, k, hind, far) {
        const stretch = (hind ? -0.86 : 0.85) * (far ? 0.7 : 1) * leap;
        const bend = (hind ? -0.6 : 0.57) * (far ? 0.9 : 1) * brace;
        at(x, y + growl - 4 * brace - 2 * fallen - windup, () =>
          hinge(0, 1, stretch + bend + (far ? 0.14 : -0.14) * hurt, () => {
            const f = far ? a[1] : a[2],
              l = far ? a[2] : a[4];
            shape(ink, -3, -3, 5, -4, 5, 7, k + 3, 14, k + 2, 16, k + 3, 21, k - 6, 21, k - 6, 18, k - 2, 15, k - 1, 12, -5, 7);
            shape(f, -2, -2, 4, -3, 4, 7, k + 2, 14, k + 1, 16, k + 2, 20, k - 5, 20, k - 5, 18, k - 1, 15, k, 12, -4, 6);
            shape(l, -3, 0, 2, -3, 1, 6, k + 1, 12, -4, 6);
            shape(l, k - 5, 19, k - 1, 16, k + 1, 17, k + 1, 18);
            if (!far) {
              line(a[6], k - 5, 18, k - 3, 17, k, 17);
              if (hind) line(a[5], -3, 6, k, 12);
              if (hot) gem(gold, k, 14, 3, 3);
            }
            for (let i = -5; i <= -1; i += 2) box(far ? bone[2] : bone[5], k + i, 20, 1, 2);
          }),
        );
      }
      leg(21, 36, -8, false, true);
      leg(43, 36, -4, true, true);
      at(0, breath + growl, () => {
        disk(a[1], 37, 34, 17, 10);
        disk(a[2], 36, 32, 18, 9);
        shape(a[4], 21, 32, 31, 23, 45, 24, 52, 28, 38, 28, 42, 31, 32, 29, 36, 32);
        for (let i = 0; i < 3; i++)
          at(i * 5, i * 2, () => {
            const sway = round(sin(t + i) - 5 * cast - 3 * brace + 2 * leap);
            shape(a[1], 29, 23, 38, 13 + sway, 36, 22, 40, 24, 29, 27);
            shape(hot ? a[3] : e[3], 30, 23, 37, 15 + sway, 35, 21);
            line(hot ? red[5] : e[5], 30, 23, 37, 15 + sway);
          });
      });
      leg(48, 39, 4, true, false);
      leg(26, 39, -2, false, false);
      at(-6 * attack + 3 * hurt, breath + growl + 3 * brace - 5 * cast, () => {
        shape(a[2], 11, 22, 31, 14, 41, 20, 35, 20, 43, 28, 36, 27, 41, 36, 34, 33, 34, 44, 30, 39, 23, 49, 23, 44, 19, 48, 14, 41);
        shape(a[4], 12, 29, 27, 16, 39, 20, 31, 20, 40, 26, 32, 24, 37, 31, 30, 29, 31, 37, 28, 35, 21, 45, 17, 40);
        shape(a[5], 17, 37, 26, 26, 34, 30, 28, 29, 30, 34, 26, 33, 21, 42);
        line(a[6], 18, 35, 24, 32, 21, 36);
        if (hot) {
          line(gold[4], 18, 41, 25, 43, 32, 40, 35, 36);
          gem(gold, 24, 44, 4, 5);
          gem(red, 24, 44, 2, 3);
        }
        hinge(24, 28, idle ? 0.075 * cos(t) : (hot ? 0.6 : 0.9) * cast - 0.31 * brace + 0.28 * hurt - 0.14 * leap, () => {
          shape(a[1], 12, 23, 10, 11, 20, 20, 26, 19, 35, 10, 33, 21, 29, 25, 29, 30, 25, 35, 16, 37, 9, 36, 4, 32, 10, 28);
          shape(a[4], 11, 13, 17, 21, 26, 20, 34, 12, 30, 21, 26, 23, 28, 28, 20, 32, 9, 34, 6, 31, 11, 27, 13, 23);
          shape(a[1], 25, 22, 33, 14, 29, 21);
          line(e[4], 27, 21, 32, 15);
          shape(a[5], 8, 32, 13, 26, 15, 22, 23, 21, 17, 25, 16, 28);
          shape(ink, 12, 27, 17, 27, 22, 24, 20, 29, 15, 30);
          if (!blink) {
            shape(gold[4], 15, 28, 19, 27, 18, 29, 16, 29);
            box(white, 16, 28, 2);
          }
          shape(a[5], 18, 33, 28, 26, 25, 31, 29, 30, 22, 36);
          const jaw = idle ? round(2 * Math.max(0, sin(2 * t))) : round((hot ? 7 : 5) * leap + 7 * cast);
          shape(ink, 5, 33, 14, 34, 21, 32, 18, 38 + jaw / 2, 11, 39 + jaw, 8, 37 + jaw);
          shape(red[2], 10, 36 + jaw, 18, 34, 16, 37 + jaw / 2, 12, 37 + jaw);
          line(a[5], 8, 37 + jaw, 11, 39 + jaw, 16, 39 + jaw / 2, 19, 37);
          tooth(15, 34, 2, 5 + round(jaw / 2));
          box(white, 9, 35, 2, jaw > 2 ? 4 : 2);
          if (jaw > 3) tooth(12, 38 + jaw, 2, -4);
          disk(ink, 5, 31, 3, 2);
          box(blue[4], 4, 30, 2);
          if (hot) {
            shape(ink, 15, 20, 10, 14, 9, 6, 14, 11, 19, 13, 23, 20);
            shape(bone[3], 16, 19, 11, 13, 10, 9, 14, 13, 18, 14, 21, 19);
            shape(ink, 19, 23, 21, 16, 30, 13, 36, 6, 35, 14, 30, 20, 24, 24);
            shape(bone[3], 20, 22, 22, 17, 31, 14, 35, 9, 33, 15, 29, 19, 24, 23);
            line(bone[5], 20, 22, 22, 17, 31, 14, 35, 9);
            line(bone[0], 25, 17, 27, 20);
            line(bone[0], 30, 15, 31, 17);
          } else {
            gem(ice, 17, 22, 3, 4);
            if (frame < 5) spark(ice[5], 37, 14, 2);
          }
        });
      });
    }

    function owl() {
      const flap = round(7 * sin(t) + 9 * leap - 14 * cast + 5 * brace),
        bob = round(3 * cos(t - 0.4));
      at(-6 * leap + 3 * hurt, bob - 3 * leap - 6 * cast + 1.5 * brace, () => {
        const wings = () =>
          pair(() => {
            for (let i = 5; i >= 0; i--) {
              const x = 2 + round(i * i * 0.52 - 7 * cast + 5 * leap + brace * (6 + i * 1.7)),
                y = 14 + flap + 5 * i - round(4 * brace * i);
              shape(frost[1], 25, 24, 18, 19 + i * 3, x, y, x + 1, y + 6, x + 7, y + 11, 25, 38);
              shape(frost[3], 24, 27, x + 1, y + 2, x + 3, y + 7, x + 8, y + 10, 23, 35);
              shape(frost[5], 22, 29, x + 1, y + 1, x + 4, y + 6, x + 10, y + 9);
              line(white, x, y, x + 6, y + 5);
            }
            shape(frost[2], 24, 23, 11, 17 + flap, 14, 28 + flap, 19, 34, 26, 38);
            shape(ice[4], 23, 24, 12, 19 + flap, 15, 26 + flap, 20, 31, 17, 25 + flap);
            line(ice[6], 13, 21 + flap, 19, 27, 22, 27);
          });
        if (brace < 0.4) wings();
        pair(() => {
          shape(frost[1], 31, 43, 23, 54, 29, 53, 29, 57, 34, 54, 35, 43);
          shape(frost[4], 32, 45, 25, 53, 30, 50, 30, 55, 33, 52);
        });
        disk(frost[1], 32, 37, 13, 13);
        disk(frost[3], 31, 37, 12, 12);
        disk(frost[5], 30, 37, 10, 10);
        for (let i = 0; i < 3; i++)
          for (let j = 0; j < 3 - i; j++) {
            const x = 24 + j * 6 + i * 3,
              y = 37 + i * 4;
            line(frost[3], x, y, x + 2, y + 2, x + 4, y);
            box(white, x + 2, y);
          }
        let side = 1;
        pair(() => {
          const reach = -leap * (4 + side * 4);
          if (leap > 0) tube([frost[1], frost[4]], 3, 25, 43, 25 + reach, 48 + 3 * leap);
          at(reach, 3 * leap - 4 * cast, () => {
            disk(gold[1], 25, 48, 4, 3);
            for (let i = 0; i < 3; i++) {
              box(gold[3], 22 + i * 3, 47, 2, 4);
              box(gold[5], 22 + i * 3, 47, 2, 2);
              box(ink, 22 + i * 3, 51, 1, 2 + round(3 * leap));
              if (leap > 0.35) {
                box(gold[4], 22 + i * 3, 51, 1, round(3 * leap));
                line(ink, 22 + i * 3, 52 + leap * 3, 20 + i * 3, 52 + leap * 3);
              }
            }
          });
          side = -1;
        });
        at(-4 * leap, 4 * leap - 3 * cast + 2 * brace, () => {
          disk(frost[1], 31, 25, 16, 12);
          disk(frost[4], 31, 24, 16, 11);
          pair(() => {
            shape(frost[1], 17, 22, 13, 10, 25, 15, 30, 18, 23, 24);
            shape(ice[3], 18, 22, 15, 13, 25, 16, 29, 19, 23, 22);
            line(ice[5], 15, 13, 24, 17);
          });
          for (const x of [22, 37]) {
            disk(frost[6], x, 26, 7, 8);
            disk(frost[1], x, 26, 6, 6);
            disk(ink, x, 26, 5, 5);
            if (!blink) {
              disk(gold[3], x, 26, 4);
              disk(gold[5], x, 27, 4, 3);
              disk(ink, x - 1 - round(2 * leap) + (idle ? round(cos(t)) : 0), 26 + round(2 * leap), 2, 3);
              box(white, x - 2, 24, 2, 2);
              box(white, x + 2, 28);
            } else {
              disk(frost[5], x, 25, 6, 5);
              line(ink, x - 5, 26, x, 28, x + 5, 26);
            }
          }
          shape(frost[4], 29, 21, 14, 16, 19, 21, 27, 24, 30, 23, 36, 22, 45, 16, 34, 18);
          line(white, 15, 17, 25, 20, 28, 22, 32, 22, 39, 19, 44, 17);
          shape(ink, 26, 29, 29, 25, 32, 28, 28, 34);
          shape(gold[3], 27, 29, 29, 26, 31, 28, 28, 32);
          box(gold[5], 28, 27, 2, 2);
          gem(ice, 29, 17, 5, 8);
          if (frame < 6 || cast > 0.2) spark(ice[4], 27, 15, 2 + round(4 * cast));
        });
        if (brace >= 0.4) wings();
      });
    }

    function guard() {
      const bob = breath + 5 * brace - 2 * cast + 3 * windup;
      const push = -5 * attack + 3 * hurt;
      pair(() =>
        at(-3 * brace - 3 * leap, 0, () => {
          shape(ink, 20, 39, 30, 40, 28, 58, 15, 58, 15, 54, 19, 51);
          shape(blue[2], 21, 41, 29, 42, 27, 57, 16, 57, 16, 54, 20, 52);
          shape(ice[3], 20, 43, 26, 45, 24, 52, 20, 53);
          line(ice[5], 21, 44, 21, 51, 16, 54, 22, 54);
        }),
      );
      at(push, bob, () => {
        pair(() => {
          shape(ice[0], 31, 26, 17, 14, 17, 8, 23, 15, 23, 6, 28, 15, 31, 4, 36, 18, 30, 31);
          shape(ice[3], 31, 24, 19, 14, 18, 11, 26, 19, 24, 10, 30, 18, 31, 6, 32, 21);
          line(ice[5], 19, 12, 26, 19, 24, 9, 29, 15, 31, 6);
          shape(blue[1], 31, 25, 13, 26, 21, 39, 16, 48, 25, 50, 32, 46);
          shape(ice[2], 30, 35, 22, 37, 18, 47, 25, 48, 31, 44);
          line(gold[4], 18, 46, 24, 48, 30, 44);
          shape(ice[0], 22, 32, 18, 23, 8, 14, 10, 23, 4, 21, 9, 32, 18, 35);
          shape(ice[3], 21, 30, 17, 23, 10, 18, 13, 26, 6, 23, 11, 30, 17, 33);
          shape(ice[5], 10, 17, 17, 24, 16, 28);
          line(white, 10, 18, 17, 23, 16, 27);
          shape(blue[3], 19, 26, 32, 25, 32, 43, 22, 36);
          shape(ice[4], 20, 28, 32, 30, 31, 39, 23, 34);
          line(ice[6], 21, 29, 28, 32, 30, 36);
          line(gold[3], 21, 34, 26, 39, 31, 42);
        });
        at(-2 * leap + 3 * hurt + (idle ? round(sin(t)) : 0), 2 * brace - 3 * cast, () => {
          disk(ice[0], 31, 20, 10, 10);
          disk(ice[2], 30, 20, 9, 9);
          shape(ice[4], 22, 18, 25, 13, 30, 11, 36, 13, 29, 15, 28, 18);
          shape(ink, 21, 18, 28, 20, 39, 17, 36, 25, 29, 29, 23, 26);
          if (!blink) {
            line(ice[4], 22, 20, 26, 21, 26, 22, 23, 21);
            line(ice[4], 30, 21, 36, 19, 33, 22, 30, 22);
            box(white, 24, 21, 2);
            box(white, 31, 21, 3);
          }
          line(gold[5], 21, 17, 28, 19, 38, 16);
          shape(ice[3], 26, 19, 29, 18, 28, 25);
          line(white, 28, 20, 28, 23);
        });
        gem(gold, 30, 36, 6, 8);
        gem(ice, 30, 36, 4, 6);
        if (idle && frame < 5) spark(white, 28 + frame, 32 + frame, 1);
        if (cast > 0.2) spark(ice[4], 30, 36, round(9 * cast));
      });
      let sign = 1;
      pair(() => {
        const x = (sign === 1 ? -15 : 7) * attack + 12 * defend - 6 * cast + 8 * fallen;
        const y = sign * round(2 * cos(t)) - (sign === 1 ? 11 : 3) * leap - 14 * defend - 24 * cast + 10 * fallen + 3 * hurt;
        tube([ice[0], blue[2], ice[3]], 5, 15 + sign * push, 30 + bob, 13 + x, 39 + y);
        at(x, y, () =>
          hinge(12, 39, defend * sign * 0.3 + cast * 1.8 + leap * sign * 0.99, () => {
            shape(ice[0], 5, 33, 16, 31, 21, 37, 17, 46, 12, 49, 4, 46, 2, 42);
            shape(ice[3], 6, 34, 15, 32, 19, 37, 16, 45, 12, 47, 4, 45, 3, 41);
            for (let i = 0; i < 3; i++) {
              const x = 4 + 4 * i,
                y = 37 + i;
              box(blue[1], x, y, 5, 9);
              box(ice[3], x, y, 4, 7);
              box(ice[5], x, y, 3, 4);
              line(white, x, y + 1, x + 1, y, x + 2, y);
            }
            shape(blue[1], 12, 37, 16, 35, 19, 38, 17, 42, 13, 42, 11, 40);
            shape(ice[4], 13, 37, 16, 36, 18, 38, 16, 41, 13, 40);
            line(gold[4], 4, 35, 10, 34, 16, 34);
          }),
        );
        const d = (frame + sign * 5 + 16) % 16;
        if (d < 12) spark(ice[4], 6 + round(2 * cos(t)), 29 - 2 * d, d < 6 ? 1 : 2);
        sign = -sign;
      });
    }

    function shade() {
      const bob = round(2 * sin(t) + brace - 6 * cast + windup),
        curl = round(3 * cos(t));
      at(-4 * leap + 4 * hurt, bob, () => {
        for (let j = 0; j < 4; j++) {
          const k = round(4 * sin(t + j) + 11 * leap - 5 * cast + sin(j) * 5 * brace);
          at(13 + j * 7, 38 - (j % 2) * 4, () => {
            shape(violet[0], 0, 0, 10, 0, 8 + k, 9, 13 + k, 14, 21 + k, 12, 17 + k, 18, 11 + k, 20, 1 + k, 16, -2 + k, 10);
            shape(violet[2], 1, 1, 8, 1, 5 + k, 9, 10 + k, 15, 16 + k, 16, 19 + k, 14, 16 + k, 18, 11 + k, 18, 2 + k, 15, k, 10);
            line(violet[4], 1 + k, 11, 6 + k, 16, 12 + k, 18, 17 + k, 17);
          });
        }
        shape(violet[1], 24, 22, 42, 21, 52, 29, 56, 42, 48, 38, 51, 44, 42, 42, 37, 48, 20, 44, 13, 37, 9, 40, 9, 29);
        shape(violet[0], 18, 28, 38, 25, 46, 35, 38, 38, 38, 43, 30, 41, 24, 46, 18, 40);
        shape(violet[2], 20, 24, 20, 43, 14, 36, 10, 37, 13, 29);
        shape(violet[3], 35, 33, 48, 26, 53, 36, 43, 32, 46, 39, 41, 36, 34, 41);
        for (let j = 0; j < 5; j++) {
          box(gold[1], 15 + j * 6, 32 + round(sin(j * 0.82) * 5), 5, 4);
          box(gold[4], 16 + j * 6, 32 + round(sin(j * 0.82) * 5), 3, 2);
        }
        gem(gold, 27, 38, 5, 6);
        gem(pink, 27, 38, 3, 4);
        at(-4 * attack + 3 * hurt, 4 * brace - 4 * cast, () =>
          hinge(27, 23, -0.2 * leap + 0.29 * hurt, () => {
            shape(
              violet[0],
              14,
              25,
              16,
              15,
              23,
              8,
              34,
              4,
              43,
              5,
              52,
              11,
              55,
              17 + curl,
              49,
              14 + curl,
              46,
              18,
              45,
              25,
              52,
              27,
              37,
              34,
              24,
              32,
            );
            shape(
              violet[2],
              16,
              23,
              18,
              15,
              24,
              9,
              34,
              5,
              44,
              7,
              51,
              11,
              53,
              15 + curl,
              45,
              12 + curl,
              43,
              22,
              45,
              26,
              49,
              27,
              35,
              32,
              22,
              29,
            );
            shape(violet[4], 18, 17, 24, 10, 34, 6, 45, 8, 33, 8, 27, 12, 33, 12, 23, 17);
            line(violet[5], 20, 15, 25, 10, 34, 6);
            shape(violet[1], 18, 16, 27, 12, 39, 18, 41, 24, 39, 29, 31, 33, 22, 31, 15, 26);
            shape(ink, 18, 18, 26, 14, 35, 18, 38, 25, 30, 31, 22, 30, 15, 25);
            line(pink[3], 16, 20, 18, 17, 26, 13, 36, 18, 38, 22);
            if (!blink) {
              shape(pink[4], 17, 21, 23, 23, 22, 26, 19, 25);
              shape(pink[4], 27, 23, 35, 20, 32, 25, 28, 26);
              box(pink[6], 20, 23, 2, 2);
              box(pink[6], 29, 23, 3, 2);
            }
            gem(gold, 26, 13, 3, 4);
          }),
        );
      });
      let dir = 1;
      pair(() => {
        const x = (dir === 1 ? -14 : 11) * attack + 14 * defend - 5 * cast - 4 * hurt;
        const y = dir * curl - 16 * defend - 27 * cast - 6 * leap + 11 * fallen;
        at(x, y, () =>
          hinge(10, 35, idle ? 0.16 * sin(t * 2 + dir) : (dir === 1 ? 1.63 : -0.5) * leap + 2.6 * cast - 0.5 * defend, () => {
            shape(violet[0], 4, 33, 11, 28, 16, 31, 18, 38, 11, 44, 6, 41);
            shape(violet[3], 6, 33, 11, 30, 14, 31, 16, 38, 11, 42, 7, 40);
            for (let j = 0; j < 3; j++) {
              const x = 5 + j * 4,
                y = 35 + j;
              tube([ink, violet[3], violet[5]], 2, x, y, x - 1, y + 5, x + 1 + (j - 1) * 3 * cast, y + 8 - dir * breath + 5 * leap);
            }
            line(pink[4], 5, 34, 8, 31, 11, 31);
            if (cast > 0.48) {
              disk(pink[2], 9, 52, 5);
              disk(pink[4], 9, 52, 3);
              spark(pink[6], 9, 52, 5);
            }
          }),
        );
        const h = (frame + dir * 4 + 16) % 16;
        if (h < 11) spark(pink[4], 6 + dir * breath, 27 - h * 2, h < 6 ? 2 : 1);
        dir = -1;
      });
    }
    function eye() {
      const bob = round(2 * sin(t) - 4 * cast + 4 * fallen),
        gaze = round(2 * cos(t) - 4 * leap + 3 * hurt);
      at(-3 * leap + 4 * hurt, bob, () => {
        let dir = 1;
        pair(() => {
          for (let n = 0; n < 3; n++) {
            const k = round(2 * sin(t + dir * n)),
              w = round(2 * cos(t + n * 2));
            const arm = [
              [23, 21, 15, 18, 9, 11 + k, 5, 10 + k, 4, 15 + w, 7, 16 + w],
              [17, 31, 12, 38 + k, 5, 39 + k, 4, 33, 6, 30 + w],
              [25, 42, 21, 51, 14, 54 + w, 9, 52 + w, 8, 48 + k, 11, 46 + k],
            ][n];
            // Tips uncurl toward the target or knot up protectively around the eyelids.
            for (let k = 2; k < arm.length; k += 2) {
              const weight = k / (arm.length - 2);
              arm[k] += weight * ((dir === 1 ? -17 : -4) * leap - 7 * cast + 14 * brace + 4 * windup);
              arm[k + 1] += weight * ((1 - n) * (14 * leap - 10 * cast + 9 * brace) + 3 * wince);
            }
            const [x, y] = arm.slice(-2);
            tube([ink, violet[1], violet[3], pink[3]], 3, ...arm.slice(0, -2));
            tube([ink, violet[2], pink[4]], 2, ...arm.slice(-4));
            disk(pink[4], x, y, 1);
            box(pink[6], x, y);
          }
          shape(violet[1], 32, 40, 19, 42, 17, 48, 23, 45, 25, 55, 32, 48);
          shape(pink[3], 30, 41, 24, 46, 25, 52, 28, 47);
          dir = -1;
        });
        disk(violet[0], 31, 30, 21, 18);
        disk(pink[2], 31, 31, 20, 16);
        disk(pink[4], 31, 31, 19, 14);
        disk(pink[6], 30, 30, 17, 13);
        disk(white, 29, 29, 16, 11);
        line(pink[4], 13, 28, 16, 29, 18, 33, 21, 35);
        line(pink[4], 47, 33, 42, 35, 41, 38, 38, 39);
        line(pink[4], 44, 35, 42, 32, 39, 31);
        at(gaze, 0, () => {
          disk(ink, 26, 31, 10, 12);
          disk(red[3], 26, 31, 9, 11);
          disk(gold[3], 26, 32, 8, 10);
          disk(gold[5], 26, 32, 7, 8);
          const pupil = idle ? round(3 + sin(t)) : round(3 - 2 * cast + 2 * leap);
          shape(ink, 25, 21, 26 + pupil, 31, 25, 41, 25 - pupil, 31);
          box(white, 20, 27, 4, 4);
          box(white, 21, 26, 2);
          box(white, 30, 35, 2, 2);
          if (cast > 0.3) spark(pink[5], 25, 31, round(9 * cast));
        });
        const lid =
          action.step || fallen
            ? round(8 * defend + 10 * wince + 4 * windup - 3 * cast)
            : frame === 10
              ? 10
              : frame === 9 || frame === 11
                ? 5
                : 0;
        pair(() => {
          shape(violet[0], 9, 27, 12, 17, 19, 15, 17, 7, 27, 12, 31, 5, 34, 24 + lid, 18, 22 + lid, 12, 26 + round(lid * 0.6));
          shape(violet[3], 11, 25, 14, 18, 22, 18, 19, 11, 28, 15, 31, 8, 32, 22 + lid, 18, 20 + lid, 13, 23 + round(lid * 0.6));
          line(violet[5], 14, 19, 22, 18, 19, 11, 27, 15);
          line(pink[5], 13, 24 + round(lid * 0.6), 19, 21 + lid, 31, 24 + lid);
          shape(violet[1], 11, 37 - round(lid * 0.7), 18, 42 - lid, 28, 43 - lid, 32, 41 - lid, 32, 48, 20, 46, 13, 42);
          line(pink[3], 13, 40 - round(lid * 0.6), 21, 44 - lid, 31, 42 - lid);
        });
        gem(gold, 31, 15 + round(lid * 0.45), 5, 7);
        gem(pink, 31, 15 + round(lid * 0.45), 3, 5);
      });
    }

    // Cache each frame with a one-pixel contour.
    ({ cap, hornet, boar, wolf, owl, guard, hound, shade, eye })[id]();
    const image = ctx.getImageData(0, 0, W, H);
    const d = image.data;
    const covered = (i) => d[i + 3] === 255;
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        if (covered(i)) continue;
        if (
          (x > 0 && covered(i - 4)) ||
          (x < W - 1 && covered(i + 4)) ||
          (y > 0 && covered(i - 4 * W)) ||
          (y < H - 1 && covered(i + 4 * W))
        ) {
          d[i] = 14;
          d[i + 1] = 11;
          d[i + 2] = 29;
          d[i + 3] = 254;
        }
      }
    ctx.putImageData(image, 0, 0);
    return sheet;
  }
  const speeds = { cap: 10, hornet: 18, boar: 10, wolf: 10, owl: 10, guard: 10, hound: 10, shade: 10, eye: 10 };
  window.drawMonster = function (ctx, id, x, y, size, t = 0, pose = 'idle', phase = 0) {
    if (!Object.hasOwn(speeds, id)) return previous(ctx, id, x, y, size, t, pose, phase);
    const action = window.pixelPose(pose, phase);
    const frame = pose === 'idle' ? Math.floor(t * speeds[id]) & 15 : action.frame * 2;
    const key = id + '-' + pose + '-' + (pose === 'idle' ? frame : action.step);
    if (!frames.has(key)) {
      if (frames.size >= 192) frames.delete(frames.keys().next().value);
      frames.set(key, paint(id, frame, action));
    }
    const extra = frames.get(key).height === N ? 0 : Math.round((size * pad) / N);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(
      frames.get(key),
      Math.round(x - size / 2) - extra,
      Math.round(y - size) - extra,
      Math.round(size) + extra * 2,
      Math.round(size) + extra,
    );
    ctx.restore();
  };
})();
