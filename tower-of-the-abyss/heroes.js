// Pixel rigs. X is the centre of the stance. Native Y runs from 0 at the crown to 45 at the sole.
// Class colours run from 0 (deep shadow) to 5 (rim light).
window.drawHero = (() => {
  const cloth = [
    ['4e1835', '801736', 'b51e33', 'ea3431', 'ff6340', 'ffac49'],
    ['19235a', '203d92', '235ec3', '2483f8', '4fbdff', 'a1f7ff'],
    ['60517c', '8e82a4', 'aea5c2', 'd0cede', 'f5f2f3', 'fffef8'],
    ['132735', '134342', '187052', '46a752', '87d553', 'e6fb8b'],
    ['251440', '392060', '623395', '9154cb', 'c581fb', 'f6bcff'],
    ['14223e', '194059', '106775', '0fa2a0', '50e8dc', 'c9ffed'],
  ];
  const colors = {
    '#': '110e22',
    u: '25162f',
    j: '302843',
    k: '48456b',
    s: '777da4',
    S: 'aeb5d8',
    A: 'e1ecff',
    W: 'ffffff',
    b: '482238',
    B: '753439',
    t: 'af6047',
    T: 'dd8a53',
    y: 'a5522c',
    Y: 'ed9126',
    g: 'ffcd47',
    G: 'fff09a',
    h: 'b6604c',
    i: 'f3935f',
    o: 'ffc37a',
    O: 'ffe6a5',
    r: 'a42249',
    R: 'f54a78',
    p: 'ff96ed',
    P: 'ffdefe',
    a: '553653',
    c: '0654ae',
    C: '27edff',
    f: 'e1fcff',
    l: '9b5fbe',
    L: 'e0b5fa',
    n: '2f8e37',
    N: '87dc30',
    v: 'dbff61',
  };
  const cache = new Map();
  const height = 46,
    width = 78,
    air = 20;
  const round = Math.round;
  function frame(id, pose, z) {
    const warrior = id === 0,
      knight = id === 1,
      priest = id === 2,
      thief = id === 3,
      mage = id === 4,
      saboteur = id === 5,
      caster = priest || mage;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height + air;
    const ctx = canvas.getContext('2d');
    const bitmap = ctx.createImageData(canvas.width, canvas.height);
    const pixels = bitmap.data;
    const palette = { ...colors, ...cloth[id] };
    for (const key in palette) {
      const rgb = parseInt(palette[key], 16);
      palette[key] = [rgb >> 16, (rgb >> 8) & 255, rgb & 255, 255];
    }
    let dx = 0,
      dy = 0;
    function at(x, y, fn) {
      const X = dx,
        Y = dy;
      dx += round(x);
      dy += round(y);
      fn();
      dx = X;
      dy = Y;
    }
    function dot(c, x, y) {
      x = dx + round(x) + width / 2;
      y = dy + round(y) + air;
      if (x >= 0 && x < width && y >= 0 && y < height + air)
        pixels.set(palette[c], 4 * (y * width + x));
    }
    function stamp(x, y, ...rows) {
      rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) if (row[i] !== '.') dot(row[i], x + i, y + j);
      });
    }
    function line(c, ...pts) {
      let x = pts[0],
        y = pts[1];
      for (let i = 2; i < pts.length; i += 2) {
        const a = pts[i],
          b = pts[i + 1],
          n = Math.max(1, Math.ceil(Math.max(Math.abs(a - x), Math.abs(b - y))));
        for (let j = 0; j <= n; j++) dot(c, x + ((a - x) * j) / n, y + ((b - y) * j) / n);
        x = a;
        y = b;
      }
    }
    function p(c, ...v) {
      v = v.map(round);
      const rows = v.filter((_, i) => i % 2);
      for (let y = Math.min(...rows); y <= Math.max(...rows); y++) {
        const xs = [];
        for (let i = 0, j = v.length - 2; i < v.length; j = i, i += 2) {
          const a = v[i + 1],
            b = v[j + 1];
          if (a > y !== b > y) xs.push(v[i] + ((y - a) * (v[j] - v[i])) / (b - a));
        }
        xs.sort((a, b) => a - b);
        for (let i = 1; i < xs.length; i += 2)
          for (let x = Math.ceil(xs[i - 1]); x <= xs[i]; x++) dot(c, x, y);
      }
      line(c, ...v, v[0], v[1]);
    }
    function tube(c, x, y, X, Y, w) {
      const n = Math.max(1, Math.ceil(Math.max(Math.abs(X - x), Math.abs(Y - y))));
      for (let i = 0; i <= n; i++) {
        const a = x + ((X - x) * i) / n,
          b = y + ((Y - y) * i) / n;
        for (let j = -w; j <= w; j++)
          for (let k = -w; k <= w; k++) if (j * j + k * k <= w * w + 1) dot(c, a + j, b + k);
      }
    }
    // Key poses share anchors, so the feet stay planted as the shoulders shift.
    const idle = pose === 'idle',
      fallen = pose === 'fallen';
    const wave = (offset = 0) => Math.sin((z / 12 + offset) * Math.PI * 2);
    const t = idle ? 0 : z / 12;
    const tween = (...values) => {
      const x = t * (values.length - 1),
        i = Math.floor(x),
        f = x - i;
      return values[i] * (1 - f) + (values[i + 1] ?? values[i]) * f;
    };
    const { attack: thrust, cast: magic, defend: guard, hurt: hit, windup } = pixelPose(pose, t);
    const follow =
      pose === 'attack' || pose === 'cast' ? tween(0, 0, 0, 0.15, 0.74, 1, 0.52, 0.14, 0) : 0;
    const flutter = idle ? round(2 * wave(0.18)) : round(3 * follow + magic - 2 * hit - windup);
    const rise = idle ? round(wave() * (knight ? 0.9 : 1.35)) : 0;
    const blink = (idle && z === 10 && !knight) || hit > 0.4 || fallen;
    const lean = (thief ? -2 : 0) + (idle ? round(wave(0.22) * (knight ? 0.55 : 1)) : 0);
    const hip = round(-3 * thrust + 2 * hit - guard + (idle ? wave(0.34) * 0.62 : 0));
    const waist = fallen
      ? 38
      : round(
          29 +
            (thief ? 1 : 0) +
            Math.abs(thrust) * (thief ? 3 : 1.5) +
            (thief ? 5 : knight ? 4 : 3) * guard +
            2 * hit +
            rise * 0.55,
        );
    const x = fallen
      ? -6
      : round(
          lean - (thief ? 8 : 6) * thrust + 5 * hit - (caster ? 0 : 2) * guard - magic + 2 * windup,
        );
    const y = fallen
      ? 29
      : round(
          waist -
            (thief || mage ? 12 : 13) +
            2 * guard -
            magic +
            rise * 0.45 +
            2 * windup -
            (caster ? 1 : 0) * magic,
        );
    const headX = x - 1 + (fallen ? -3 : round(1.5 * hit - thrust - guard));
    const headY = y + (fallen ? 5 : round(1.5 * guard - magic));
    const armX = fallen
      ? -12
      : round(
          x -
            (caster || saboteur ? 10 : 8) -
            (saboteur ? 6 : 2) * thrust -
            (caster ? 2 : 4) * magic -
            (caster ? 5 : 2) * guard +
            hit,
        );
    const armY = fallen
      ? 42
      : round(
          y +
            (saboteur ? 5 : 8) -
            (saboteur ? 5 : 2) * thrust -
            (mage ? 12 : 10) * magic -
            (caster ? 8 : 5) * guard +
            2 * hit -
            (saboteur ? 10 : 3) * windup +
            (idle ? 1.8 * wave(0.25) : 0),
        );
    const fistX = fallen
      ? -11
      : round(
          x +
            (caster || saboteur ? 5 : knight ? -4 : thief ? 1 : -4) -
            (caster ? 11 : knight ? 10 : warrior ? 6 : 10) * thrust -
            (caster ? 11 : knight ? 3 : thief ? 8 : 5) * magic -
            (caster ? 14 : knight ? 7 : thief ? 10 : saboteur ? 11 : 6) * guard +
            (idle ? wave(0.21) * 1.4 : 0) +
            4 * hit,
        );
    const fistY = fallen
      ? knight
        ? 34
        : 42
      : round(
          y +
            (caster ? 11 : knight ? 9 : thief ? 10 : 9) -
            (caster ? 4 : knight ? 3 : 5) * thrust -
            (caster ? 12 : knight ? 4 : thief || saboteur ? 9 : 15) * magic -
            (knight ? 3 : 5) * guard +
            3 * hit -
            (warrior ? 8 : thief ? 5 : 2) * windup +
            (idle ? wave(0.2) * 1.5 : 0),
        );
    // Capes and trailing scarves.
    if (!caster) {
      at(x, y, () => {
        const w = (knight ? 13 : thief ? 17 : 16) + (fallen ? -3 : 0) + flutter;
        const h = fallen
          ? 13
          : (knight ? 23 : thief ? 10 : 17) -
            round(7 * follow + 4 * guard + (idle ? 1.4 * wave(0.4) : 0));
        p('0', 0, 0, 5, -1, w - 5, h / 2, w, h - 2, w - 4, h - 3, w - 2, h, w - 9, h - 1, 1, h - 2);
        p('1', 2, 1, 5, 0, w - 6, h / 2, w - 1, h - 3, w - 7, h - 5, w - 4, h - 1, w - 10, h - 3);
        p('2', 2, 1, 6, 1, w - 6, h / 2, w - 2, h - 4, w - 8, h - 7, w - 6, h - 3, w - 10, h - 6);
        p('3', 3, 1, 6, 0, w - 5, h / 2, w - 3, h - 6, w - 8, h - 8);
        line('4', 4, 0, 7, 1, w - 6, h / 2);
        if (thief || saboteur) {
          p('1', 3, 1, 9, 0, w, -2 + flutter, w - 3, 1, w, 2, w - 4, 3, 9, 3);
          line('3', 7, 1, w - 4, 0 + flutter, w - 1, -1 + flutter);
        }
      });
    } else {
      p(
        '0',
        x - 2,
        y - 3,
        x + 5,
        y - 3,
        hip + 10,
        35,
        hip + 13 + flutter,
        40,
        hip + 7,
        40,
        hip + 8,
        42,
        hip + 1,
        41,
      );
      p(
        '2',
        x + 2,
        y - 1,
        x + 5,
        y - 2,
        hip + 9,
        35,
        hip + 12 + flutter,
        39,
        hip + 6,
        37,
        hip + 6,
        40,
      );
      p('3', x + 2, y - 1, x + 5, y - 2, hip + 8, 35, hip + 9, 37, hip + 6, 35);
      line('Y', hip + 6, 38, hip + 12 + flutter, 40);
    }
    // Two-segment legs, boots and knee plates.
    for (const near of [false, true]) {
      const X = hip + (near ? 3 : -3),
        Y = waist;
      const foot = fallen
        ? near
          ? 7
          : -7
        : round(
            near
              ? 6 + (thief ? 2 : 0) + guard + 2 * windup
              : -6 - (thief ? 2 : 0) - (thief ? 7 : 5) * thrust - 2 * guard,
          );
      const knee = fallen ? (near ? 0 : -10) : round(foot - (near ? 2 : 1) - 2 * guard + hit);
      const ky = fallen ? (near ? 42 : 34) : round(waist + (43 - waist) * 0.42);
      const fy = fallen && near ? 41 : 42 - round(near ? 2 * Math.max(0, thrust) : 3 * windup);
      tube('#', X, Y, knee, ky, 3);
      tube(near ? 'j' : 'u', X, Y, knee, ky, 2);
      line(near ? 'k' : 'j', X - 1, Y, knee - 1, ky);
      tube('#', knee, ky, foot, fy, 3);
      tube(knight ? 'k' : 'b', knee, ky, foot, fy, 2);
      line(knight ? 'S' : 'B', knee - 1, ky, foot - 1, fy);
      if (knight || warrior) {
        stamp(knee - 3, ky - 2, '.#sss#.', '#SAASk#', '#SSskk#', '.kkkj#.', '..yyy..');
      } else if (!caster) stamp(knee - 2, ky - 1, 'BttBb', 'tyYYb', 'bbbbb');
      if (fallen && near) stamp(foot - 2, fy - 3, '.#BB#.', 'BttBb#', 'BbbBB#', 'bBBtb#', 'bbbbu#');
      else if (knight) stamp(foot - 5, fy - 1, '..#sSSkj#', '.#ASSskk#', '#SSsskkk#', '#kkkkkjj#');
      else stamp(foot - 5, fy - 1, '...#tBBb#', '..BttBbb#', '#ttBBbbb#', '#bbbbbuu#');
    }
    // Far arm and hand.
    function sleeve(X, Y, handX, handY, near) {
      const elbowX = round((X + handX) / 2) + (near ? 3 : -2) + (fallen ? 1 : 0);
      const elbowY = round((Y + handY) / 2) + (guard || magic || thrust ? 2 : 1);
      tube('#', X, Y, elbowX, elbowY, 3);
      tube(caster ? '2' : knight ? 'k' : 'b', X, Y, elbowX, elbowY, 2);
      line(caster ? '4' : knight ? 'S' : 't', X - 1, Y, elbowX - 1, elbowY);
      tube('#', elbowX, elbowY, handX, handY, caster ? 3 : 2);
      tube(caster ? '3' : knight ? 's' : 'B', elbowX, elbowY, handX, handY, caster ? 2 : 1);
      line(caster ? '5' : knight ? 'A' : 't', elbowX, elbowY - 1, handX, handY - 1);
      if (caster) {
        p(
          '1',
          elbowX - 1,
          elbowY + 1,
          handX - 2,
          handY,
          handX + 1,
          handY + 4,
          elbowX + 2,
          elbowY + 3,
        );
        line('g', handX - 1, handY - 2, handX, handY + 3);
      } else if (near && knight) stamp(elbowX - 1, elbowY - 2, 'sSk', 'SSk', 'sSk', 'yYy');
    }
    function fist(X, Y) {
      if (caster) stamp(X - 2, Y - 2, '..##.', '#oOoi', '#Ooi#', '#iih#', '.###.');
      else if (knight) stamp(X - 2, Y - 2, '.#SA#', '#SAks', '#Sssk', '#kkkj', '.###.');
      else stamp(X - 2, Y - 2, '.#tt#', '#tBt#', '#BBtb', '#bbB#', '.###.');
    }
    sleeve(x - 3, y + 3, armX, armY, false);
    // Torso and tunic.
    const bottom = fallen ? 42 : caster ? 41 : knight ? 35 : 33;
    p(
      '#',
      x - 4,
      y - 1,
      x + 4,
      y - 1,
      x + 6,
      y + 4,
      hip + 4,
      waist - 2,
      hip + 7,
      bottom - 1,
      hip,
      bottom,
      hip - 7,
      bottom - 1,
      hip - 5,
      waist - 2,
      x - 5,
      y + 5,
    );
    if (caster) {
      p(
        '1',
        x - 4,
        y,
        x + 4,
        y,
        hip + 5,
        waist,
        hip + 9,
        bottom - 1,
        hip + 2,
        bottom - 1,
        hip - 1,
        bottom,
        hip - 9,
        bottom - 1,
        hip - 5,
        waist,
      );
      p(
        '3',
        x - 4,
        y,
        x + 2,
        y,
        hip + 3,
        waist,
        hip + 6,
        bottom - 2,
        hip + 2,
        bottom - 3,
        hip,
        bottom - 1,
        hip - 7,
        bottom - 2,
        hip - 4,
        waist,
      );
      p(
        '4',
        x - 4,
        y + 1,
        x - 1,
        y + 1,
        hip - 1,
        waist,
        hip - 3,
        bottom - 2,
        hip - 6,
        bottom - 2,
        hip - 3,
        waist,
      );
      p('5', x - 3, y + 1, x - 2, y + 2, hip - 1, waist - 2, hip - 2, waist - 2);
      line('Y', x - 2, y + 2, hip, waist, hip - 1, bottom - 1);
      line('g', x - 3, y + 2, hip - 1, waist, hip - 2, bottom - 1);
      line('Y', hip - 9, bottom - 1, hip - 1, bottom, hip + 8, bottom - 1);
      line('G', hip - 7, bottom - 2, hip - 2, bottom - 1);
      line('2', hip + 1, waist + 2, hip + 4, bottom - 2);
      stamp(hip - 3, bottom - 6, '..g..', '.gYg.', 'ggYgg', '.gYg.');
    } else {
      p(
        '0',
        x - 4,
        y,
        x + 4,
        y,
        hip + 4,
        waist,
        hip + 6,
        bottom - 2,
        hip,
        bottom - 1,
        hip - 6,
        bottom - 2,
        hip - 4,
        waist,
      );
      p(
        '2',
        x - 4,
        y,
        x + 3,
        y,
        hip + 2,
        waist,
        hip + 4,
        bottom - 3,
        hip - 3,
        bottom - 2,
        hip - 5,
        bottom - 2,
        hip - 3,
        waist,
      );
      p('3', x - 3, y + 2, x + 1, y + 3, hip, waist - 1, hip - 3, waist);
      line('Y', hip - 6, bottom - 2, hip - 2, bottom - 1, hip + 5, bottom - 2);
      if (knight || warrior) {
        p(
          'k',
          x - 4,
          y + 2,
          x + 3,
          y + 2,
          hip + 4,
          waist - 5,
          hip - 2,
          waist - 3,
          hip - 4,
          waist - 5,
        );
        p(
          's',
          x - 4,
          y + 2,
          x + 2,
          y + 2,
          hip + 3,
          waist - 6,
          hip - 2,
          waist - 4,
          hip - 4,
          waist - 6,
        );
        line('A', x - 3, y + 3, hip - 3, waist - 6, hip - 1, waist - 5);
        line('j', x - 2, y + 4, hip - 1, waist - 4);
        line('S', x, y + 4, hip, waist - 5);
        line('Y', hip - 4, waist - 5, hip - 2, waist - 4, hip + 3, waist - 6);
      } else {
        line('b', x + 3, y + 1, hip - 4, waist - 3);
        line('t', x + 4, y + 1, hip - 3, waist - 3);
      }
    }
    stamp(hip - 5, waist - 3, '#BBtttBBBB#', '#btgYgtbbb#', '#bygbgybbb#', '.#tyytbbb#.');
    stamp(x - 5, y - 1, '.0112233211', '12344433221', '01233321100', '.01112210..');
    if (caster) stamp(x - 4, y + 1, '..g..', '.YgY.', 'YgcgY', '.YgY.');
    if (saboteur)
      stamp(hip, waist - 3, '#Yy#Yy#', '#gG#gG#', '#fN#fR#', '#Nn#Rr#', '#nn#rr#', '.##.##.');
    // Hair, hoods and visors share a left-facing profile and eye line.
    at(headX, headY, () => {
      if (!knight) {
        p('u', -5, -10, 2, -12, 6, -8, 5, -1, 0, 1, -4, 0, -6, -4);
        stamp(
          -6,
          -9,
          '..#hhhhii#.',
          '.#iooooiih#',
          '.ioooOooih#',
          '.hooioooih#',
          '.ooOoiooiih',
          'ioOOoooiioh',
          '.hoooooihh#',
          '.#iooohh##.',
          '..#iihi#...',
        );
        if (blink) line('b', -4, -5, -2, -5);
        else {
          line('u', -4, -6, -2, -7);
          stamp(-4, -5, priest ? '#cW' : mage ? '#lW' : '#uW', '#hO');
          if (!priest) dot('W', -3, -5);
        }
        dot('b', -4, -2);
      }
      if (warrior) {
        stamp(
          -8,
          -16,
          '.......01.........',
          '..00...022100.....',
          '..021003432210..0.',
          '...13234443221110.',
          '.0112345433332210.',
          '..1233444332443210',
          '001333322333232210',
          '.12322122232112210',
          '..1201121321101221',
          '.010.01.0121000110',
          '....0....011hi001.',
          '..........0hoi010.',
          '...........uh0100.',
          '...........00.10..',
        );
        line('5', -4, -10, -2, -11);
        line('4', 3, -12, 5, -10);
      } else if (knight) {
        at(0, 0, () => {
          p(
            '0',
            -1,
            -13,
            0,
            -16,
            5,
            -17,
            10,
            -16,
            11 + flutter,
            -11,
            10 + flutter,
            -9,
            7,
            -12,
            4,
            -13,
          );
          p('2', 0, -14, 1, -16, 5, -17, 9, -15, 10 + flutter, -12, 5, -14);
          line('4', 1, -16, 5, -17, 8, -15);
        });
        stamp(
          -7,
          -14,
          '.....yyyy.....',
          '...#ygGGgy#...',
          '..#SAgygSSsk#.',
          '.#ASAYgYSsskk#',
          '.SAASgYgSskkk#',
          '#SASSgygSsskkj',
          '#gYYygYgyyyttj',
          '##uu#####ksskj',
          blink ? '.#uuu####sSskj' : '.#cCfu###sSskj',
          blink ? '.#######kSSkkj' : '.##cc###kSSkkj',
          '#gYyyyYsSSskj#',
          '#sAkSkskSkjkj#',
          '.sSkSkskkkjj#.',
          '..skkkyyyjj#..',
          '...yyyYyy.....',
        );
      } else if (priest) {
        stamp(
          -7,
          -15,
          '.....11222....',
          '...1245554321.',
          '..245555444320',
          '.2455444334432',
          '.455ggYggg3442',
          '45gggtttyYg343',
          'ggYiOOOOiYYg33',
          'y.......gGYYg2',
          '........YgYy32',
          '........gYYy23',
          '........ygYy23',
          '.......yggYy23',
          '.......YgYty23',
          '......YggYy123',
          '......yYgy.123',
        );
        p('2', 5, -6, 7, -6, 9 + flutter, 2, 7, 5, 5, 2);
        line('4', 6, -8, 6, 1, 8 + flutter, 3);
        line('Y', 1, -4, 2, 0, 1, 3);
        dot('g', 2, -1);
      } else if (saboteur) {
        stamp(
          -8,
          -16,
          '.......jj.....',
          '....jjsskjj...',
          '...jksSSskj.j.',
          '..jkskSskkjjj.',
          'jjskkkkkjkskj.',
          '.jkjkskkjjkksj',
          '.jskjjjjjjjkj.',
          '..jj..jj.ijkjj',
          '.......j..ikj.',
          '.........hikj.',
          '.........ooj..',
          '.........hj...',
        );
        stamp(
          -8,
          -12,
          '.ygYy.ygYy...',
          'yg4Cgyg4Cgytt',
          'ygC2yygC2yYBt',
          'yt12yyg12tyyY',
          '.yyyt.yyytttb',
        );
        stamp(-6, -3, '.0334443210', '2333333221.', '012222211..', '.011100....');
        dot('G', 4, -5);
        if (idle && z < 4) dot('W', -7 + z, -10);
      } else if (thief) {
        stamp(
          -8,
          -15,
          '.......0011....',
          '.....01233321..',
          '...01234433321.',
          '..1233433322231',
          '.12333322212221',
          '123443322110122',
          '344221102511012',
          '210....05g30112',
          '0......0g401112',
          '.......04201121',
          '.......12001210',
          '..001112101210.',
          '..12332211210..',
          '...122111210...',
          '....0111210....',
        );
        line('3', -5, -3, 0, -4);
        dot('5', 1, -8);
      } else {
        stamp(
          -6,
          -9,
          '.jllLPLLlLj..',
          'jlLLLllLlLLlj',
          'lLljl..llLLlj',
          'lj..j...lLLlj',
          '........lLllj',
          '........LLllj',
          '.......lLlljl',
          '.......lLljll',
          '......llLljjl',
          '......lLl..jl',
          '......lj....l',
        );
        p('0', -6, -8, -3, -15, 0, -17, 5, -18, 10, -15, 6, -14, 6, -11, 9, -7, 4, -6);
        p('2', -5, -8, -3, -14, 0, -16, 5, -17, 9, -15, 5, -15, 5, -11, 8, -7, 4, -7);
        p('3', -4, -11, -2, -15, 1, -16, 5, -17, 3, -15, 2, -12);
        line('4', -2, -14, 1, -16, 4, -16);
        p('1', -6, -10, 5, -12, 8, -9, -5, -8);
        line('Y', -5, -10, 5, -12);
        line('g', -4, -10, 1, -11);
        p('0', -10, -7, -5, -10, 4, -11, 10, -9, 11, -7, 9, -6, 5, -6, 2, -8, -5, -8);
        line('3', -9, -8, -5, -10, 4, -11, 9, -9);
        line('g', -10, -7, -6, -9, 4, -10, 10, -8);
        stamp(-3, -15, '..g..', '..G..', 'gGGGg', '..g..', '..Y..');
      }
    });
    // Armoured shoulder, articulated elbow, wrist.
    sleeve(x + 4, y + 3, fistX, fistY, true);
    if (warrior || knight)
      stamp(
        x + 1,
        y,
        '...###..',
        knight ? '..#4442#' : '..#SSSk#',
        knight ? '.#455433' : '.#SAASss',
        knight ? '.3454322' : '.AASSssk',
        knight ? '#3432211' : '#Sssskkk',
        '#gYYyyyy',
        '.tyyytt#',
      );
    else if (caster) stamp(x + 1, y, '.133321.', '13444321', '23443321', '.3222210', '..gggyy.');
    else stamp(x + 1, y, '.#3321.', '1343331', '1333210', '122110.', '.yYYy..');
    function focus(X, Y, angle) {
      const co = Math.cos(angle),
        si = Math.sin(angle);
      const lift = magic * 3;
      const pole = (d, v = 0) => [round(X - d * co + v * si), round(Y - d * si - v * co)];
      const end = (priest ? 17 : 15) + lift;
      line('#', ...pole(-15, 1), ...pole(end, 1));
      line('#', ...pole(-15, -1), ...pole(end, -1));
      line('t', ...pole(-15), ...pole(end));
      line('Y', ...pole(1), ...pole(end));
      line('g', ...pole(end - 3), ...pole(end));
      const [a, b] = pole(end);
      at(a, b, () => {
        if (priest)
          stamp(
            -5,
            -6,
            '.....G.....',
            '....gGg....',
            '..YYgGgYY..',
            '.Yg..g..gY.',
            '.g...G...g.',
            '.g..gWg..g.',
            'GggGWfWGggG',
            '.g..gWg..g.',
            '.Yg..G..gY.',
            '..ygGgGgy..',
            '....YgY....',
            '....ygy....',
          );
        else
          stamp(
            -5,
            -6,
            '.....P.....',
            '....pWp....',
            '...pWWPp...',
            '..pWPPplp..',
            'Y.PPPpllr.Y',
            'g.pPpllrr.g',
            'Yg.pllrr.gY',
            '.yg.rrr.gy.',
            '..ygGGGgy..',
            '...tygyt...',
            '....ygy....',
          );
        if (idle && z < 4) dot('W', -1, -5 + z);
      });
    }
    function blade(X, Y, angle) {
      const co = Math.cos(angle),
        si = Math.sin(angle);
      const tip = thief ? 12 : 20;
      const point = (d, v = 0) => [round(X - d * co + v * si), round(Y - d * si - v * co)];
      tube('#', ...point(-4), ...point(5), 1);
      line('B', ...point(-4), ...point(5));
      p(
        'u',
        ...point(3, 3),
        ...point(tip - 4, 3),
        ...point(tip + 1),
        ...point(tip - 3, -2),
        ...point(3, -2),
      );
      p(
        's',
        ...point(4, 2),
        ...point(tip - 4, 2),
        ...point(tip),
        ...point(tip - 3, -1),
        ...point(4, -1),
      );
      p('A', ...point(4, 2), ...point(tip - 4, 2), ...point(tip), ...point(4));
      line('W', ...point(5, 2), ...point(tip - 4, 2), ...point(tip));
      line('S', ...point(5), ...point(tip - 3));
      const w = thief ? 3 : 4;
      tube('b', ...point(3, -w), ...point(3, w), 1);
      line('Y', ...point(3, -w), ...point(3, w));
      line('g', ...point(4, -w), ...point(4, w));
      const [a, b] = point(3);
      stamp(a - 1, b - 1, 'gGg', 'YcY', 'tyt');
      line('g', ...point(-4), ...point(-5));
    }
    if (saboteur) {
      at(armX, armY, () => {
        // Flask stays upright in the far hand. The bright meniscus rises on the cast.
        stamp(
          -5,
          -11,
          '....itt...',
          '...YggY...',
          '....fA....',
          '...#fA#...',
          '..#AfSA#..',
          '.#f54555#.',
          '#AvvvvNvA#',
          '#fWvNNNvA#',
          '#ANNNNNnS#',
          '.SNnnnnS#.',
          '..#SSSS#..',
        );
        if (!fallen) {
          const bubble = idle ? z % 6 : round(5 * magic);
          if (bubble > 0) dot('v', -1 + round(wave()), -11 - bubble);
          if (magic > 0.35) stamp(-4, -14, '..v...v.', '...N....', 'v.....N.');
        }
      });
      if (thrust > 0.15) stamp(fistX - 10, fistY - 1, '.....3.4..', 'ASSSgg3432', '.....3.4..');
    } else if (caster) {
      const angle = fallen
        ? 0.21
        : 1.31 -
          0.77 * Math.max(0, thrust) +
          0.19 * magic -
          0.36 * follow * magic +
          (priest ? 0.36 : 0.23) * guard -
          0.08 * hit +
          (idle ? 0.05 * wave(0.42) : 0);
      focus(armX, armY, angle);
    } else if (!knight) {
      const swing = pose === 'attack' ? tween(0, 0.6, 1.4, 1, -0.4, -1.0, -0.8, -0.5, 0) : 0;
      const angle = fallen
        ? 0.12
        : (thief ? 0.55 - 0.65 * thrust : 0.82 + swing) +
          0.24 * guard +
          (thief ? -0.85 : 0.22) * magic -
          0.55 * hit +
          (idle ? 0.08 * wave(0.27) : 0);
      blade(fistX, fistY, angle);
    }
    fist(armX, armY);
    fist(fistX, fistY);
    if (knight) {
      at(fistX, fistY, () => {
        p('u', -8, -7, -2, -10, 6, -8, 7, -1, 6, 5, 0, 11, -5, 8, -8, 2);
        p('y', -7, -7, -2, -9, 5, -8, 6, -1, 5, 5, 0, 10, -5, 7, -7, 1);
        p('Y', -7, -7, -2, -8, 4, -7, 5, -1, 4, 5, 0, 9, -5, 6, -7, 1);
        p('0', -6, -6, -2, -7, 3, -6, 4, 0, 3, 4, 0, 8, -4, 5, -6, 1);
        p('2', -5, -5, -2, -6, 2, -5, 3, 0, 2, 4, 0, 7, -4, 4, -5, 1);
        p('3', -5, -5, -2, -6, -1, 4, -4, 2);
        line('4', -5, -5, -2, -6);
        line('g', -7, -7, -2, -9, 5, -8);
        line('G', -7, -7, -7, 0, -5, 5);
        line('g', 0, 9, 4, 5);
        stamp(
          -5,
          -5,
          '...g....',
          '..gGg...',
          '...g....',
          '..gGg...',
          'gGGGGggg',
          '.YgGgY..',
          '..gGg...',
          '..gGg...',
          '...gY...',
          '...Y....',
        );
      });
    }
    const mask = pixels.slice();
    for (let i = 3; i < mask.length; i += 4)
      if (!mask[i] && (mask[i - 4] || mask[i + 4] || mask[i - width * 4] || mask[i + width * 4]))
        pixels.set(palette['#'], i - 3);
    ctx.putImageData(bitmap, 0, 0);
    return canvas;
  }
  return function drawHero(ctx, id, x, y, size, t = 0, pose = 'idle', phase = 0) {
    id = Number(id);
    // Inn recruits borrow a founder's rig, re-dyed, until their own sheet loads.
    const dye = { 6: [3, 'hue-rotate(200deg)'], 7: [1, 'hue-rotate(140deg) saturate(1.2)'], 8: [0, 'hue-rotate(-12deg) saturate(1.3)'], 9: [4, 'hue-rotate(150deg)'] }[id];
    if (dye) id = dye[0];
    const z =
      pose === 'idle'
        ? Math.floor(t * [10, 8, 9, 12, 9, 11][id]) % 12
        : pose === 'fallen'
          ? 0
          : round(Math.max(0, Math.min(1, phase)) * 12);
    const key = id + pose + z;
    if (!cache.has(key)) cache.set(key, frame(id, pose, z));
    const px = size / height;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (dye) ctx.filter = dye[1];
    ctx.drawImage(
      cache.get(key),
      round(x - (px * width) / 2),
      round(y) - round(px * (height + air)),
      round(px * width),
      round(px * (height + air)),
    );
    ctx.restore();
  };
})();
