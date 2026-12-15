/* Hand-drawn pixel sprites. Each item uses a 64-square grid. Scan conversion
   happens once per design, then adjacent pixels become compact SVG paths.
   This keeps the reward cards crisp in a scaled or offline game. */
const Relics = (() => {
  'use strict';
  const ramp = (s) => s.split(' ').map((hex) => '#' + hex);
  const ink = '#180f2c',
    white = '#fffde6';
  // Dark outline, deep shade, shadow, body, light, gleam, highlight.
  const gold = ramp('461332 7c2b21 c46127 f39936 ffc754 ffe595 fff7cf');
  const steel = ramp('191431 29244f 464475 697bb1 98b9db cceaf6 fffdf0');
  const red = ramp('371132 7d1348 c62146 f3453a ff7751 ffa880 ffe5b9');
  const aqua = ramp('13123e 172980 2058bf 1994ea 2ec6ff 83f8ff d9fffc');
  const mint = ramp('16123c 134166 006476 00a38b 2cdeb3 8bffd7 d6fff4');
  const lime = ramp('20143c 0c3e55 117655 48b840 9be535 daff77 f5ffd2');
  const pink = ramp('351344 6a1b63 a32b70 ea4279 ff74a7 ffb4c7 fff1e1');
  const violet = ramp('210f44 421673 7222bb 9d53f6 bc8fff e8bcff fff1fc');
  const ember = ramp('5c1343 ab1646 de3923 ff7625 ffc027 fff063 ffffd0');
  const heroPaint = [red, aqua, gold, mint, violet, lime];
  const cache = new Map();
  let serial = 0;

  function canvas() {
    const grid = Array.from({ length: 64 }, () => Array(64).fill(''));
    let matrix = [1, 0, 0, 1, 0, 0];
    function stamp(x, y, angle, scale, draw) {
      const save = matrix;
      const [a, b, c, d, e, f] = save;
      const t = (angle * Math.PI) / 180,
        i = Math.cos(t) * scale,
        j = Math.sin(t) * scale;
      matrix = [
        a * i + c * j,
        b * i + d * j,
        c * i - a * j,
        d * i - b * j,
        a * x + c * y + e,
        b * x + d * y + f,
      ];
      draw();
      matrix = save;
    }
    function mirror(draw) {
      draw();
      const [a, b, c, d, e, f] = matrix;
      matrix = [-a, -b, c, d, e, f];
      draw();
      matrix = [a, b, c, d, e, f];
    }
    function points(coords) {
      const [a, b, c, d, e, f] = matrix;
      const result = [];
      for (let i = 0; i < coords.length; i += 2) {
        const x = coords[i],
          y = coords[i + 1];
        result.push([a * x + c * y + e, b * x + d * y + f]);
      }
      return result;
    }
    function plot(x, y, color) {
      if (x >= 0 && x < 64 && y >= 0 && y < 64) grid[y][x] = color;
    }
    function stroke(color, pts, width) {
      const radius = Math.max(0, Math.round((width * Math.hypot(matrix[0], matrix[1]) - 1) / 2));
      for (let i = 1; i < pts.length; i++) {
        const [x, y] = pts[i - 1],
          dx = pts[i][0] - x,
          dy = pts[i][1] - y;
        const steps = Math.ceil(Math.max(Math.abs(dx), Math.abs(dy))) || 1;
        for (let k = 0; k <= steps; k++) {
          const u = Math.round(x + (dx * k) / steps),
            v = Math.round(y + (dy * k) / steps);
          if (!radius) plot(u, v, color);
          else
            for (let r = -radius; r <= radius; r++)
              for (let s = -radius; s <= radius; s++)
                if (r * r + s * s <= radius * radius + 0.5) plot(u + r, v + s, color);
        }
      }
    }
    function line(color, coords, width = 1) {
      stroke(color, points(coords), width);
    }
    function poly(color, coords, edge = null) {
      const pts = points(coords);
      const ys = pts.map((p) => p[1]);
      const bottom = Math.min(63, Math.ceil(Math.max(...ys)));
      for (let y = Math.max(0, Math.floor(Math.min(...ys))); y <= bottom; y++) {
        const cuts = [];
        for (let i = 0; i < pts.length; i++) {
          const [ax, ay] = pts[i],
            [bx, by] = pts[(i + 1) % pts.length];
          if ((ay <= y && by > y) || (ay > y && by <= y))
            cuts.push(ax + ((bx - ax) * (y - ay)) / (by - ay));
        }
        cuts.sort((a, b) => a - b);
        for (let i = 0; i + 1 < cuts.length; i += 2) {
          const start = Math.max(0, Math.ceil(cuts[i])),
            end = Math.min(63, Math.floor(cuts[i + 1]));
          for (let x = start; x <= end; x++) grid[y][x] = color;
        }
      }
      if (edge) stroke(edge, [...pts, pts[0]], 1);
    }
    function oval(color, x, y, r, s = r, edge = null) {
      const pts = [];
      for (let i = 0; i < 32; i++) {
        const t = (i * Math.PI) / 16;
        pts.push(x + r * Math.cos(t), y + s * Math.sin(t));
      }
      poly(color, pts, edge);
    }
    function block(color, x, y, w, h, edge) {
      poly(color, [x, y, x + w, y, x + w, y + h, x, y + h], edge);
    }
    function paths() {
      // One pixel of plum keyline holds the silhouette against light cards.
      const layers = new Map();
      const colorAt = (x, y) => {
        if (grid[y][x]) return grid[y][x];
        return grid[y - 1]?.[x] || grid[y + 1]?.[x] || grid[y][x - 1] || grid[y][x + 1] ? ink : '';
      };
      for (let y = 0; y < 64; y++) {
        let x = 0;
        while (x < 64) {
          const color = colorAt(x, y),
            a = x++;
          if (!color) continue;
          while (x < 64 && colorAt(x, y) === color) x++;
          const len = x - a;
          layers.set(
            color,
            (layers.get(color) || '') + 'M' + a + ' ' + y + 'h' + len + 'v1h-' + len + 'Z',
          );
        }
      }
      return [...layers].map(([color, d]) => '<path fill="' + color + '" d="' + d + '"/>').join('');
    }
    return { stamp, mirror, line, poly, oval, block, paths };
  }

  function illustrate(name, cls) {
    const { stamp, mirror, line, poly, oval, block, paths } = canvas();
    const hero = heroPaint[cls] || gold;
    let glow = hero;
    // Coordinates are relative to the item's centre.
    function spark(x, y, r = 3, c = white) {
      line(c, [x - r + 1, y, x + r - 1, y]);
      line(c, [x, y - r, x, y + r]);
      if (r >= 4) block(c, x - 1, y - 1, 2, 3);
    }
    function jewel(x, y, r, p = hero) {
      oval(p[0], x, y, r + 1);
      oval(p[1], x, y, r);
      oval(p[3], x, y - 0.5, r - 0.55);
      oval(p[4], x - 0.5, y - r * 0.25, r * 0.74, r * 0.57);
      line(p[5], [x - r * 0.7, y + r * 0.4, x, y + r * 0.7, x + r * 0.6, y + r * 0.35]);
      oval(p[6], x - r * 0.33, y - r * 0.42, Math.max(0.5, r * 0.3));
    }
    function shard(x, y, size, angle, p) {
      stamp(x, y, angle, size, () => {
        poly(p[2], [0, -12, 6, -4, 6, 4, 0, 10, -6, 4, -6, -4], p[0]);
        poly(p[4], [-5, -4, 0, -11, 1, -5, -1, 6, -5, 3]);
        poly(p[3], [1, -5, 5, -4, 5, 4, 0, 8]);
        poly(p[5], [0, -10, -1, -3, -5, 1, -5, -4]);
        poly(p[6], [1, -9, 5, -4, 2, -5]);
        line(p[1], [-5, 3, -1, 5, 5, 3]);
        line(p[4], [-3, 5, 0, 8, 4, 4]);
        line(white, [-4, -3, -2, -6]);
      });
    }
    function fire(x, y, size, angle, p = ember) {
      stamp(x, y, angle, size, () => {
        poly(
          p[2],
          [
            -1, -18, 5, -12, 6, -4, 10, -9, 12, 1, 10, 9, 5, 12, -4, 13, -11, 8, -13, 1, -9, -10, -7, -4,
            -3, -9, 0, -14,
          ],
          p[0],
        );
        poly(p[3], [-1, -13, 3, -6, 4, 0, 10, -5, 10, 4, 5, 10, 1, 11, -8, 9, -11, 2, -9, -6, -7, 1]);
        poly(p[4], [-1, -9, 4, 3, 8, -1, 7, 6, 3, 11, -4, 10, -9, 4, -8, 0, -5, 3]);
        poly(p[5], [0, -4, 1, 4, 5, 3, 4, 9, 1, 11, -4, 9, -5, 6]);
        poly(p[6], [-1, 2, 2, 7, 1, 10, -3, 9]);
        line(p[5], [-7, -4, -3, -10]);
      });
    }
    function band(x, y, w, h, p = gold) {
      block(p[2], x, y, w, h, ink);
      line(p[5], [x + 1, y + 1, x + w - 1, y + 1]);
      line(p[3], [x + 2, y + h - 1, x + w - 2, y + h - 1]);
      block(p[4], x + w * 0.23, y + 1, w * 0.24, h - 1);
      line(p[6], [x + w * 0.23, y + 1, x + w * 0.4, y + 1]);
      line(p[1], [x + w - 2, y + 2, x + w - 2, y + h - 1]);
    }
    function skull(x, y, size) {
      stamp(x, y, 0, size, () => {
        poly(gold[3], [-6, -4, -3, -7, 3, -7, 7, -3, 7, 2, 4, 4, 3, 8, -3, 8, -4, 4, -7, 2], ink);
        poly(gold[5], [-5, -4, -2, -6, 3, -6, 5, -3, 5, 2, 2, 5, -4, 3, -6, 1]);
        poly(white, [-4, -4, 0, -6, 3, -4, 4, -1, -5, 1]);
        mirror(() => {
          poly(ink, [1, 0, 5, -2, 5, 2, 2, 3, 1, 2]);
          line(ink, [1, 6, 1, 7]);
        });
        line(ink, [0, 3, 0, 4]);
      });
    }
    function bottle(x, y, angle, size, p, emblem) {
      stamp(x, y, angle, size, () => {
        poly(
          aqua[1],
          [
            -8, -20, 8, -20, 8, -9, 17, 0, 19, 10, 17, 17, 11, 23, -10, 23, -17, 18, -19, 10, -17, 0, -8,
            -9,
          ],
          ink,
        );
        poly(aqua[3], [-7, -18, 6, -18, 7, -8, 16, 1, 18, 8, 13, 17, -13, 17, -18, 11, -16, 0, -7, -9]);
        poly(aqua[5], [-6, -18, 1, -18, 1, -9, -4, -3, -13, 4, -15, 2, -6, -9]);
        poly(aqua[2], [2, -17, 5, -17, 5, -7, 12, -1, 2, 1]);
        poly(p[1], [-16, 5, -9, 1, 10, 4, 16, 0, 17, 12, 12, 19, 7, 21, -11, 20, -17, 13]);
        poly(p[3], [-16, 5, -6, 1, 8, 5, 14, 2, 13, 13, 7, 18, -5, 19, -14, 16, -16, 13]);
        poly(p[4], [-15, 6, -7, 3, 0, 5, 8, 6, 11, 4, 9, 12, 4, 16, -5, 16, -12, 13]);
        line(p[5], [-15, 4, -9, 1, 7, 4, 15, 1], 3);
        line(p[6], [-13, 4, -9, 2, 0, 3]);
        line(aqua[5], [-15, 16, -11, 20, -4, 21, 7, 21, 12, 18]);
        line(aqua[6], [-16, 8, -15, 1, -9, -5], 3);
        line(white, [-13, 2, -11, -2]);
        line(aqua[5], [11, -4, 15, 1, 17, 8]);
        line(white, [-16, 11, -15, 13]);
        band(-7, -27, 14, 7);
        band(-10, -22, 20, 5, steel);
        band(-9, -14, 18, 4);
        jewel(0, -12, 3, hero);
        emblem();
      });
    }

    function fan(n, draw, angle = 0) {
      for (let i = 0; i < n; i++) stamp(0, 0, angle + (360 * i) / n, 1, draw);
    }
    function wing(x, y, angle, size, p = steel) {
      stamp(x, y, angle, size, () => {
        poly(
          p[2],
          [
            0, 0, -6, 8, -13, 9, -10, 5, -19, 3, -15, 1, -22, -2, -19, -5, -26, -10, -28, -20, -20, -14,
            -9, -13, -3, -9,
          ],
          ink,
        );
        poly(
          p[4],
          [
            -2, -1, -5, 5, -11, 7, -7, 2, -16, 2, -12, -2, -20, -3, -16, -7, -25, -11, -27, -18, -18,
            -13, -9, -12, -4, -9,
          ],
        );
        line(p[6], [-25, -16, -18, -12, -9, -11, -4, -7], 3);
        line(p[5], [-18, -5, -11, -5, -5, -2], 3);
        line(p[6], [-15, 0, -9, 0, -5, 1]);
        line(p[2], [-20, -7, -11, -7, -5, -4]);
        line(p[1], [-15, -2, -9, -2, -5, 0]);
        line(p[2], [-11, 4, -6, 2]);
        poly(gold[3], [-3, -1, -8, -8, -2, -6, 2, -2, -1, 4, -6, 6], gold[1]);
        line(gold[5], [-6, -6, -2, -4, 0, -2]);
      });
    }
    function heart(x, y, size, p = pink) {
      stamp(x, y, 0, size, () => {
        poly(
          p[1],
          [
            0, -8, 5, -13, 12, -13, 17, -8, 17, 0, 14, 6, 0, 18, -15, 5, -17, 0, -17, -8, -12, -13, -6,
            -13,
          ],
          ink,
        );
        poly(
          p[3],
          [0, -7, 6, -12, 11, -12, 15, -8, 15, 0, 10, 6, 0, 15, -15, 2, -16, -7, -12, -12, -6, -12],
        );
        poly(p[4], [-15, -5, -11, -11, -6, -11, -1, -7, -4, 2, 1, 10, -12, 1]);
        poly(p[4], [2, -5, 7, -11, 12, -10, 14, -5, 9, -3, 4, -1]);
        line(p[5], [-13, -6, -10, -9, -7, -9], 3);
        line(p[6], [-12, -7, -10, -9], 2);
        line(p[5], [0, 13, 10, 5, 13, 0]);
        line(p[6], [7, -9, 10, -9]);
      });
    }
    function cross(x, y, size, p = gold) {
      stamp(x, y, 0, size, () => {
        poly(
          p[3],
          [-3, -11, 3, -11, 3, -4, 10, -4, 10, 3, 3, 3, 3, 12, -3, 12, -3, 3, -10, 3, -10, -4, -3, -4],
          p[0],
        );
        block(p[5], -2, -10, 4, 20);
        block(p[5], -9, -3, 18, 4);
        line(p[6], [-1, -9, -1, 9]);
        line(p[6], [-8, -2, 7, -2]);
        line(p[2], [2, 10, 2, 2, 8, 2]);
      });
    }
    function shield(x, y, size, p = hero) {
      stamp(x, y, 0, size, () => {
        poly(
          gold[2],
          [-20, -16, -8, -19, 0, -24, 8, -19, 20, -16, 19, 4, 12, 15, 0, 24, -12, 15, -19, 4],
          ink,
        );
        poly(
          gold[4],
          [-19, -15, -8, -18, 0, -22, 7, -18, 18, -15, 17, 3, 11, 13, 0, 21, -12, 12, -18, 4],
        );
        poly(
          p[1],
          [-16, -13, -7, -15, 0, -19, 8, -15, 16, -13, 14, 4, 8, 12, 0, 18, -9, 11, -15, 3],
          ink,
        );
        poly(p[3], [-15, -12, -6, -14, 0, -18, 13, -12, 11, 1, 7, 8, 0, 16, -8, 9, -14, 2]);
        poly(p[4], [-14, -12, 0, -17, 0, 15, -7, 8, -12, 1]);
        poly(p[5], [-13, -11, -1, -16, -5, -6, -12, -2]);
        line(gold[6], [-19, 3, -19, -15, -8, -18, 0, -22, 7, -18]);
        line(gold[5], [6, 17, 12, 12, 16, 6]);
        mirror(() => jewel(-16, -13, 1.8, steel));
      });
    }
    function blade(x, y, angle, size, p = steel) {
      stamp(x, y, angle, size, () => {
        poly(p[2], [0, -33, 6, -23, 5, 6, 0, 10, -5, 6, -6, -23], ink);
        poly(p[4], [0, -31, 4, -22, 4, 4, 0, 6, -4, 4, -5, -22]);
        poly(p[5], [0, -31, 0, 6, -4, 4, -5, -22]);
        poly(p[3], [1, -24, 4, -18, 4, 4, 1, 6]);
        line(p[6], [-5, -21, -4, -1]);
        line(white, [0, -28, 0, 1]);
        band(-3, 7, 6, 18, hero);
        line(gold[4], [-2, 13, 2, 15, -2, 18, 2, 20]);
        poly(gold[3], [-15, 1, -9, 5, 0, 3, 9, 5, 15, 1, 13, 8, 2, 11, -2, 11, -13, 8], ink);
        line(gold[5], [-13, 4, -9, 6, 0, 4, 9, 6, 13, 4], 3);
        line(gold[6], [-12, 4, -9, 6, -4, 5]);
        jewel(0, 7, 4, hero);
        jewel(0, 26, 3, gold);
      });
    }
    function sun(p = gold) {
      fan(8, () => {
        poly(p[3], [0, -28, 3, -16, 0, -11, -3, -16], p[0]);
        line(p[5], [-1, -18, 0, -25, 0, -15]);
      });
      oval(p[2], 0, 0, 17, 17, ink);
      oval(p[4], -1, -1, 15);
      oval(p[5], -2, -2, 13);
      oval(p[6], -3, -3, 10);
    }
    function eye(x, y, size, p = hero) {
      stamp(x, y, 0, size, () => {
        poly(gold[4], [-24, 0, -9, -12, 0, -14, 9, -12, 24, 0, 9, 12, 0, 14, -10, 12], ink);
        poly(steel[4], [-21, 0, -9, -9, 0, -11, 8, -9, 21, 0, 9, 8, 0, 11, -10, 9], ink);
        poly(white, [-18, 0, -8, -6, 1, -8, 10, -6, 18, -1, 9, 6, -6, 7]);
        jewel(0, 0, 10, p);
        oval(ink, 0, 0, 5, 7);
        spark(-3, -4, 4);
        spark(6, 4, 2);
        line(gold[6], [-20, -3, -8, -12, 1, -13]);
      });
    }

    function ring(x, y, r, p = gold) {
      stamp(x, y, 0, r / 20, () => {
        const arc = (a, b, radius) =>
          Array.from({ length: 24 }, (_, i) => {
            const t = ((a + ((b - a) * i) / 23) * Math.PI) / 180;
            return [Math.cos(t) * radius, Math.sin(t) * radius];
          }).flat();
        line(ink, arc(0, 360, 20), 9);
        line(p[2], arc(0, 360, 20), 7);
        line(p[4], arc(0, 360, 21), 3);
        line(p[5], arc(187, 294, 20), 5);
        line(p[6], arc(227, 269, 21), 3);
        line(p[5], arc(17, 78, 20), 3);
        line(p[1], arc(40, 180, 17));
      });
    }
    function bolt(x, y, size, p = gold) {
      stamp(x, y, 0, size, () => {
        poly(p[4], [9, -19, -12, 3, -3, 3, -9, 19, 12, -4, 3, -4], ink);
        poly(p[5], [6, -14, -9, 2, 0, 1, -5, 12, 8, -2, -1, -1]);
        line(p[6], [3, -9, -6, 1, 4, 0, -2, 7]);
      });
    }
    function star(x, y, size, p = gold) {
      stamp(x, y, 0, size, () => {
        fan(4, () => {
          poly(p[4], [0, -16, 4, -4, 0, 1, -4, -4], p[0]);
          poly(p[6], [0, -14, 0, 0, -3, -4]);
        });
        jewel(0, 0, 4, hero);
      });
    }
    function cloak(p, fabric) {
      poly(
        p[1],
        [
          0, -24, 13, -18, 19, -5, 26, 17, 17, 15, 14, 23, 5, 22, 0, 27, -13, 21, -27, 23, -18, -3, -12,
          -19,
        ],
        ink,
      );
      poly(
        p[2],
        [-13, -14, 9, -19, 16, -5, 23, 15, 15, 11, 13, 20, 4, 17, -1, 24, -9, 17, -25, 21, -17, 1],
      );
      poly(p[3], [-10, -7, -12, 11, -8, 15, -22, 18, -15, -2]);
      poly(p[3], [7, -8, 14, 0, 18, 11, 11, 11, 9, 16, 5, 3]);
      poly(ink, [0, -19, 7, -8, 2, 3, 1, 19, -2, 24, -7, 8, -8, -6]);
      line(p[4], [-15, -2, -20, 15, -15, 13]);
      line(gold[4], [-25, 20, -11, 16, -5, 20, -9, 7, -9, -8]);
      line(gold[4], [10, -7, 6, 3, 11, 18, 16, 12, 22, 14]);
      fabric();
      poly(p[3], [-16, -7, -13, -18, -5, -26, 5, -26, 13, -19, 16, -7, 0, 2], ink);
      poly(ink, [-11, -11, -4, -20, 4, -20, 11, -11, 0, -4], p[5]);
      line(p[5], [-13, -14, -7, -23, -3, -24, 3, -24]);
      line(gold[3], [-15, -9, 0, -1, 15, -9], 3);
      line(gold[5], [-15, -10, 0, -2, 15, -10]);
      jewel(0, -2, 4, hero);
    }
    stamp(31.5, 31.5, 0, 1, () => {
      switch (name) {
        case 'Catalyst':
          glow = lime;
          // A bubbling flask of luminous reagent.
          bottle(0, 4, -14, 0.88, lime, () => {
            oval(lime[5], -9, 9, 3, 3, lime[2]);
            oval(lime[6], -10, 8, 1.5);
            oval(lime[5], 7, 14, 2);
            oval(lime[6], 4, 10, 1);
          });
          oval(lime[2], 15, -13, 6, 6, ink);
          oval(lime[4], 15, -14, 5);
          oval(lime[5], 14, -15, 3);
          spark(13, -16, 2);
          jewel(20, -23, 2, lime);
          jewel(22, -7, 2, mint);
          jewel(-20, -7, 3, lime);
          spark(-14, 1, 4);
          break;
        case 'Volatile Mix':
          glow = ember;
          fire(-14, -6, 1, -30);
          fire(17, -2, 0.94, 32);
          fire(4, -14, 0.8, 12);
          bottle(0, 5, 16, 0.88, ember, () => {
            poly(red[1], [-6, 11, 3, 1, 2, 8, 9, 7, -3, 18, -1, 11], gold[1]);
            line(white, [2, 4, -4, 10, 4, 9, -1, 15]);
          });
          spark(-7, -9, 4);
          break;
        case 'Quick Fuse':
          glow = ember;
          line(ink, [3, -9, -1, -18, 5, -23, 15, -17, 20, -20], 5);
          line(gold[4], [3, -9, -1, -18, 5, -23, 15, -17, 20, -20], 3);
          line(gold[6], [1, -12, -1, -19, 5, -23, 14, -18]);
          fire(20, -19, 0.5, 23);
          spark(20, -18, 5);
          stamp(-4, 6, 18, 1, () => {
            band(-7, -22, 14, 8);
            oval(steel[0], 0, 1, 20, 20, ink);
            oval(steel[1], -2, 0, 18);
            oval(steel[2], -4, -4, 14);
            oval(steel[3], -6, -8, 9, 7);
            line(steel[5], [-16, 1, -15, -7, -10, -13, -5, -15], 3);
            line(ember[3], [-4, 19, 8, 17, 14, 12, 18, 5], 3);
            line(ember[5], [10, 15, 14, 11, 17, 4]);
            skull(1, 1, 1.4);
            spark(-12, -11, 4);
          });
          break;
        case 'Viper Flask':
          glow = mint;
          bottle(-3, 3, -18, 0.94, mint, () => skull(1, 10, 0.77));
          line(lime[0], [4, 24, 19, 19, 20, 9, 8, 1, 7, -7, 15, -11, 20, -10], 9);
          line(lime[2], [4, 24, 19, 19, 20, 9, 8, 1, 7, -7, 15, -11, 20, -10], 7);
          line(lime[4], [4, 22, 17, 18, 18, 10, 7, 2, 6, -6, 14, -12, 20, -11], 3);
          line(lime[5], [8, 21, 16, 18, 17, 11, 12, 7]);
          poly(lime[3], [12, -12, 14, -19, 22, -20, 28, -14, 23, -8, 16, -8], ink);
          poly(lime[5], [14, -13, 17, -18, 22, -19, 26, -14]);
          poly(ink, [17, -15, 23, -13, 19, -12]);
          line(red[4], [23, -9, 22, -4, 25, 0]);
          line(white, [17, -8, 18, -5, 19, -8]);
          spark(-14, -14, 4);
          break;
        case 'Ember Pouch':
          glow = ember;
          fire(15, -8, 0.95, 18);
          fire(-12, -9, 1, -19);
          fire(4, -13, 0.82, 8);
          poly(
            red[1],
            [
              -19, -14, -6, -9, 13, -12, 20, -16, 11, -5, 21, 9, 22, 17, 14, 23, 0, 26, -16, 23, -23, 17,
              -21, 5, -12, -6,
            ],
            ink,
          );
          poly(red[2], [-9, -8, 7, -10, 17, 9, 14, 19, -1, 24, -16, 20, -20, 13, -18, 6]);
          poly(red[3], [-11, -5, 3, -7, 9, 6, 6, 18, -11, 21, -19, 15, -17, 7]);
          poly(red[4], [-11, -4, -3, -7, -12, 7, -15, 14, -17, 11]);
          line(red[1], [-6, -5, -9, 4, -9, 11], 3);
          line(red[4], [7, -4, 14, 5, 15, 11]);
          line(gold[1], [-13, -7, -2, -5, 13, -8, 22, 3, 22, 10], 5);
          line(gold[4], [-13, -7, -2, -5, 13, -8, 22, 3, 22, 10], 3);
          line(gold[6], [-13, -8, -2, -6, 13, -9, 22, 2]);
          jewel(22, 10, 4, ember);
          jewel(-1, -5, 4, gold);
          line(gold[4], [-21, 14, -14, 20, 0, 23, 12, 20, 17, 16]);
          fire(0, 11, 0.58, 0);
          spark(-9, -7, 4);
          break;

        case 'exploit':
          // A broken bull's-eye struck through its weak centre.
          glow = red;
          stamp(-4, 4, 0, 1, () => {
            [22, 18, 14, 10, 6].forEach((r, i) => {
              oval(i === 0 ? gold[3] : i % 2 ? hero[2] : steel[4], 0, 0, r, r, ink);
              oval(i === 0 ? gold[5] : i % 2 ? hero[4] : steel[6], -1, -1, r - 1);
            });
            line(ink, [-17, -14, -11, -9, -13, -6, -5, -4, -2, 0, -12, 4, -8, 8, -17, 15]);
            line(ink, [3, 0, 10, 3, 14, 1, 21, 5], 2);
            jewel(0, 0, 4, red);
            stamp(0, 0, 45, 1, () => {
              line(ink, [0, 0, 0, -36], 5);
              line(gold[4], [0, 0, 0, -36], 3);
              poly(red[2], [0, -23, 6, -31, 6, -41, 0, -36, -6, -41, -6, -32], ink);
              line(gold[5], [0, -7, 0, -36]);
              line(red[4], [-5, -38, -1, -35, -5, -32, -5, -37]);
              poly(steel[5], [0, 0, -5, -10, 0, -7, 5, -10], ink);
            });
          });
          spark(-6, 3, 4);
          break;
        case 'opener':
          glow = ember;
          sun(ember);
          poly(hero[1], [-27, 6, -17, -3, -9, 2, -3, -2, 7, 3, 15, -5, 27, 6, 17, 12, -17, 12], ink);
          poly(hero[4], [-27, 6, -17, -3, -9, 3, -16, 1, -19, 6]);
          poly(hero[3], [7, 3, 15, -5, 16, 0, 20, 5]);
          block(hero[2], -17, 11, 34, 5);
          line(ember[5], [-23, 8, 22, 8], 3);
          line(ember[4], [-19, 13, 19, 13]);
          line(ember[4], [-11, 18, 11, 18]);
          line(ember[5], [-4, 22, 5, 22]);
          blade(0, 1, 32, 0.91, steel);
          spark(8, -16, 4);
          break;
        case 'finisher':
          glow = red;
          mirror(() => {
            poly(hero[2], [-9, -8, -18, -10, -26, -20, -26, -9, -22, 0, -12, 7], ink);
            line(hero[4], [-12, -6, -19, -8, -25, -16], 3);
            line(hero[5], [-16, -7, -21, -10]);
          });
          skull(0, 4, 2.55);
          line(red[1], [-23, 22, 1, -6, 0, -1, 23, -24, -4, 9, -3, 4, -23, 22], 5);
          line(red[4], [-23, 22, 0, -3, -1, 3, 23, -24], 3);
          line(white, [-19, 18, -2, -1, 0, 0, 21, -22]);
          spark(14, -14, 4);
          break;
        case 'focus':
          glow = aqua;
          mirror(() => {
            wing(-7, 5, 6, 0.75, hero);
            shard(-17, 11, 0.66, -34, aqua);
            shard(-12, -6, 0.72, -29, hero);
          });
          shard(0, -3, 1.82, 0, aqua);
          poly(gold[3], [-18, 6, -8, 11, 0, 19, 8, 11, 18, 6, 11, 19, 0, 26, -11, 19], ink);
          line(gold[6], [-15, 10, -8, 13, -2, 19]);
          jewel(0, 19, 5, hero);
          spark(-5, -12, 5);
          spark(15, -8, 3);
          break;
        case 'recover':
          glow = mint;
          mirror(() => wing(-7, -1, 6, 0.8, hero));
          heart(0, 2, 1.08, pink);
          cross(0, 5, 0.82, mint);
          mirror(() => {
            line(lime[1], [-20, 2, -22, 14, -13, 21, -1, 23], 3);
            line(lime[4], [-20, 2, -22, 14, -13, 21, -1, 23]);
            poly(lime[3], [-18, 19, -16, 11, -12, 15, -13, 20, -22, 22, -26, 18], lime[0]);
            line(lime[5], [-20, 20, -15, 18, -16, 14]);
          });
          spark(-10, -6, 4);
          break;
        case 'resolve':
          glow = red;
          shield(0, 1, 1, hero);
          line(ink, [3, -20, -3, -12, 3, -9, -1, -2, 6, 5, 1, 10, 4, 15, 1, 22], 3);
          line(ember[4], [3, -20, -3, -12, 3, -9, -1, -2, 6, 5, 1, 10, 4, 15, 1, 22]);
          heart(0, -1, 0.69, red);
          mirror(() => fire(-20, -3, 0.61, -22, ember));
          spark(-7, -5, 3);
          break;
        case 'counterguard':
          glow = hero;
          mirror(() => blade(0, 0, 43, 0.98, steel));
          shield(0, 4, 0.82, hero);
          poly(gold[3], [-12, 4, 0, -8, 12, 4, 6, 3, 6, 6, 0, 14, -6, 6, -6, 3], ink);
          line(gold[6], [-10, 3, 0, -6, 10, 3], 3);
          jewel(0, 4, 4, hero);
          spark(-16, -17, 4);
          break;
        case 'hunter':
          glow = ember;
          // Horned beast with a jewelled brow.
          mirror(() => {
            poly(steel[2], [-8, -11, -20, -14, -24, -25, -27, -15, -24, -5, -15, 3], ink);
            poly(gold[4], [-9, -10, -20, -13, -24, -21, -24, -12, -16, -4]);
            line(gold[6], [-25, -17, -23, -11, -17, -7]);
          });
          poly(
            hero[2],
            [
              0, -24, 7, -13, 19, -10, 15, 2, 22, 11, 13, 9, 10, 20, 0, 26, -10, 20, -13, 9, -22, 11,
              -15, 2, -19, -10, -7, -13,
            ],
            ink,
          );
          mirror(() => {
            poly(hero[4], [0, -21, -4, -14, -16, -9, -9, -1, 0, 4]);
            poly(ink, [-16, -6, -4, -1, -1, 6, -11, 3]);
            line(ember[4], [-11, -2, -6, 0, -5, 2], 3);
            line(ember[6], [-10, -2, -7, 0]);
            poly(hero[3], [-4, 5, -12, 6, -10, 13, -5, 10]);
            poly(steel[6], [-10, 12, -5, 14, -8, 22], ink);
            line(hero[5], [-14, -9, -7, -10, -2, -14]);
          });
          poly(hero[3], [-5, 8, 0, 3, 5, 8, 7, 14, 0, 17, -7, 14], ink);
          line(ink, [-4, 10, -2, 12]);
          line(ink, [4, 10, 2, 12]);
          jewel(0, -9, 5, gold);
          spark(-1, -10, 3);
          break;

        case 'slash':
          glow = ember;
          poly(red[2], [-25, 11, -17, -8, -3, -20, 15, -24, 8, -20, -8, -6, -17, 12], red[0]);
          poly(ember[4], [-24, 8, -16, -8, -3, -19, 12, -23, -8, -13, -16, -4]);
          poly(ember[3], [-5, 24, 13, 13, 25, -10, 22, 8, 11, 20], red[1]);
          line(gold[6], [3, 22, 16, 12, 23, -4]);
          blade(0, 1, 43, 1.06, steel);
          spark(13, -14, 5);
          break;
        case 'blunt':
          glow = aqua;
          stamp(0, 0, 34, 1, () => {
            band(-3, -10, 6, 35, steel);
            band(-4, 8, 8, 16, hero);
            band(-5, 21, 10, 5);
            band(-20, -19, 40, 19, steel);
            mirror(() => {
              band(-22, -21, 7, 23);
              line(aqua[6], [-18, -17, -18, -6]);
              block(steel[1], -13, -14, 6, 8);
              line(steel[4], [-13, -12, -8, -12]);
            });
            band(-8, -22, 16, 24);
            shard(0, -10, 0.95, 0, aqua);
          });
          poly(aqua[3], [-22, -9, -13, 1, -17, 0, -10, 10, -23, -2, -19, -1], aqua[0]);
          poly(aqua[4], [13, 19, 17, 12, 14, 13, 23, 6, 18, 15, 21, 14], aqua[0]);
          spark(3, -16, 4);
          spark(20, -7, 3);
          break;
        case 'piercing':
          glow = mint;
          mirror(() =>
            stamp(0, 0, 36, 1, () => {
              poly(steel[4], [0, -32, 6, 0, 3, 8, -3, 8, -6, 0], ink);
              poly(mint[3], [0, -30, 5, 1, 1, 6]);
              line(white, [-1, -24, -3, 0]);
              band(-3, 6, 6, 19, hero);
              band(-8, 5, 16, 5);
              jewel(0, 8, 3, mint);
              jewel(0, 25, 3, gold);
            }),
          );
          line(mint[4], [-24, -4, -17, 6]);
          line(mint[5], [-20, 5, -16, 11]);
          line(mint[4], [23, -7, 18, 1]);
          line(mint[5], [20, 2, 16, 7]);
          spark(-10, -14, 4);
          break;
        case 'light':
          glow = gold;
          sun(gold);
          mirror(() => wing(-7, 4, 0, 0.75, steel));
          cross(0, 1, 1.42, gold);
          jewel(0, 0, 5, aqua);
          spark(-2, -4, 4);
          spark(12, -12, 3);
          break;
        case 'dark':
          glow = violet;
          // Crescent tucked around the night eye.
          poly(
            violet[3],
            [
              11, -25, -4, -25, -21, -13, -26, 0, -22, 13, -11, 22, 5, 25, 21, 16, 7, 17, -7, 9, -10, 0,
              -6, -12,
            ],
            ink,
          );
          poly(violet[5], [6, -24, -4, -23, -19, -12, -24, 1, -18, 10, -17, -4, -12, -14]);
          line(gold[4], [-21, 9, -13, 18, 0, 22, 11, 20]);
          oval(violet[0], 6, 0, 19, 19, ink);
          oval(violet[1], 5, -3, 16);
          stamp(5, 0, -12, 0.85, () => eye(0, 0, 1, violet));
          shard(5, -16, 0.55, -12, hero);
          shard(9, 14, 0.48, -12, hero);
          spark(-16, -12, 4);
          break;
        case 'ice':
          glow = aqua;
          fan(6, () => {
            line(aqua[1], [0, -27, 0, -9], 5);
            line(aqua[4], [0, -26, 0, -9], 3);
            line(white, [0, -25, 0, -12]);
            mirror(() => {
              line(aqua[3], [-7, -19, 0, -13], 3);
              line(aqua[6], [-7, -20, 0, -14]);
            });
            shard(0, -10, 0.62, 0, aqua);
          });
          jewel(0, 0, 7, hero);
          spark(0, -1, 6);
          break;
        case 'rally':
          glow = hero;
          line(gold[1], [-15, -22, -10, 24], 5);
          line(gold[4], [-15, -22, -10, 24], 3);
          line(gold[6], [-16, -22, -11, 24]);
          poly(
            hero[1],
            [-14, -17, -2, -21, 13, -15, 25, -18, 21, -6, 27, 7, 13, 11, -3, 6, -11, 11],
            ink,
          );
          poly(hero[3], [-13, -16, -3, -20, 12, -14, 23, -17, 18, -6, 24, 6, 13, 7, -2, 4, -11, 8]);
          poly(hero[4], [-13, -14, -5, -19, 1, -18, -3, 2, -11, 7]);
          poly(hero[2], [10, -14, 18, -14, 15, 1, 13, 7, 10, 7]);
          line(gold[5], [-14, -15, -3, -19, 12, -13, 22, -16]);
          line(gold[4], [-11, 6, -2, 2, 12, 7, 24, 6]);
          jewel(-15, -21, 5, gold);
          stamp(4, -6, -7, 0.39, () => blade(0, 3, 0, 1, steel));
          line(hero[3], [-16, -9, -23, -1, -20, 8, -24, 14], 4);
          line(hero[5], [-16, -10, -24, -1, -21, 8, -25, 13]);
          spark(-16, -23, 4);
          break;
        case 'bulwark':
          glow = aqua;
          mirror(() => {
            band(-24, -14, 14, 30, steel);
            block(steel[2], -25, -20, 16, 9, ink);
            block(steel[4], -24, -19, 4, 6);
            block(steel[5], -19, -19, 3, 6);
            block(steel[3], -15, -19, 4, 6);
            line(ink, [-20, -20, -20, -16, -17, -16, -17, -20]);
            band(-25, -14, 16, 4);
            block(ink, -21, -5, 5, 11);
            line(steel[4], [-23, 11, -17, 11]);
          });
          shield(0, 3, 0.91, hero);
          poly(gold[4], [-9, -4, -3, -2, 0, -9, 3, -2, 9, -4, 6, 3, 0, 9, -6, 3], ink);
          jewel(0, 1, 3, steel);
          spark(-8, -8, 4);
          break;
        case 'prayer':
          glow = gold;
          oval(gold[1], 0, -15, 17, 7, ink);
          oval(gold[5], 0, -16, 17, 6);
          oval(steel[0], 0, -16, 14, 4);
          mirror(() => wing(-7, 4, 9, 0.82, steel));
          poly(
            gold[2],
            [
              -3, -17, 0, -25, 3, -17, 3, 2, 9, 6, 10, 11, 16, 16, 12, 24, 0, 18, -12, 24, -16, 16, -10,
              11, -9, 6, -3, 2,
            ],
            ink,
          );
          mirror(() => {
            poly(gold[5], [-2, -18, -1, -21, -1, 16, -7, 20, -11, 12, -3, 1]);
            line(white, [-8, 10, -5, 4, -2, 2]);
            line(gold[3], [-3, 11, -1, 4]);
            band(-16, 15, 14, 7, hero);
          });
          spark(0, -5, 5);
          break;
        case 'theft':
          glow = gold;
          // A hand reaching into a spill of coins.
          [
            [-15, -7, 8],
            [-4, -15, 10],
            [11, -14, 8],
            [18, -2, 8],
            [-6, 1, 9],
          ].forEach(([x, y, r]) => {
            jewel(x, y, r, gold);
            line(gold[1], [x, y - 4, x + 3, y, x, y + 4, x - 3, y, x, y - 4]);
          });
          poly(
            hero[2],
            [
              -25, 14, -12, 1, -6, 0, 1, -8, 5, -6, -1, 3, 15, 1, 18, 5, 22, 6, 23, 11, 17, 15, 7, 17,
              -12, 24,
            ],
            ink,
          );
          poly(
            hero[4],
            [-23, 14, -11, 2, -5, 1, 2, -6, 2, -3, -1, 5, 14, 2, 18, 6, 3, 8, -2, 11, -17, 18],
          );
          line(hero[5], [-14, 5, -4, 3, 0, -3]);
          line(ink, [5, 8, 16, 5]);
          line(ink, [9, 12, 20, 9]);
          stamp(-15, 15, -39, 1, () => band(-9, -4, 18, 11));
          jewel(-15, 15, 4, hero);
          spark(-7, -19, 5);
          break;
        case 'burn':
          glow = ember;
          fire(-15, 5, 0.78, -22, red);
          fire(16, 3, 0.77, 24, hero);
          fire(0, 1, 1.6, -7, ember);
          spark(-4, 12, 5);
          line(ember[4], [-21, -12, -16, -21], 3);
          line(ember[5], [15, -12, 18, -19]);
          break;
        case 'venom':
          glow = lime;
          mirror(() => {
            poly(mint[2], [-5, -17, -17, -22, -25, -11, -22, 3, -12, 11, -6, 9], ink);
            poly(lime[3], [-8, -16, -17, -20, -23, -12, -20, 1, -9, 7]);
            line(lime[5], [-20, -13, -17, -17, -12, -15], 3);
            line(mint[1], [-22, -6, -13, 1], 3);
            poly(steel[5], [-13, 4, -4, 6, -10, 20], ink);
          });
          poly(lime[2], [-15, -10, -7, -18, 7, -18, 15, -10, 11, 2, 5, 8, -5, 8, -11, 2], ink);
          poly(lime[4], [-13, -11, -7, -17, 5, -17, 10, -11, 5, -4, -5, -4]);
          mirror(() => {
            poly(ink, [-13, -9, -3, -5, -2, -1, -9, -3]);
            line(red[4], [-10, -7, -5, -4]);
            line(white, [-9, -7, -7, -6]);
          });
          line(red[3], [0, 8, 0, 17, 5, 21], 3);
          line(red[4], [0, 16, -6, 23]);
          jewel(11, 22, 3, lime);
          spark(-6, -15, 4);
          break;
        case 'exposed':
          glow = hero;
          mirror(() => {
            poly(
              steel[2],
              [-7, -24, -15, -18, -24, -16, -24, 5, -15, 18, -6, 24, -1, 11, -9, 3, -3, -5, -11, -12],
              ink,
            );
            poly(
              steel[4],
              [-8, -22, -16, -17, -22, -15, -22, 4, -7, 19, -4, 12, -13, 3, -8, -4, -14, -12],
            );
            line(gold[5], [-9, -21, -17, -16, -22, -14, -22, 4, -13, 15]);
          });
          eye(0, -1, 0.78, red);
          line(ember[4], [-1, -26, 2, -18, -2, -13], 3);
          line(ember[4], [-2, 12, 1, 18, -2, 24], 3);
          spark(-2, -3, 3);
          break;
        case 'elixir':
          glow = pink;
          bottle(0, 2, 12, 1, pink, () => cross(0, 10, 0.7, gold));
          mirror(() => wing(-12, 0, 3, 0.6, hero));
          spark(-9, -7, 4);
          break;

        case 'startWard':
          if (cls === 0) {
            shield(0, 0, 1.07, red);
            mirror(() => {
              poly(gold[2], [0, -10, -12, -14, -14, -7, -10, 6, -4, 2], ink);
              poly(gold[5], [0, -9, -11, -12, -9, -5, -5, -1]);
              line(ink, [-9, -6, -4, -4]);
              poly(steel[6], [-8, 1, -3, 4, -7, 12], ink);
            });
            jewel(0, 3, 5, gold);
            jewel(0, -12, 3, red);
          } else if (cls === 1) {
            stamp(0, 0, 45, 1, () => {
              band(-4, -3, 8, 31);
              band(2, 14, 12, 5);
              band(2, 23, 9, 5);
              ring(0, -13, 12);
              mirror(() => jewel(-12, -13, 3, aqua));
              jewel(0, 1, 4, aqua);
              spark(-8, -22, 4);
            });
          } else if (cls === 2) {
            mirror(() => {
              poly(red[3], [-2, 3, -13, 1, -19, 24, -12, 20, -8, 26], ink);
              line(gold[4], [-15, 18, -9, 7]);
            });
            stamp(0, -5, 0, 0.82, () => sun(gold));
            cross(0, -4, 0.93, steel);
            spark(-3, -10, 3);
          } else if (cls === 3) {
            cloak(steel, () => mirror(() => line(hero[4], [-12, 2, -19, 14])));
          } else if (cls === 4) {
            band(-4, 2, 8, 24);
            jewel(0, 25, 3, hero);
            jewel(0, -5, 18, aqua);
            ring(0, -5, 18);
            star(0, -5, 0.81, gold);
          } else {
            shield(0, 1, 1.07, aqua);
            line(white, [-13, 0, 3, -15], 3);
            line(aqua[5], [-8, 6, 10, -11], 3);
            line(white, [-11, 5, 2, -8]);
            shard(3, 4, 0.95, 0, hero);
          }
          spark(-13, -12, 4);
          break;
        case 'mending':
          glow = mint;
          if (cls === 0) {
            poly(red[2], [-16, -15, 16, -15, 16, 23, 0, 17, -16, 23], ink);
            poly(red[3], [-14, -14, 13, -14, 12, 18, 0, 14, -14, 19]);
            block(red[4], -12, -13, 5, 31);
            line(gold[4], [-14, 17, 0, 12, 14, 17]);
            band(-22, -19, 44, 5);
            mirror(() => jewel(-22, -17, 4, gold));
            heart(0, -2, 0.67, gold);
          } else if (cls === 1) {
            ring(0, 0, 21);
            line(gold[1], [-5, 17, 0, -3, -9, -13], 6);
            line(gold[4], [-5, 17, 0, -3, -9, -13], 3);
            stamp(-1, 2, 30, 1, () =>
              mirror(() => {
                poly(lime[3], [0, 0, -11, -3, -19, -11, -8, -14, -3, -9], ink);
                line(lime[5], [-15, -11, -2, -2]);
              }),
            );
            shard(3, -11, 0.9, 12, lime);
            jewel(-3, 10, 4, aqua);
          } else if (cls === 2) {
            mirror(() => wing(-10, 3, 11, 0.69, steel));
            ring(0, -18, 6);
            jewel(0, 16, 7, gold);
            poly(gold[3], [-18, 11, -13, 4, -12, -10, -6, -16, 5, -16, 12, -10, 13, 4, 18, 11], ink);
            poly(gold[5], [-15, 10, -11, 3, -10, -9, -5, -15, 2, -14, -3, -2, -5, 8]);
            line(white, [-10, 4, -9, -6, -5, -13], 3);
            band(-19, 9, 38, 6);
            jewel(0, -2, 6, pink);
          } else if (cls === 3) {
            stamp(0, 0, 32, 0.92, () => {
              poly(steel[4], [-3, -6, 3, -6, 0, 31], ink);
              line(white, [-1, 2, 0, 19]);
              mirror(() => wing(-5, -7, 3, 0.66, gold));
              heart(0, -8, 0.75, mint);
            });
          } else if (cls === 4) {
            glow = violet;
            jewel(0, 0, 22, violet);
            poly(
              gold[4],
              [4, -16, -7, -7, -6, 3, 2, 8, 16, 6, 10, 14, -3, 16, -12, 11, -16, -1, -11, -11],
              ink,
            );
            line(gold[6], [-13, 3, -14, -3, -9, -11, -1, -14]);
            star(8, -3, 0.51, steel);
          } else {
            bottle(0, 2, -13, 1, mint, () => heart(0, 10, 0.56, red));
            jewel(19, -17, 4, pink);
            jewel(14, -24, 2, mint);
          }
          spark(-11, -12, 4);
          break;
        case 'edge':
          if (cls === 0 || cls === 3) {
            const a = cls === 0 ? 42 : 29;
            fire(-11, 2, 0.81, -20, hero);
            fire(15, 10, 0.71, 32, hero);
            blade(0, 1, a, 1.04, cls === 0 ? steel : violet);
            stamp(0, 1, a, 1, () => line(hero[2], [0, -22, -2, -16, 2, -13, -2, -8, 1, -3]));
          } else if (cls === 1) {
            stamp(0, 0, -36, 1, () => {
              band(-3, -4, 6, 32, hero);
              band(-5, 21, 10, 6);
              band(-19, -16, 38, 16, steel);
              mirror(() => band(-23, -18, 8, 20));
              poly(gold[4], [-10, -20, -4, -15, 0, -24, 4, -15, 10, -20, 6, -5, 0, 0, -6, -5], ink);
              jewel(0, -8, 5, red);
            });
          } else if (cls === 2) {
            stamp(0, 0, 38, 1, () => {
              band(-3, -5, 6, 35);
              jewel(0, 27, 4, red);
              stamp(0, -13, 0, 0.68, () => sun(gold));
              jewel(0, -13, 7, ember);
            });
          } else if (cls === 4) {
            mirror(() => shard(-16, 3, 0.88, -29, aqua));
            shard(0, -2, 2.14, 0, violet);
            star(0, 3, 0.84, gold);
          } else {
            stamp(0, 0, 36, 1, () => {
              band(-6, -14, 12, 40, steel);
              for (let i = 0; i < 4; i++) band(-10, -14 + 8 * i, 20, 5, gold);
              jewel(0, -17, 10, aqua);
              bolt(1, -15, 0.68, gold);
            });
            bolt(19, 10, 0.54, aqua);
            bolt(-16, -11, 0.53, aqua);
          }
          spark(11, -15, 4);
          break;
        case 'mantle':
          if (cls === 0) mirror(() => jewel(-12, -20, 6, gold));
          cloak(cls === 0 ? gold : cls === 5 ? steel : hero, () => {
            mirror(() => {
              if (cls === 0) poly(steel[5], [-19, -5, -9, -8, -11, 4, -15, 0, -20, 3], ink);
              if (cls === 1) band(-20, -7, 12, 9, steel);
              if (cls === 2) cross(-13, 7, 0.38, steel);
              if (cls === 3) wing(-11, 0, -14, 0.55, steel);
              if (cls === 4) {
                spark(-14, 6, 3);
                spark(-18, 12, 2);
              }
            });
            if (cls === 5) {
              band(-14, 6, 28, 12, gold);
              band(-5, 5, 10, 14, steel);
              jewel(0, 12, 3, hero);
            }
          });
          spark(-10, -18, 4);
          break;
        case 'sight':
          if (cls === 0) {
            mirror(() => wing(-5, 0, 7, 0.86, gold));
            eye(0, 0, 0.87, hero);
            shard(0, 14, 0.86, 0, gold);
          } else if (cls === 1) {
            oval(steel[2], 0, -3, 19, 19, ink);
            oval(steel[4], -4, -6, 15);
            poly(steel[1], [-18, 0, 17, 0, 15, 21, 0, 14, -15, 21], ink);
            mirror(() => {
              wing(-9, -4, 5, 0.72, gold);
              line(steel[4], [-12, 18, -10, 8, -9, 14]);
            });
            eye(0, 0, 0.75, hero);
          } else if (cls === 2) {
            sun(gold);
            jewel(0, 0, 12, aqua);
            spark(-2, -3, 6);
          } else if (cls === 3) {
            jewel(0, 0, 22, mint);
            eye(0, 0, 0.91, hero);
            line(white, [-15, -10, -8, -16, -4, -16], 3);
          } else if (cls === 4) {
            shard(0, -1, 1.94, 0, violet);
            eye(0, 0, 0.86, pink);
            mirror(() => shard(-18, -5, 0.55, -25, aqua));
          } else {
            stamp(0, 0, 42, 1, () => {
              band(-6, -2, 12, 29, gold);
              band(-9, -13, 18, 21, steel);
              band(-12, -18, 24, 13, gold);
              band(-8, 23, 16, 5, steel);
              jewel(0, -18, 11, aqua);
              ring(0, -18, 11);
            });
          }
          spark(-9, -12, 4);
          break;
        case 'recharge':
          glow = aqua;
          if (cls === 0 || cls === 4) {
            ring(0, 3, 19, cls === 0 ? gold : hero);
            mirror(() => {
              jewel(-17, 10, 3, hero);
              if (cls === 4) shard(-17, -7, 0.64, -28, aqua);
            });
            jewel(0, -15, 8, aqua);
            if (cls === 4) star(0, 3, 0.76, gold);
            else bolt(0, 5, 0.62, aqua);
          } else if (cls === 1) {
            mirror(() => wing(-6, 3, 8, 0.86, gold));
            shield(0, 1, 0.91, aqua);
            bolt(0, 1, 0.73, steel);
          } else if (cls === 2) {
            jewel(0, -4, 18, aqua);
            mirror(() => {
              poly(gold[3], [-24, -5, -14, 7, -5, 10, 0, 18, 0, 24, -15, 18], ink);
              line(gold[5], [-20, 3, -14, 12, -5, 17], 3);
            });
            jewel(0, 18, 5, aqua);
            spark(-3, -7, 5);
          } else if (cls === 3) {
            stamp(0, 0, 32, 0.92, () => {
              band(-13, -19, 26, 38, aqua);
              for (let i = 0; i < 5; i++) line(aqua[5], [-11, -8 + 5 * i, 11, -14 + 5 * i]);
              band(-17, -22, 34, 7);
              band(-17, 15, 34, 7);
            });
            line(mint[5], [-21, 7, -24, -4, -18, -13, -14, -9], 3);
            star(2, 0, 0.73, gold);
          } else {
            stamp(0, 0, 19, 1, () => {
              band(-14, -19, 28, 39, steel);
              band(-11, -25, 22, 7);
              band(-13, 16, 26, 8);
              band(-11, -15, 22, 29, aqua);
              bolt(0, -1, 0.93, hero);
              line(white, [-9, 9, -9, -8]);
            });
          }
          spark(-13, -12, 4);
          break;
        default:
          return;
      }
    });
    const image = paths();
    return image ? { image, glow } : null;
  }

  const originals = new Set(['Catalyst', 'Volatile Mix', 'Quick Fuse', 'Viper Flask', 'Ember Pouch']);
  function art(p, index, cls) {
    const name = originals.has(p.name) ? p.name : p.key;
    const key = cls + '-' + name;
    if (!cache.has(key)) cache.set(key, illustrate(name, cls));
    const sprite = cache.get(key);
    if (!sprite) return '';
    const { image, glow } = sprite;
    const uid = 'pxRelic' + ++serial + '-' + index;
    const rare = p.kind === 'Rare passive',
      gear = p.kind === 'Equipment';
    const paint = heroPaint[cls] || gold;
    const frame = gear ? steel : rare ? gold : paint;
    const wedges = Array.from(
      { length: 12 },
      (_, i) => '<path transform="rotate(' + i * 30 + ' 32 32)" d="M30 6H34L32 1Z M30 6L25.2 6.9H27Z"/>',
    ).join('');
    const motes = [
      [5, 20, 1.1],
      [15, 8, 0.8],
      [51, 5, 0.65],
      [58, 35, 0.8],
      [52, 53, 0.5],
      [19, 58, 0.75],
      [4, 44, 0.6],
    ];
    const dust = motes
      .map(
        ([x, y, k], i) =>
          '<path fill="' +
          (i % 2 ? glow[5] : white) +
          '" transform="translate(' +
          x +
          ' ' +
          y +
          ') scale(' +
          k +
          ')" d="M-.5-3H.5V-.6H2.5V.6H.5V3H-.5V.6H-2.5V-.6H-.5Z"/>',
      )
      .join('');
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" class="relic-art" viewBox="0 0 64 64" aria-hidden="true">' +
      '<defs><radialGradient id="' +
      uid +
      '"><stop stop-color="' +
      glow[5] +
      '"/><stop offset=".5" stop-color="' +
      glow[3] +
      '" stop-opacity=".86"/><stop offset="1" stop-color="' +
      glow[2] +
      '" stop-opacity="0"/></radialGradient></defs>' +
      '<circle cx="32" cy="32" r="32" fill="url(#' +
      uid +
      ')"/>' +
      '<g class="relic-halo" fill="' +
      frame[5] +
      '"><circle cx="32" cy="32" r="28" fill="none" stroke="' +
      frame[5] +
      '" stroke-width=".3"/>' +
      '<circle cx="32" cy="32" r="26" stroke="' +
      glow[5] +
      '" stroke-width=".4" fill="none" stroke-dasharray="4 1 1 1"/>' +
      wedges +
      '</g>' +
      '<g class="relic-item" shape-rendering="crispEdges">' +
      image +
      '</g>' +
      '<g class="relic-dust">' +
      dust +
      '</g></svg>'
    );
  }
  return { art };
})();
