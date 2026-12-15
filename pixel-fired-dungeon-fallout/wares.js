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
  };
  let serial = 0;
  const outline = '#1a1127';
  const pale = '#fff5c1';
  const white = '#fffeef';
  const byHero = ['red', 'blue', 'dawn', 'mint', 'iris'];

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
    const arms = [blade, maul, staff, daggers, wand];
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
        default:
          return star(0, 0, 1.56, c);
      }
    }
    const image = recipe({
      arms,
      trinket,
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
    illustration('ware-art', ({ arms, trinket }) => {
      const key = typeof item === 'string' ? item : item?.id;
      const match = /^w([0-4])([ab])$/.exec(key);
      return match ? arms[match[1]](match[2] === 'b') : trinket(key);
    });
  window.talentArt = (kind, heroID) =>
    illustration('talent-art', ({ skill, heart, drop, power, armor }) => {
      const stat = { hp: heart, mp: drop, power, armor }[String(kind).toLowerCase()];
      return stat ? stat() : skill(Number(heroID), Number(kind));
    });
})();
