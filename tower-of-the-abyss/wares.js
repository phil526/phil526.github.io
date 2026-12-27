/* Standalone, scalable artwork for the merchant's stock and the talent tree.
   Each drawing embeds only the paints it needs. Instances get distinct IDs
   because the same relic may be on a shelf and in a portrait at once. */
(() => {
  'use strict';
  const colors = {
    gold: 'fff7c9 fdce6d 9c481b ffda75 7c3218',
    dawn: 'fffce6 fff093 ffba42 e87420 b33412',
    ivory: 'ffffff fff6c8 ebb46a b5632a',
    copper: 'ffc584 b05232 6a2727 d68d5f 672625',
    silver: 'fcfeff 99c5e8 657bad bde2f7 445075',
    ice: 'ffffff b7ffff 5dd9fb 337ddb 254479',
    slate: '7588ad 283958 15233b 324c65 152540',
    red: 'ffe598 ff6d40 d81825 810d2f e3342b',
    fire: 'fffee0 ffd53d ff7f0c f03610 970b2a',
    mint: 'ebffbd 9bf672 1dc195 02677a 024443',
    jade: 'c9ffef 6be6d6 2093a8 113b55 136878',
    blue: 'fffdd7 68d8ff 287bde 104390 4093e9',
    dusk: 'c78eff 8060c7 332162 1a1936 4e2965',
    iris: 'fff5e4 f6b6ff b968ff 6821bd af58f5',
    rose: 'fff7a2 ff78ab ee2c69 982239 630829',
    wood: 'ffce73 aa5f2b 6b3821 612526 341a29',
    fern: 'f9ff99 b5e944 58b640 087861 004435',
    briar: 'f5dc87 955322 502518 b56e33 5b2823',
    honey: 'ffffda fcf257 f9ae13 ed6113 973719',
    frost: 'ffffff c5fffb 60fff8 369ee8 394dbd 252763',
    glacier: 'c3f5ff 688efe 40448c 307ac9 08265c',
    pearl: 'fff9e4 c5f4ff adb9ff e8d1ff 5d90eb',
    abyss: 'a283d6 391f5b 110d28 270e44 6f3885',
    nebula: 'fff3d9 ff6081 ba124a 6d1365 2d1377',
    violet: 'ffffff f9b6ff bc60fa 6f3aba 310b60',
  };
  let serial = 0;
  const outline = '#1a1127';
  const pale = '#fff5c1';
  const white = '#fffeef';
  const byHero = ['red', 'blue', 'dawn', 'mint', 'iris', 'jade'];

  function illustration(css, recipe) {
    const prefix = 'guild-art-' + ++serial + '-';
    const paints = new Set();
    function color(name) {
      if (!Object.hasOwn(colors, name)) return name;
      paints.add(name);
      return 'url(#' + prefix + name + ')';
    }
    const path = (d, fill = 'gold', edge = outline, weight = 2) =>
      '<path d="' +
      d +
      '" fill="' +
      color(fill) +
      '" stroke="' +
      color(edge) +
      '" stroke-width="' +
      weight +
      '"/>';
    const patch = (d, fill) => path(d, fill, 'none');
    const line = (d, stroke = pale, w = 1.7) => path(d, 'none', stroke, w);
    const disk = (x, y, r, fill, stroke = 'none', w = 1.6) =>
      '<circle cx="' +
      x +
      '" cy="' +
      y +
      '" r="' +
      r +
      '" fill="' +
      color(fill) +
      '" stroke="' +
      color(stroke) +
      '" stroke-width="' +
      w +
      '"/>';
    const at = (body, x = 0, y = 0, s = 1, angle = 0) =>
      '<g transform="translate(' +
      x +
      ' ' +
      y +
      ') rotate(' +
      angle +
      ') scale(' +
      s +
      ')">' +
      body +
      '</g>';
    const paired = (art) => art + '<g transform="scale(-1 1)">' + art + '</g>';
    const radial = (count, shape) =>
      Array.from({ length: count }, (_, k) => at(shape, 0, 0, 1, (k * 360) / count)).join('');
    const spark = (x = 0, y = 0, s = 1) =>
      at(patch('M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10Z', white), x, y, s);
    const gem = (x, y, r = 1, c = 'red', tilt = 0) =>
      at(
        path('M0 -14 L10 0 0 14 -10 0Z', c, '#472035', 3) +
          line('M0 -14 L10 0 0 14 -10 0Z', 'gold', 1.9) +
          patch('M0 -11 L-2 -3 -8 0Z M-7 1 L-3 0 -1 9Z', '#fffbea99') +
          patch('M0 -5 L4 0 0 6 -4 0Z', c) +
          patch('M1 9 L3 3 7 0Z', '#ffeeee99') +
          disk(-3, -4, 1.2, white),
        x,
        y,
        r,
        tilt,
      );
    const jewel = (x, y, r, c) =>
      at(
        disk(0, 0, 18, c, outline, 2) +
          disk(0, 0, 16, 'none', '#fff4cda6', 1.2) +
          patch('M-15 2Q-9 -11 2 -9Q12 -9 13 1C15 -17 -14 -21 -15 2Z', '#fcfdff77') +
          patch('M-13 6Q-6 14 11 8 Q-4 23 -13 6Z', '#ffeed888') +
          disk(-5, -9, 3, white) +
          disk(-10, -5, 1.4, white),
        x,
        y,
        r / 18,
      );
    const star = (x, y, r, c = 'ivory') =>
      at(
        path(
          'M0 -32L6 -9 24 -20 10 -5 30 0 10 5 23 19 6 10 0 32 -6 10 -23 19 -10 5 -30 0 -10 -5 -24 -20 -6 -9Z',
          c,
          outline,
          1.6,
        ) +
          patch('M0 -30V0L-5 -7Z M-28 0H0L-8 4Z M0 28V0L6 6Z M26 0H0L7 -4Z', white) +
          gem(0, 0, 0.72, c === 'iris' ? 'iris' : 'dawn'),
        x,
        y,
        r,
      );
    const heat = (x, y, size = 1, angle = 0) =>
      at(
        path(
          'M-3 29Q-29 16 -16 -9L-10 2C-14 -13 6 -20 0 -36Q18 -22 11 -3L16 -12C28 3 25 29 -3 29Z',
          'fire',
          '#731639',
          1.8,
        ) +
          patch('M-2 27Q-16 20 -13 7L-8 9Q-11 3 6 -14Q4 -3 12 9L16 3Q21 24 -2 27Z', '#ffcf25') +
          patch('M-7 23Q-10 18 1 0Q5 10 9 15Q7 25 -7 23Z', '#fffcbf') +
          line('M-17 0Q-19 10 -13 16M3 -29Q8 -20 7 -15', '#fffba5'),
        x,
        y,
        size,
        angle,
      );
    const wing = (x, y, s = 1, a = 0, c = 'ivory') =>
      at(
        path(
          'M-3 9Q-16 27 -31 20L-22 12Q-43 19 -46 7L-29 1Q-51 3 -52 -7L-33 -10Q-54 -12 -54 -28Q-47 -20 -36 -22Q-10 -26 2 -3Z',
          c,
        ) +
          line('M-51 -24Q-43 -16 -32 -17Q-12 -18 -5 -7M-44 -5L-30 -7M-40 9L-26 4', white, 2) +
          line('M-34 -10Q-17 -12 -9 -5 M-29 1Q-20 -6 -12 -4 M-22 12L-12 3', '#594357', 1.3) +
          path('M0 5Q-15 -2 -18 4Q-21 1 -16 -4Q-31 -1 -30 -13Q-7 -14 0 -4Z', 'gold'),
        x,
        y,
        s,
        a,
      );
    const grip = (start, end, c = 'slate', size = 5) => {
      let result = path('M-' + size + ' ' + start + 'H' + size + 'V' + end + 'H-' + size + 'Z', c);
      for (let y = start + 2; y < end - 3; y += 9) {
        result += line('M-' + size + ' ' + y + 'l' + size * 2 + ' 5', 'gold', 2.6);
      }
      return result;
    };
    const blade = (tier) =>
      at(
        (tier ? heat(-23, -21, 0.93, -25) + heat(18, -24, 0.78, 25) + heat(-17, -52, 0.35, -14) : '') +
          grip(22, 65, tier ? 'red' : 'slate') +
          path('M0 -76L14 -55 12 9 0 24 -12 9 -14 -55Z', tier ? 'fire' : 'silver') +
          patch('M0 -73L-12 -54 -9 8 0 18Z', '#ffffedcb') +
          patch('M0 -72L11 -54 8 -50 8 8 0 17Z', tier ? '#a6222255' : '#19204177') +
          line('M-11 -54L-8 5M-6 -52L-3 -49 -3 -6M2 -52L6 -44 4 2', white, 1.7) +
          path('M0 -42L5 -26 2 -29 0 -5 -2 -29 -5 -26Z', tier ? 'red' : 'gold', '#915421', 1) +
          (tier ? paired(wing(-2, 21, 0.68, 15, 'dawn')) : '') +
          path('M0 10Q-23 22 -33 5 Q-36 22 -10 24L0 33 10 24Q36 22 33 5 Q22 22 0 10Z', 'gold') +
          path('M-25 14L-6 16 0 0 6 16 25 14 0 23Z', 'ivory') +
          gem(0, 20, 1.07, tier ? 'red' : 'blue') +
          gem(0, 65, 0.76, tier ? 'red' : 'blue') +
          spark(-10, -51, 0.95),
        63,
        66,
        0.97,
        43,
      );
    const maul = (tier) =>
      at(
        grip(-5, 60, tier ? 'blue' : 'slate', 6) +
          path('M-8 -60H8V16L0 26 -8 16Z', tier ? 'gold' : 'silver') +
          line('M-3 -58V14', white, 2) +
          path('M-10 58L0 74 10 58 7 53 -7 53Z') +
          gem(0, 61, 0.58, 'blue') +
          (tier ? paired(wing(-18, -27, 0.69, 6)) : '') +
          path('M-37 -54L0 -59 37 -54 37 -17 0 -13 -37 -17Z', tier ? 'dawn' : 'slate') +
          path('M-35 -48H35V-23H-35Z', tier ? 'ivory' : 'silver') +
          paired(
            path('M-46 -51L-39 -59H-27L-25 -13H-39L-46 -21Z', tier ? 'gold' : 'silver') +
              patch('M-42 -49L-32 -56 -31 -24 -42 -26Z', tier ? '#952c1e99' : '#16294c99') +
              line('M-42 -50L-35 -55 -31 -55M-41 -23L-33 -20', white, 2) +
              disk(-36, -37, 3, tier ? 'red' : 'blue', 'gold'),
          ) +
          (tier
            ? star(0, -36, 0.97, 'dawn')
            : path('M0 -60L17 -37 0 -12 -17 -37Z', 'gold') + gem(0, -36, 1.12, 'blue')) +
          spark(-33, -56, 1.1),
        58,
        69,
        0.88,
        38,
      );
    const staff = (tier) =>
      at(
        path('M-6 -19H6L4 62 0 79 -4 62Z', tier ? 'gold' : 'wood') +
          line('M-2 -23V61', tier ? white : '#e1a766', 2) +
          grip(20, 47, 'wood') +
          gem(0, 63, 0.64, tier ? 'dawn' : 'jade') +
          path('M-10 -19L-7 3 0 11 7 3 10 -19Z') +
          (tier
            ? paired(wing(-15, -31, 0.55, 6, 'ivory')) +
              at(radial(12, path('M-4 -22L0 -37 4 -22Z', 'ivory', '#ae622b', 1)), 0, -36) +
              disk(0, -36, 25, 'dawn', outline, 2) +
              disk(0, -36, 21, 'none', pale, 1.8) +
              star(0, -36, 0.82, 'ivory')
            : path('M-10 -8C-47 -31 -26 -65 0 -68C30 -65 43 -32 10 -8L0 0Z', 'gold') +
              path('M0 -59C-22 -55 -28 -31 0 -17C28 -31 22 -55 0 -59Z', '#172333') +
              paired(wing(-7, -11, 0.49, 7)) +
              gem(0, -40, 1.46, 'jade')) +
          gem(0, -6, 0.78, tier ? 'rose' : 'jade') +
          spark(-16, -56, 1.1),
        61,
        67,
        0.89,
        39,
      );
    const knife = (tier) =>
      grip(13, 52, tier ? 'dusk' : 'jade') +
      path('M-12 9Q9 -15 -1 -66Q32 -47 23 -10 L13 12Z', tier ? 'iris' : 'silver') +
      patch('M0 -61Q13 -26 -7 7H1Q28 -27 0 -61Z', white) +
      patch('M4 -55Q24 -24 5 4L12 -1Q29 -24 4 -55Z', tier ? '#502483' : '#27376c') +
      line('M17 -31Q18 -11 9 1', tier ? '#f698ff' : '#a6ffda', 2.3) +
      (tier ? paired(wing(-7, 16, 0.64, 20, 'dusk')) : '') +
      path('M-29 -8L-6 7 27 0 16 14 -1 23 -21 14Z', 'gold') +
      gem(0, 12, 0.96, tier ? 'iris' : 'mint') +
      gem(0, 51, 0.7, 'mint') +
      spark(13, -40, 0.75);
    const daggers = (tier) =>
      tier
        ? path('M34 101Q-7 45 70 16Q33 10 13 49L25 39Q12 62 34 101Z', 'iris') +
          at(knife(true), 55, 70, 1.11, 41) +
          gem(93, 89, 0.7, 'iris', -15) +
          spark(108, 75, 0.7)
        : at(knife(false), 68, 71, 0.88, -45) + at(knife(false), 56, 68, 1, 39);
    const wand = (tier) =>
      at(
        path('M-5 -24Q-2 21 -5 51L0 75 5 51Q2 21 5 -24Z', tier ? 'iris' : 'wood', 'gold', 2.2) +
          line('M-4 -10L4 2 -4 14 4 26 -4 38 4 50', 'gold', 2.3) +
          gem(0, 57, 0.72, 'iris') +
          (tier
            ? disk(0, -37, 29, 'dusk', 'gold', 3) +
              paired(wing(-20, -24, 0.69, 22, 'iris')) +
              star(0, -37, 1.26, 'ivory') +
              gem(0, -37, 1.36, 'iris') +
              gem(-43, -46, 0.58, 'iris', 18) +
              gem(45, -46, 0.58, 'iris', -18)
            : path(
                'M-5 0Q-34 -39 -20 -64Q-21 -38 0 -26Q25 -38 24 -63Q35 -34 5 0Z',
                'wood',
                'gold',
                2.1,
              ) +
              path(
                'M-16 -24Q-48 -33 -42 -56Q-21 -54 -16 -24ZM10 -9Q20 -32 44 -31Q40 -8 10 -9Z',
                'mint',
              ) +
              line('M-39 -51Q-25 -40 -16 -22M39 -27Q25 -19 13 -13', pale, 1.8) +
              jewel(0, -43, 18, 'iris')) +
          gem(0, -5, 0.78, 'iris') +
          spark(-11, -54, 1.1),
        60,
        68,
        0.88,
        39,
      );
    const trinket = (key) => {
      if (key === 'amber')
        return at(
          path('M-46 6L-36 -32 -4 -53 35 -37 47 -5 33 39 -12 51 -42 32Z', 'dawn', 'gold', 3) +
            patch('M-44 3L-31 -28 -15 -23 -20 2 -39 32Z M-30 -30L-6 -49 13 -37 -13 -25Z', '#fff4bdce') +
            patch('M44 -6L32 -35 21 -25 27 8 5 40 30 36Z M-10 48L-37 30 -14 34 32 34Z', '#92321691') +
            path(
              'M-21 15Q-35 -18 2 -16Q-3 -10 -10 -3Q4 -2 12 -15Q12 7 -17 16Z',
              '#a14b13',
              '#d47b16',
              1.5,
            ) +
            path('M-11 4Q0 -35 26 -19Q21 7 -11 4Z', '#913b0d', '#db7e2a', 1.6) +
            line('M-18 27Q-11 2 17 -13M-10 5L-20 -6M4 -6L5 -13', '#ffde6b', 2.3) +
            disk(16, 21, 5, '#ffba42', pale) +
            disk(6, 28, 2.5, '#ffc254', pale) +
            line('M-31 -25L-17 -34M-39 -3L-36 -14', white, 3) +
            spark(-25, -32, 1.2) +
            spark(32, 33, 0.75),
          64,
          64,
          0.98,
          12,
        );
      if (key === 'opal')
        return at(
          disk(0, 0, 47, 'gold', outline, 2.2) +
            jewel(0, 0, 42, 'blue') +
            patch('M-38 5Q-17 34 4 9Q25 -12 36 8Q28 39 0 40 Q-34 37 -38 5Z', 'iris') +
            path('M18 -23Q-26 -20 -10 10Q2 28 20 13Q-4 14 -8 -3Q-12 -19 18 -23Z', 'ivory', 'none') +
            line('M-27 21Q-3 38 19 20M-23 30Q-1 42 24 24', '#adebff', 2.4) +
            paired(path('M-35 -27 Q-55 3 -31 28 L-23 26 -10 42 -34 34Q-60 17 -50 -20Z', 'gold')) +
            gem(0, 43, 1, 'iris') +
            spark(14, -8, 1.15) +
            spark(-30, -32, 1.25) +
            spark(38, 18, 0.78),
          64,
          63,
          1,
          -11,
        );
      if (key === 'ruby')
        return at(
          heat(-24, -11, 0.92, -23) +
            heat(26, -14, 1.03, 20) +
            heat(0, -26, 0.91) +
            path('M-47 1L-25 -29 25 -29 47 1 0 52Z', 'red', 'gold', 2.8) +
            patch('M-43 1L-26 -23 -21 1Z M-22 -24L0 -24 -17 -1Z M-39 5L-17 5 -4 39Z', '#ffb38c') +
            patch('M-13 4L0 46 15 4Z', '#b80e37') +
            patch('M0 -26L-16 1 16 1Z', '#ffe0a1') +
            patch('M43 3L20 2 0 48Z M23 -23L18 -2 39 -2Z', '#69103088') +
            line('M-42 1H41M-15 2L0 47 17 2', '#ff9580', 1.8) +
            spark(-20, -2, 1.5) +
            spark(39, 12, 0.8),
          64,
          68,
          0.95,
          -11,
        );
      if (key === 'crown')
        return at(
          path('M-44 -11Q-39 -34 -15 -33Q0 -49 14 -33Q43 -31 45 -5L36 27H-36Z', 'red') +
            path('M-42 29L-57 -32 -31 -11 -17 -37 0 -13 17 -37 31 -11 57 -32 42 29Z', 'gold') +
            path('M-43 26L-54 -21Q-23 14 0 -47Q23 14 54 -21L42 26Z', 'dawn') +
            path('M-46 22Q0 13 46 22L42 36Q0 29 -42 36Z', 'gold') +
            line('M-41 29Q0 22 41 29', '#fff2af', 2.3) +
            paired(gem(-30, 5, 0.8, 'blue', -9) + jewel(-54, -29, 5, 'dawn')) +
            gem(0, -46, 0.7, 'dawn') +
            gem(0, 1, 1.65, 'red') +
            spark(-32, -29, 1.35) +
            spark(40, 21, 0.86),
          64,
          67,
          0.94,
          -10,
        );
      return at(
        path('M0 -41L38 0 0 41 -38 0Z', '#191822', '#90784e', 2) +
          line('M0 -15V15M-15 0H15', '#d3b981', 3),
        64,
        64,
      );
    };
    const heart = () =>
      at(
        path('M0 43L-40 4 C-68 -27 -20 -61 0 -29 C21 -61 68 -27 40 4Z', 'red', '#ffcb8a', 2.4) +
          patch('M-39 -15Q-29 -43 -4 -23Q-20 -49 -38 -31Z', '#ffb482') +
          line('M-25 -29Q-36 -25 -35 -15', white, 4) +
          path('M0 35L-17 3 -4 10 24 -10Z', '#730f2c88', 'none') +
          spark(-28, -29, 0.86),
        64,
        64,
      );
    const drop = () =>
      at(
        path(
          'M0 -54 C14 -29 37 -9 37 12 C37 60 -37 60 -37 12 C-37 -9 -14 -29 0 -54Z',
          'blue',
          '#97ddff',
          2.8,
        ) +
          patch('M-27 11Q-28 -2 -8 -24Q-21 -4 -18 11 Q-21 22 -27 11Z', white) +
          line('M-21 25Q-10 41 11 36', '#b1ecff', 3) +
          spark(11, -3, 1.08),
        64,
        64,
      );
    const shield = (c = 'blue') =>
      path('M0 -52L44 -31 40 12Q37 31 0 54Q-37 31 -40 12L-44 -31Z', 'gold') +
      path('M0 -43L36 -25 33 9Q31 25 0 44Q-30 23 -33 9L-36 -25Z', c) +
      patch('M0 -40L-33 -23 -28 8 0 41Z', '#fffede38') +
      path('M0 -39L9 -10 32 -5 9 4 0 39 -9 4 -32 -5 -9 -10Z', 'ivory') +
      gem(0, -4, 1.16, c) +
      spark(-25, -32, 0.95);
    const power = () =>
      at(
        path(
          'M-17 48L-11 21 -33 12 -21 -7 -42 -32 -12 -22 0 -49 12 -22 42 -32 21 -7 33 12 11 21 17 48Z',
          'red',
          'gold',
          2.5,
        ) +
          path('M-38 12L0 -36 38 12 15 7 15 38H-15V7Z', 'dawn') +
          patch('M0 -31L-30 7 -11 0 -10 35 0 35Z', '#fff5ceaa') +
          spark(0, -22, 1.3),
        64,
        64,
      );
    // The Saboteur carries a case of magical tinctures.
    function kit(style) {
      const c = ['jade', 'fire', 'fern', 'frost', 'nebula'][style];
      const skin = ['wood', 'copper', 'briar', 'glacier', 'abyss'][style];
      const bottle = (x, y, tint, a) =>
        at(
          path('M-9 -30H9V-15C25 3 20 18 0 18C-20 18 -25 3 -9 -15Z', 'slate', 'silver', 2.3) +
            path('M-14 -2Q0 0 11 -9C28 14 -20 28 -14 -2Z', tint) +
            path('M-12 -32H12V-23H-12Z', 'gold') +
            line('M-11 -10L-8 -15M-10 -1L-9 6', white, 2.2),
          x,
          y,
          0.83,
          a,
        );
      const ornament = [
        () => star(0, 14, 0.82, 'mint'),
        () => heat(0, 16, 0.83),
        () =>
          paired(path('M0 32Q-37 9 -30 -11Q-1 -6 0 32Z', 'fern', 'gold', 1.8) + line('M-24 0L0 32')) +
          gem(0, 10, 1.22, 'honey'),
        () => at(ability(17, 'ice'), 0, 13, 0.55),
        () => disk(0, 14, 20, 'abyss', 'violet', 2) + crescentSeal(),
      ];
      function crescentSeal() {
        return (
          path('M10 -4Q-11 18 17 22Q0 44 -17 18Q-20 -1 10 -4Z', 'nebula', 'gold', 1.3) +
          spark(9, 7, 1.12)
        );
      }
      return at(
        path('M-39 -7L-44 -22H44L39 -7Z', 'wood') +
          bottle(-30, -14, c, -23) +
          bottle(28, -14, c, 23) +
          bottle(
            0,
            -21,
            style === 2 ? 'honey' : style === 3 ? 'blue' : style === 4 ? 'violet' : 'mint',
            0,
          ) +
          path('M-43 -14L43 -14 52 27 37 46H-37L-52 27Z', skin, 'gold', 2.4) +
          paired(
            path('M-43 -7L-51 -3 -56 28 -38 36 -34 -3Z', skin) +
              path('M-47 -6H-30V45H-40Z', 'gold') +
              disk(-38, 25, 4, 'ivory', outline),
          ) +
          path('M-46 -16H46V4L0 31 -46 4Z', c, 'gold', 2.2) +
          line('M-39 0L0 22 39 0', pale, 2) +
          disk(0, 14, 25, skin, 'gold', 3) +
          ornament[style]() +
          spark(-28, -24, 0.92),
        64,
        65,
        0.97,
        -10,
      );
    }
    const arms = [blade, maul, staff, daggers, wand, (rare) => kit(rare ? 1 : 0)];
    const skill = (hero, n) => {
      const c = byHero[hero] || 'gold';
      const move = n > 3 ? n - 2 : n;
      const plus = n > 3;
      const body = ability(4 * hero + move, c);
      if (!plus) return at(body, 64, 64);
      return at(
        paired(wing(-18, 17, 0.8, 10, 'ivory')) +
          at(body, 0, -7, 0.85) +
          path('M-39 27L-28 41 0 57 28 41 39 27 12 39 0 23 -12 39Z', 'gold') +
          gem(0, 42, 1.2, c) +
          spark(-32, -38, 0.8) +
          spark(39, -13, 0.78),
        64,
        64,
      );
    };
    function ability(k, c) {
      const slash = (color) =>
        path('M-39 46Q-27 -20 45 -45Q-20 -12 -26 49Z', color) +
        path('M-19 42Q-5 -14 51 -29Q0 -7 -9 36Z', 'ivory');
      switch (k) {
        case 0:
          return (
            slash('red') +
            path('M-39 4L-49 -16 -32 -12 -24 -39 -17 -20 1 -32 -18 -7Z', 'dawn') +
            spark(-25, -9, 1.3)
          );
        case 1:
          return at(
            path('M-44 31Q-20 34 3 5L16 -37Q23 -47 47 -32L26 20Q-4 57 -44 31Z', 'ivory') +
              path('M-41 33Q-7 44 8 -4L32 9Q14 56 -41 33Z', c) +
              path('M9 -20L23 -45 48 -34 39 -9Z', 'gold') +
              line('M-25 -12L-45 -21M-10 -26L-15 -44M-21 -3L-45 4', pale, 4) +
              gem(10, 12, 0.85),
            0,
            0,
          );
        case 2:
          return (
            heat(-10, -5, 1.31, -28) +
            slash('red') +
            path('M20 -5Q56 31 24 39Q3 33 20 -5Z', 'red', 'gold', 2) +
            spark(18, 22, 0.85)
          );
        case 3:
          return (
            path(
              'M-53 35L-39 3 -17 0 -23 17 -12 24 -17 41Z M-2 44L8 31 3 20 23 -6 45 -2 54 35Z',
              'copper',
              'gold',
              2,
            ) +
            path('M11 -53L-18 -12 -4 -10 -12 12 13 -23 2 -24Z', 'dawn') +
            line('M-29 -7L-48 -20M24 -12L45 -30M-23 0L-43 -4', pale, 4)
          );
        case 4:
          return (
            at(shield(), -7, 0, 0.88, -15) + line('M16 -19L49 -34 M23 -6L53 -6 M13 13L44 24', pale, 4)
          );
        case 5:
          return (
            paired(
              path('M-46 -31H-34V-19H-24V-31H-13V-19H0V41H-43Z', 'silver') +
                line('M-40 -10H0M-42 7H0M-42 23H0M-22 -10V7M-35 7V23M-12 7V23', '#445276', 2.4),
            ) + at(shield(), 0, -3, 0.66)
          );
        case 6:
          return paired(wing(-15, -6, 0.78, 23, 'ice')) + at(shield(), 0, 0, 0.8);
        case 7:
          return (
            star(-5, -10, 1.2) +
            path('M16 -54L-19 0 -5 3 -21 52 28 -10 10 -8Z', 'dawn') +
            line('M36 1L55 8M26 17L39 32M-34 9L-50 27', pale, 3)
          );
        case 8:
          return (
            paired(wing(-15, 1, 0.79, 20)) +
            path('M-12 -39H12V-14H32V10H12V39H-12V10H-32V-14H-12Z', 'dawn') +
            gem(0, -3, 1.04, 'mint')
          );
        case 9:
          return (
            radial(12, path('M-4 -25L0 -54 4 -25Z', 'dawn')) +
            disk(0, 0, 30, 'dawn', outline, 2) +
            star(0, 0, 0.96)
          );
        case 10:
          return at(
            line('M-31 -17L2 -49M-14 -5L30 -49M-8 17L41 -32', 'ivory', 5) +
              star(-14, 14, 1.08) +
              star(32, 17, 0.53) +
              spark(-37, -34, 1),
            0,
            0,
          );
        case 11:
          return (
            path('M-44 36V-13L0 -49 44 -13V36Z', 'ivory') +
            path('M-28 36V-5L0 -32 28 -5V36Z', 'slate') +
            path('M-48 29H48V43H-48Z') +
            star(0, 0, 0.79)
          );
        case 12:
          return at(
            path('M-14 -31V-44H14V-31Q48 0 32 24Q0 59 -32 24Q-48 0 -14 -31Z', 'mint', 'gold', 2) +
              path('M-15 17Q-37 -12 0 -18Q37 -12 15 17V28H-15Z', 'ivory') +
              disk(-10, 3, 6, 'slate') +
              disk(10, 3, 6, 'slate') +
              line('M-22 -38H22', 'gold', 9) +
              spark(25, -18, 1),
            0,
            0,
            1,
            15,
          );
        case 13:
          return (
            path('M21 -48Q-49 6 44 19Q-7 83 -44 15Q-58 -35 21 -48Z', 'iris') +
            star(19, -12, 0.67, 'mint') +
            spark(-33, 10, 0.97)
          );
        case 14:
          return at(knife(false), -6, 2, 0.9, 41) + path('M17 15L24 5 43 27 24 23 18 46Z', 'red');
        case 15:
          return (
            paired(
              path('M0 41Q-29 39 -50 -1Q-22 4 0 29Z', 'mint') +
                path('M0 32Q-38 11 -29 -31Q0 -15 0 32Z', 'iris'),
            ) +
            path('M0 -46Q-28 -5 0 32Q28 -5 0 -46Z', 'dusk', 'ivory', 2) +
            gem(0, 4, 1.1, 'iris')
          );
        case 16:
          return heat(0, 3, 1.55) + spark(-25, -12, 1);
        case 17:
          return (
            radial(
              6,
              path('M-4 -5L-4 -23 -17 -33 -17 -41 -4 -34 0 -55 4 -34 17 -41 17 -33 4 -23 4 -5Z', 'ice'),
            ) + gem(0, 0, 1.28, 'blue')
          );
        case 18:
          return (
            path('M20 -54L-34 4 -10 5 -27 55 39 -13 11 -9Z', 'iris', 'ivory', 2.5) +
            line('M-20 -17L-41 -32M-34 -3L-53 -5M26 12L49 18M17 25L32 41', pale, 3)
          );
        case 19:
          return (
            path('M-26 -17Q14 -42 48 -49L22 -22 45 -32 16 14Z', 'fire') +
            heat(-5, 2, 1.12, 45) +
            jewel(-12, 17, 26, 'red') +
            line('M-34 -5L-8 -31M21 17L45 -7', pale, 3) +
            spark(-21, 9, 0.93)
          );
        case 20:
          return at(ability(12, 'mint'), 0, 0, 0.94, -34) + spark(23, -26, 1) + disk(37, -12, 5, 'mint');
        case 21:
          return paired(heat(-31, -7, 0.65, -41)) + heat(0, 4, 1.37) + spark(0, 0, 0.8);
        case 22:
          return (
            disk(-24, 6, 20, 'jade') +
            disk(26, 3, 23, 'mint') +
            disk(-4, -15, 28, 'mint') +
            line('M-48 8Q-18 21 38 -5 M-34 31Q16 40 46 18', pale, 4) +
            disk(-32, -30, 9, 'jade') +
            disk(28, -34, 7, 'mint') +
            spark(0, -17, 1.26)
          );
        case 23:
          return (
            path('M-53 20L-22 3 0 31 22 3 53 20 0 49Z', 'copper', 'gold', 2.3) +
            heat(0, -8, 1.07) +
            line('M-44 -15L-29 -9M32 -13L49 -23', pale, 3) +
            gem(0, 32, 0.95, 'fire')
          );
        default:
          return star(0, 0, 1.56, c);
      }
    }
    // Briar Hollow. Twisted roots, thorn leaves, and warm resin.
    function briar(key) {
      const leaf = (x, y, s = 1, a = 0, c = 'fern') =>
        at(
          path('M0 0Q-18 -16 0 -34Q18 -16 0 0Z', c, outline, 1.4) +
            patch('M0 -31L0 -4Q-12 -15 0 -31Z', '#f7ffb16e') +
            line('M0 -1V-24 M-6 -16L0 -10 6 -16', '#ffff9f', 1.4),
          x,
          y,
          s,
          a,
        );
      const flower = (x, y, s, c = 'rose') =>
        at(
          radial(
            5,
            path('M0 -3Q-16 -14 -4 -23L0 -21 4 -23 Q16 -14 0 -3Z', c, outline, 1.4) +
              patch('M0 -5L-4 -19 0 -15 4 -19Z', '#fff9dc77'),
          ) +
            jewel(0, 0, 8, 'honey') +
            spark(-3, -4, 0.48),
          x,
          y,
          s,
          -10,
        );
      const staff =
        path('M-7 -20Q3 6 -6 30T-3 76 Q6 55 7 25T5 -20Z', 'briar') +
        line('M-4 -14Q14 16 -4 51L-2 69', '#ffcf6d', 2.5) +
        line('M-9 -9C-26 14 25 6 7 30S-4 45 1 59', 'fern', 4) +
        leaf(4, 34, 0.62, 85) +
        gem(-2, 65, 0.74, 'mint');
      const talon =
        path('M-11 11Q-29 -21 6 -64 Q4 -36 25 -22L17 -20L25 -9L15 -10L19 7Z', 'fern') +
        patch('M5 -59Q-18 -21 -2 9L-11 7Q-25 -19 5 -59Z', '#fffccb') +
        path('M3 -41Q1 -12 13 -16L4 -11L11 1L-6 7Z', 'jade', outline, 1.3) +
        line('M-4 -26Q-11 -9 1 5', '#d0ff47', 2) +
        grip(10, 47, 'briar') +
        path('M-28 -9L-3 5 23 -3 12 14 3 20 -18 15Z') +
        leaf(-4, 12, 0.86, -61) +
        gem(0, 9, 0.81, 'honey') +
        gem(0, 50, 0.74, 'mint') +
        spark(-8, -32, 0.8);
      switch (key) {
        case 'w0': // Thornblade
          return at(
            grip(20, 63, 'briar') +
              path(
                'M0 -81Q25 -55 13 -20L21 -27 15 -7 23 -13 12 12 0 22 -12 12 -23 -13 -15 -7 -21 -27 -13 -20Q-25 -55 0 -81Z',
                'fern',
              ) +
              patch('M0 -76Q-20 -51 -8 -14L0 13Z', '#ffffd4') +
              patch('M0 -76Q18 -49 9 -20L0 11Z', '#0d544e') +
              line('M0 -60Q-3 -28 6 -32L0 -21 -6 -27 0 -2', 'gold', 2.7) +
              paired(
                leaf(-6, 19, 1.05, -48) +
                  leaf(-5, 16, 1.02, -88, 'jade') +
                  path('M0 22L-21 24 -44 2 -16 14 -22 2 0 10Z', 'gold'),
              ) +
              gem(0, 15, 1.21, 'honey') +
              gem(0, 65, 0.72, 'fern') +
              spark(-14, -47, 0.95),
            63,
            67,
            0.95,
            43,
          );
        case 'w1': // Root Maul
          return at(
            grip(-8, 63, 'wood', 7) +
              gem(0, 67, 0.8, 'fern') +
              leaf(4, 39, 0.65, 74) +
              paired(leaf(-19, -45, 0.85, -34) + leaf(-24, -33, 0.92, -85)) +
              path('M-44 -54Q-5 -70 37 -51L47 -46 44 -15 21 -8 -7 -12 -38 -8 -48 -20Z', 'briar') +
              line('M-34 -38Q-19 -54 9 -48T36 -41M-33 -26Q-19 -14 -8 -22M8 -27L32 -20', '#e0a052', 3) +
              paired(
                path(
                  'M-46 -51L-35 -61 -24 -56 -17 -44 -27 -49 -31 -16 -22 -6 -43 -12 -47 -28Z',
                  'fern',
                ) + line('M-36 -54L-38 -34 -33 -13M-30 -52L-28 -35', 'gold', 2.7),
              ) +
              path(
                'M-45 -24Q-13 -65 18 -42L34 -55 29 -35 17 -30 33 -6 4 -18 -17 -10 -10 -26Z',
                'briar',
              ) +
              gem(0, -34, 1.78, 'honey') +
              leaf(-3, -19, 0.7, -110) +
              spark(-7, -43, 1.06),
            58,
            69,
            0.82,
            37,
          );
        case 'w2': // Bloom Staff
          return at(
            staff +
              paired(leaf(-3, -7, 1.31, -42) + leaf(-8, -14, 0.88, -96)) +
              paired(path('M0 -6Q-34 -9 -33 -42Q-25 -23 -4 -25Z', 'gold')) +
              flower(0, -38, 1.43) +
              gem(0, -5, 0.83, 'mint') +
              spark(-21, -49, 0.95) +
              spark(26, -28, 0.7),
            61,
            67,
            0.9,
            40,
          );
        case 'w3': // Briar Fangs
          return at(talon, 67, 63, 0.91, -46) + at(talon, 58, 71, 0.98, 41) + flower(60, 75, 0.48);
        case 'w4': // Vine Wand
          return at(
            staff +
              path(
                'M-8 0C-9 -24 -47 -27 -24 -58Q-33 -35 -3 -22Q22 -24 22 -55L15 -71Q44 -61 29 -31T9 1Z',
                'briar',
              ) +
              leaf(15, -18, 1.05, 74) +
              leaf(-12, -23, 0.97, -81) +
              leaf(-8, -38, 1.08, -21) +
              jewel(0, -44, 17, 'honey') +
              line('M-9 1C-23 -23 34 -12 26 -47S-19 -77 -19 -42Q-18 -27 -5 -28', 'fern', 5) +
              line('M-2 -10Q23 -14 27 -37', '#eaff9c', 2) +
              flower(20, -23, 0.49) +
              spark(-14, -46, 0.95),
            60,
            69,
            0.89,
            41,
          );
        case 't0': // Honey Amber
          return at(
            path('M0 -53L40 -29 43 22 0 53 -43 22 -40 -29Z', 'honey', 'gold', 3) +
              patch('M-38 -26L0 -49 0 -33 -24 -18 -28 13 -40 20Z', '#fffeb7') +
              patch('M38 -26L40 20 0 50 1 32 27 14 25 -15Z', '#a2311688') +
              line(
                'M0 -34L26 -17 28 14 0 33 -28 14 -25 -17Z M0 33V50M26 -17L38 -25M-26 -17L-38 -25',
                pale,
                2.3,
              ) +
              paired(path('M-4 3C-45 -2 -21 -40 -4 -4C-36 -8 -17 23 -4 3Z', 'ivory', '#814015', 1.6)) +
              path('M0 -9C-13 -11 -13 16 0 23C13 16 13 -11 0 -9Z', 'dawn', '#48221c', 2) +
              line('M-8 1H8M-8 9H8', '#55221b', 4.6) +
              disk(0, -9, 6, '#4e1f1a') +
              leaf(-22, 26, 0.72, -65) +
              leaf(-20, 24, 0.74, -125) +
              spark(-34, -19, 1.25) +
              spark(29, 26, 0.82),
            65,
            65,
            0.99,
            10,
          );
        case 't1': // Jade Seed
          return at(
            path('M-3 47Q-56 33 -35 -13Q-28 -29 6 -36Q49 10 27 35Q18 46 -3 47Z', 'mint', 'gold', 2.6) +
              patch('M-24 18Q-36 -10 -3 -27Q-27 -10 -24 18Z', '#f2ffcc') +
              line('M2 -18Q-4 2 -1 30M-12 5Q3 18 12 2', '#ceff6a', 3) +
              paired(
                path('M0 49Q-47 48 -52 5Q-42 18 -27 16L-35 5Q-10 8 0 49Z', 'fern') +
                  line('M-41 16L-15 33M-22 18L-15 33 -2 46', pale),
              ) +
              leaf(3, -27, 1.26, 58) +
              leaf(4, -28, 0.91, -55) +
              gem(0, 37, 0.95, 'honey') +
              spark(-26, -7, 1.26) +
              disk(34, -10, 3, pale),
            64,
            66,
            0.97,
            -11,
          );
        case 't2': // Rose Crown
          return at(
            paired(
              leaf(-28, -4, 0.95, -51) +
                leaf(-20, -6, 1.13, -18) +
                path('M0 32L-43 37 -55 -26 -29 -4 -25 -37 0 10Z', 'fern', 'gold', 2.4) +
                path('M0 2Q-38 14 -51 -15L-42 27 -12 24Z', 'gold') +
                gem(-27, 10, 0.85, 'mint', -14) +
                flower(-46, -20, 0.48),
            ) +
              path('M-45 22Q0 11 45 22L43 37Q0 29 -43 37Z', 'gold') +
              line('M-40 29Q0 18 40 29', '#fff6be', 2.4) +
              leaf(-1, -7, 1.3, 0) +
              flower(0, -9, 1.16) +
              path('M-14 -10Q-6 -26 11 -16L6 -2 -6 1Z', 'rose', '#7b1434', 2) +
              line('M-11 -10Q2 -22 6 -9L-3 -4 -5 -11 0 -11', '#ffb787', 2) +
              gem(0, 25, 0.95, 'red') +
              spark(24, -14, 1.2),
            64,
            65,
            1,
            -9,
          );
      }
    }
    // Rimevault. Prismatic facets, ice spires and sixfold snow crystals.
    function rime(key) {
      const ice = (x, y, s = 1, a = 0, c = 'frost') =>
        at(
          path('M0 -43L12 -25 8 -5 0 2 -9 -4 -12 -24Z', c) +
            patch('M0 -40L-9 -24 -6 -6 -2 -18Z', '#f9ffffcf') +
            patch('M0 -40L9 -24 2 -21 -6 -3 5 -5Z', '#3150c36e') +
            line('M-9 -24L0 -20 10 -25 M0 -20L-1 -3', '#dbf9ff', 1.3),
          x,
          y,
          s,
          a,
        );
      const snow = (x, y, s = 1, a = 0) =>
        at(
          radial(
            6,
            path(
              'M-3 -4V-16L-11 -23 -11 -29 -3 -24 0 -39 3 -24 11 -29 11 -23 3 -16V-4Z',
              'frost',
              '#20214b',
              1.55,
            ),
          ) +
            disk(0, 0, 11, 'pearl', 'glacier', 2) +
            gem(0, 0, 0.82, 'blue') +
            spark(-3, -4, 0.55),
          x,
          y,
          s,
          a,
        );
      const pole =
        path('M-8 -20H8L3 67 0 80 -5 66Z', 'silver', '#14204c', 2) +
        patch('M-5 -16H3L0 45Z', 'glacier') +
        grip(14, 51, 'glacier') +
        gem(0, 61, 0.87, 'frost') +
        gem(0, 9, 0.68, 'blue');
      const fang =
        path('M-3 -65L16 -44 8 -43 20 -30 10 -32 19 -12 14 7 -12 10Q-23 -22 -3 -65Z', 'frost') +
        patch('M-4 -59Q-17 -19 -10 3L-4 0Z', '#f5faff') +
        patch('M-2 -54L9 -45 0 -46 12 -31 4 -34 11 -13 1 4Z', '#404dada9') +
        line('M4 -35L-4 -16 6 -21 1 -3', '#9fffff', 2.4) +
        grip(11, 49, 'glacier') +
        paired(ice(-1, 15, 0.66, -53)) +
        path('M-28 5L0 12 28 5 18 18 0 24 -18 18Z', 'silver') +
        gem(0, 12, 1.05, 'blue') +
        gem(0, 49, 0.75, 'ice') +
        spark(-8, -37, 0.93);
      switch (key) {
        case 'w0': // Icebrand
          return at(
            grip(14, 64, 'glacier') +
              path('M0 -81L18 -45 13 -17 20 -24 15 7 0 20 -15 7 -20 -24 -13 -17 -18 -45Z', 'frost') +
              patch('M0 -78L-15 -45 -9 -19 -1 9Z', '#ffffffca') +
              patch('M0 -75L15 -45 9 -18 13 -20 8 6 0 9Z', '#2935af91') +
              line('M-15 -46L0 -36 15 -46 M3 -57L-3 -28 5 -35 -1 -12', '#dffbff', 2) +
              paired(ice(-2, 24, 0.91, -38) + ice(-8, 22, 0.84, -79, 'pearl')) +
              path('M-41 15L-13 11 0 4 13 11 41 15 25 24 10 24 0 33 -10 24 -25 24Z', 'silver') +
              snow(0, 16, 0.63, 18) +
              gem(0, 64, 0.75, 'blue') +
              spark(-15, -43, 1.27),
            62,
            67,
            0.96,
            42,
          );
        case 'w1': // Glacier Maul
          return at(
            pole +
              paired(ice(-11, -36, 0.73, -19) + ice(-34, -26, 0.79, 199, 'ice')) +
              path(
                'M-48 -48L-34 -58 -4 -54 36 -59 48 -47 48 -18 35 -7 -2 -11 -35 -6 -48 -17Z',
                'glacier',
              ) +
              path('M-40 -50L-26 -42 0 -50 26 -42 40 -50 34 -12 3 -8 -35 -11Z', 'frost') +
              paired(
                path('M-46 -47L-34 -55 -32 -9 -46 -18Z', 'pearl') +
                  path('M-30 -53L-23 -54 -15 -27 -20 -10 -28 -8 -24 -27Z', 'silver') +
                  line('M-43 -31L-38 -45M-14 -42L-5 -27 -13 -22', '#d7ffff', 2.8),
              ) +
              snow(0, -29, 0.65, 0) +
              spark(-36, -43, 1.05),
            56,
            69,
            0.86,
            39,
          );
        case 'w2': // Snow Staff
          return at(
            pole +
              paired(
                wing(-4, -10, 0.7, 18, 'ice') + path('M0 -8Q-22 -13 -33 -33 Q-31 -3 -6 4Z', 'silver'),
              ) +
              disk(0, -39, 23, 'glacier', 'ivory', 2) +
              snow(0, -39, 1, 14) +
              gem(0, -5, 0.85, 'ice') +
              spark(-23, -42, 1.02) +
              spark(24, -24, 0.72),
            60,
            66,
            0.88,
            40,
          );
        case 'w3': // Frost Fangs
          return at(fang, 72, 65, 0.89, -43) + at(fang, 57, 70, 0.97, 43) + snow(63, 64, 0.43);
        case 'w4': // Crystal Rod
          return at(
            pole +
              paired(
                ice(-8, -14, 0.91, -35, 'glacier') +
                  ice(-12, -12, 0.75, -65) +
                  path('M0 0Q-44 -17 -30 -46Q-29 -17 -4 -19Z', 'silver'),
              ) +
              ice(0, -15, 1.44, 0) +
              line('M-15 -35L0 -22 15 -35', '#edffff', 2.4) +
              path('M-25 -19L0 -9 25 -19 11 1 0 7 -11 1Z', 'gold') +
              gem(0, -9, 1.12, 'blue') +
              spark(12, -53, 1.12) +
              spark(-21, -21, 0.88),
            59,
            66,
            0.89,
            43,
          );
        case 't0': // Frost Pearl
          return at(
            paired(ice(-8, 15, 1.25, -50, 'ice') + ice(-7, 5, 1.32, -20, 'glacier')) +
              path('M-49 13Q-38 45 0 45T49 13L0 -4Z', 'glacier') +
              jewel(0, -7, 33, 'pearl') +
              line('M-24 7Q-10 24 14 15 M-16 15L-4 20', '#bfffff', 3) +
              paired(
                path('M0 41Q-48 46 -56 4Q-32 18 -18 16L-11 26 0 23Z', 'frost') +
                  line('M-39 22L-13 35M-27 20L-9 30', white, 2.3),
              ) +
              snow(0, 30, 0.56, 21) +
              spark(-15, -30, 1.2) +
              spark(19, 6, 0.88),
            64,
            65,
            0.99,
            -8,
          );
        case 't1': // Blue Geode
          return at(
            path('M-54 5L-37 -34 -6 -40 28 -30 54 7 36 40 -8 52 -46 34Z', 'slate', 'silver', 3) +
              path('M-47 5L-17 -20 19 -22 48 10 27 31 -9 37 -34 29Z', 'glacier') +
              patch('M-51 11L-12 42 -24 42 -43 32Z M9 42L35 26 31 39Z', '#9fb1f6') +
              ice(-17, 18, 1.26, -27, 'blue') +
              ice(12, 6, 1.34, 11, 'ice') +
              ice(21, 25, 1.3, 33, 'frost') +
              ice(-1, 34, 1.53, -14, 'blue') +
              ice(-24, 29, 0.73, -46, 'frost') +
              ice(12, 35, 0.72, 22, 'pearl') +
              spark(17, -36, 1.12) +
              spark(-6, -3, 1.15) +
              spark(31, 27, 0.86),
            64,
            63,
            0.98,
          );
        case 't2': // Ice Diadem
          return at(
            paired(
              ice(-22, -3, 0.97, -38, 'pearl') +
                ice(-14, -1, 1.08, -19, 'frost') +
                path('M0 15L-25 -7 -22 7 -55 -21 -44 23 -15 36 0 48Z', 'silver') +
                path('M0 19L-25 10 -44 -7 -37 13 -17 26 0 32Z', 'glacier') +
                path('M0 39L-24 27 -44 21 -53 4 -31 15 -19 15Z', 'ice') +
                gem(-31, 12, 0.72, 'blue', -37),
            ) +
              ice(0, -1, 1.31, 0) +
              snow(0, 4, 0.85, 20) +
              gem(0, 26, 1.52, 'frost') +
              spark(-20, -22, 1.24) +
              spark(32, -23, 0.9),
            64,
            65,
            1,
            -8,
          );
      }
    }
    // Eclipse Spire. Crimson glass, black suns and the orbits of stars.
    function eclipse(key) {
      const orbit = (x, y, s = 1, a = 0) =>
        at(
          path(
            'M-43 0A43 14 0 1 1 43 0A43 14 0 1 1 -43 0Z M-39 0A39 11 0 1 0 39 0A39 11 0 1 0 -39 0Z',
            'gold',
            'none',
          ) +
            disk(40, 0, 3, pale) +
            disk(-27, -9, 2, white),
          x,
          y,
          s,
          a,
        );
      const crescent = (x, y, s = 1, a = 0, c = 'violet') =>
        at(
          path('M14 -37Q-17 -9 2 12Q15 28 35 14Q27 38 -2 36C-53 34 -55 -39 14 -37Z', c) +
            patch('M6 -35C-32 -23 -40 5 -15 29Q-62 -2 6 -35Z', '#fff9d3') +
            line('M-4 -22Q-15 -8 -9 4 M-4 11Q5 27 24 21', '#ffb7c8', 1.8),
          x,
          y,
          s,
          a,
        );
      const hole = (x, y, s) =>
        at(
          disk(0, 0, 27, 'nebula', outline, 2) +
            disk(0, 0, 22, 'none', '#ffb486', 2) +
            disk(0, 0, 20, '#0f0924', outline) +
            patch('M-18 -4Q-10 -27 15 -12Q-2 -20 -18 -4Z', '#ffbfd5') +
            orbit(0, 0, 0.87, -20) +
            spark(12, 5, 0.52),
          x,
          y,
          s,
        );
      const shaft =
        path('M-8 -21L8 -21 4 61 0 79 -4 61Z', 'abyss', 'gold', 2) +
        line('M-5 -9L4 5 -4 19 4 33 -4 47 2 58', '#ff4780', 3.2) +
        line('M-4 25L5 16 -4 3', 'ivory', 1.5) +
        gem(0, 63, 0.88, 'nebula');
      const fang =
        path('M19 -64C-2 -28 7 -8 19 2L-8 14Q-43 -33 19 -64Z', 'nebula', 'gold', 2) +
        patch('M8 -53Q-24 -16 -6 10L6 7Q-14 -13 8 -53Z', '#301041') +
        line('M7 -47Q-6 -25 0 -10', '#ffe6c9', 2.3) +
        grip(10, 46, 'dusk') +
        crescent(0, 4, 0.63, -39, 'gold') +
        gem(0, 6, 0.95, 'violet') +
        gem(0, 48, 0.7, 'nebula') +
        spark(-10, -34, 0.9);
      switch (key) {
        case 'w0': // Riftblade
          return at(
            grip(13, 63, 'abyss') +
              path(
                'M0 -82L21 -46 10 -51 24 -18 11 -22 17 10 0 24 -17 10 -11 -22 -24 -18 -10 -51 -21 -46Z',
                'nebula',
                'gold',
                1.4,
              ) +
              patch(
                'M0 -75L12 -43 5 -51 15 -22 6 -30 10 8 0 17 -10 8 -6 -30 -15 -22 -5 -51 -12 -43Z',
                'abyss',
              ) +
              line('M0 -68L-3 -43 3 -49 -5 -21 5 -30 -2 1', '#ff5f8a', 4) +
              line('M0 -68L-3 -43 3 -49 -5 -21 5 -30 -2 1', '#ffe4da', 1.5) +
              paired(
                path('M0 25Q-26 29 -44 -6L-26 5 -30 -12 -12 5Z', 'violet') +
                  path('M-29 10L-18 6 -7 13 -2 25Z', 'gold'),
              ) +
              gem(0, 13, 1.43, 'red') +
              gem(0, 65, 0.74, 'nebula') +
              spark(11, -47, 0.9),
            63,
            67,
            0.95,
            43,
          );
        case 'w1': // Void Hammer
          return at(
            shaft +
              path(
                'M-47 -51L-30 -56 -20 -48 0 -51 20 -48 30 -56 47 -51 47 -6 30 -2 0 -9 -30 -2 -47 -6Z',
                'abyss',
                'gold',
                2.7,
              ) +
              paired(
                path('M-51 -48L-41 -55 -40 -1 -51 -7Z', 'nebula') +
                  path('M-35 -56L-18 -44 -30 -23 -22 -13 -34 -4Z', 'violet') +
                  line('M-45 -39V-11 M-31 -20L-26 -32', '#ffd8c7', 2),
              ) +
              hole(0, -31, 1.04) +
              spark(24, -47, 0.91),
            55,
            68,
            0.86,
            37,
          );
        case 'w2': // Astral Staff
          return at(
            shaft +
              disk(0, -38, 27, 'abyss', 'gold', 2.8) +
              crescent(-1, -37, 0.88, 50, 'nebula') +
              orbit(0, -38, 0.99, -60) +
              orbit(0, -38, 0.97, 12) +
              star(0, -38, 0.77, 'ivory') +
              gem(0, -38, 0.89, 'nebula') +
              gem(0, -5, 0.88, 'iris') +
              spark(-25, -31, 1.2) +
              spark(26, -50, 0.84),
            61,
            66,
            0.88,
            39,
          );
        case 'w3': // Moon Fangs
          return (
            at(fang, 72, 66, 0.94, -39) +
            at('<g transform="scale(-1 1)">' + fang + '</g>', 55, 66, 0.94, 39) +
            star(64, 59, 0.48, 'iris')
          );
        case 'w4': // Nova Wand
          return at(
            shaft +
              at(radial(8, path('M-7 -15L0 -43 7 -15Z', 'nebula', 'ivory', 1.1)), 0, -36, 1, 22) +
              star(0, -36, 1.16, 'iris') +
              jewel(0, -36, 14, 'nebula') +
              spark(0, -36, 0.95) +
              spark(-24, -42, 0.93) +
              paired(gem(-28, -11, 0.68, 'nebula', 14)),
            60,
            68,
            0.87,
            43,
          );
        case 't0': // Dark Prism
          return at(
            path('M0 -55L42 -12 34 22 0 54 -34 22 -42 -12Z', 'abyss', 'violet', 2.5) +
              patch('M-37 -11L-1 -53 -8 -18 -30 16Z', 'violet') +
              patch('M0 -51L38 -11 10 -18Z M19 18L32 18 2 49Z M-16 21L-20 16 -31 21 -1 50Z', 'nebula') +
              path('M0 -37L18 -9 0 32 -18 -9Z', 'abyss', 'iris', 1.7) +
              line('M-39 -11L0 32 39 -11 M0 -50V-29', '#f4beff', 1.7) +
              gem(0, -5, 1.13, 'nebula') +
              orbit(0, 0, 1.35, -17) +
              spark(-31, -19, 1.06) +
              spark(38, 22, 0.87),
            64,
            64,
            0.98,
            -6,
          );
        case 't1': // Star Glass
          return at(
            paired(path('M-40 -44H-31V44H-40L-37 21 -43 0 -37 -21Z', 'gold')) +
              path(
                'M-27 -42H27C27 -11 4 -12 4 0S27 11 27 42H-27C-27 11 -4 12 -4 0S-27 -11 -27 -42Z',
                'abyss',
                'pearl',
                2.2,
              ) +
              patch('M-21 -28Q0 -32 21 -28L0 -5Z M-22 39Q-20 30 0 19Q20 30 22 39Z', 'nebula') +
              line('M-21 -28Q0 -32 21 -28M0 -6V24', '#ffda9c', 2) +
              path('M-44 -49H44V-39H-44Z M-44 39H44V49H-44Z') +
              paired(gem(-39, 0, 0.87, 'violet')) +
              star(0, -22, 0.58) +
              spark(-11, 25, 0.65) +
              spark(8, 31, 0.41) +
              spark(-27, -43, 0.93),
            64,
            64,
            0.95,
            15,
          );
        case 't2': // Eclipse Halo
          return at(
            radial(12, path('M-6 -35L0 -57 6 -35Z', 'nebula', 'gold', 1.6)) +
              disk(0, 0, 42, 'abyss', 'gold', 2.3) +
              disk(0, 0, 35, 'nebula', 'violet', 2.5) +
              disk(0, 0, 29, '#100926', '#ffce98', 2) +
              crescent(0, 0, 0.78, -68, 'nebula') +
              orbit(0, 4, 1.35, -18) +
              star(0, 0, 0.64, 'ivory') +
              gem(0, 0, 0.8, 'red') +
              paired(gem(-31, -25, 0.67, 'iris', -53)) +
              gem(0, 41, 1.13, 'nebula') +
              spark(28, -32, 1.24),
            64,
            64,
            0.98,
          );
      }
    }
    const image = recipe({
      kit,
      regions: [null, briar, rime, eclipse],
      arms,
      trinket,
      ward: (art) =>
        at(art, 0, 2, 0.91) +
        at(
          path('M0 -50L44 -31 40 12Q37 31 0 54Q-37 31 -40 12L-44 -31Z', 'gold', outline, 8) +
            shield('blue') +
            spark(21, 18, 1.24),
          99,
          96,
          0.51,
        ),
      skill,
      heart,
      drop,
      power,
      armor: () => at(shield(), 64, 64),
    });
    const defs = [...paints]
      .map((name) => {
        const stops = colors[name]
          .split(' ')
          .map(
            (hex, i, list) =>
              '<stop offset="' + (i / (list.length - 1)).toFixed(3) + '" stop-color="#' + hex + '"/>',
          )
          .join('');
        return (
          '<linearGradient id="' + prefix + name + '" x2=".28" y2="1">' + stops + '</linearGradient>'
        );
      })
      .join('');
    return (
      '<svg class="' +
      css +
      '" aria-hidden="true" viewBox="0 0 128 128" stroke-linejoin="round" stroke-linecap="round"><defs>' +
      defs +
      '</defs>' +
      image +
      '</svg>'
    );
  }

  window.wareArt = (item) =>
    illustration('ware-art', ({ arms, trinket, regions, kit, ward }) => {
      const id = typeof item === 'string' ? item : item?.id;
      // Recruits (owners 6-9) and the later realms (4-7) reuse the founders' and
      // first realms' weapon art.
      const key = (item?.base || id?.replace(/^guard/, ''))
        ?.replace(/^z([4-7])/, (_, z) => 'z' + (((z - 1) % 3) + 1))
        .replace(/w([6-9])/, (_, o) => 'w' + { 6: 0, 7: 1, 8: 0, 9: 4 }[o]);
      const regional = /^z([1-3])(w[0-5]|t[0-2])$/.exec(key);
      const match = /^w([0-5])([ab])$/.exec(key);
      let art;
      if (regional?.[2] === 'w5') art = kit(Number(regional[1]) + 1);
      else if (regional) art = regions[regional[1]](regional[2]);
      else art = match ? arms[match[1]](match[2] === 'b') : trinket(key);
      return id === key || !/^guard/.test(id) ? art : ward(art);
    });
  window.talentArt = (kind, heroID) =>
    illustration('talent-art', ({ skill, heart, drop, power, armor }) => {
      const stat = { hp: heart, mp: drop, power, armor }[String(kind).toLowerCase()];
      const hero = Number(heroID);
      return stat ? stat() : skill({ 6: 3, 7: 1, 8: 4, 9: 2 }[hero] ?? hero, Number(kind));
    });
})();
