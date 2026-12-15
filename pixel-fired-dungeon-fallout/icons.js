/* Each row is a line of pixels. Group equal colors into paths so icons can
   scale without raster dependencies and stay sharp in the small HUD. */
(() => {
  'use strict';
  const ink = {
    '#': '140f2c',
    '%': '43203f',
    w: 'fffbed',
    l: 'ffed82',
    y: 'ffbb35',
    b: 'd47329',
    c: '873335',
    p: 'ff8e72',
    r: 'ff454d',
    d: 'c21a44',
    h: '76133a',
    g: 'b8faff',
    f: '4be1ff',
    j: '208ff9',
    k: '334aca',
    n: '292579',
    H: 'e3f4ff',
    S: 'a1bcdf',
    U: '6577a8',
    V: '383b74',
    A: 'ffcaff',
    P: 'da89ff',
    Q: '9850e7',
    R: '6b2fba',
    T: '44216d',
  };
  const pictures = Object.create(null);
  function draw(name, rows) {
    const size = rows.length;
    const paths = {};
    for (const [y, row] of rows.entries()) {
      for (let x = 0; x < size; ) {
        const color = row[x],
          start = x++;
        while (x < size && row[x] === color) x++;
        if (color in ink) {
          paths[color] =
            (paths[color] || '') + 'M' + start + ' ' + y + 'h' + (x - start) + 'v1H' + start + 'z';
        }
      }
    }
    const svg = Object.entries(paths)
      .map(([c, d]) => '<path fill="#' + ink[c] + '" d="' + d + '"/>')
      .join('');
    pictures[name] = { size, svg };
  }
  function mirror(half) {
    return half.map((row) => row + [...row].reverse().join(''));
  }

  draw('treasure', [
    '........................',
    '....w..............l....',
    '...wlw............wlw...',
    '....w##############w....',
    '...##wwlllllllllyyy##...',
    '..#wlyybbbbbbbbbylyyb#..',
    '.#wlby#pppppppppr#yyyb#.',
    '.#lyby#rrrrrrrrrd#yybb#.',
    '.#lyby#rrrrrrrddd#yybb#.',
    '.#lyby#dddddddhhh#yybb#.',
    '.#lyby#hhhhhhhhhh#yybb#.',
    '.#llllyy########yylyyy#.',
    '.#ybbyy#wwllllyy#yybby#.',
    '.######lyy####yyb######.',
    '.#wyy#plyy####yybprlyb#.',
    '.#lyb#rlyyy##yyybdrlyb#.',
    '.#lyb#r#lyy##yyb#drlyb#.',
    '.#lyb#rd#bbbbbb#ddhlyb#.',
    '.#lyb#ddd######dhhhlyb#.',
    '.#wlllyyyyyyyyyyyyyyyb#.',
    '.#yybbbbbbbbbbbbbbbbbb#.',
    '..####################..',
    '........................',
    '........................',
  ]);

  draw('event', [
    '........................',
    '......##############....',
    '.....#wAAAAPPPPPPPPQ#...',
    '....#AAPQQPPPPPPP#QQP#..',
    '....#APQRQQQQQQQ#P#RR#..',
    '....#PQRR####RRR#P###...',
    '....#PQR#wwll#RQ#Q#.....',
    '....#PQ#wlyyyl#Q#Q#...l.',
    '....#PQ#ly##yl#Q#Q#..wlw',
    '....#PQ#yy##yl#Q#R#...l.',
    '....#PQR##R#yy#Q#R#.....',
    '..w.#PQRRR#yl#RQ#R#.....',
    '.wAw#PQRR#yl#RRQ#R#.....',
    '..w.#PQRR#yy#RRQ#R#.....',
    '....#PQRRR##RRRQ#R#.....',
    '....#PQRR#ll#RRQ#R#.....',
    '....#PQRR#yy#RRQ#R#.....',
    '....#PQQRR##RRQQ#R#.....',
    '...###############......',
    '..#wAAAPPPPPPPPPPP#.....',
    '.#A#QQQQQQQQQQQQQ#Q#....',
    '.#P#RRRRRRRRRRRRR#R#....',
    '..#################.....',
    '........................',
  ]);

  draw(
    'fountain',
    mirror([
      '............',
      '...........#',
      '.....###..#g',
      '....#wgf##wf',
      '...#gfjfgfgj',
      '...#j##jgffj',
      '...#..#fjfgj',
      '.......#jffj',
      '......#wgggg',
      '......#HSjfS',
      '....###USjfU',
      '...#ggf##gf#',
      '..#gfjfjjgfH',
      '..#gj##jfgfS',
      '..#fj..#jgfU',
      '.##fj###jgfU',
      '#wggfgwfgfgf',
      '#HSSSSSSSSSS',
      '.#UUUVUUUVUU',
      '..#SUUVVVVUU',
      '...###UUVVUU',
      '.....#HHSSSS',
      '....#SUUUUUU',
      '.....#######',
    ]),
  );

  draw(
    'hard',
    mirror([
      '............',
      '............',
      '.#..........',
      '#l#......###',
      '#w#....##wpp',
      '#ly#..#pprrr',
      '#wyb##prrrrr',
      '.#lyy#prrrrd',
      '.#byyb#rrrrr',
      '..#bbb#rrrrr',
      '...##pr##rrr',
      '...#prr####r',
      '...#rrr#ll##',
      '...#prr#yyy#',
      '...#prrd###r',
      '....#rrdrrr#',
      '....#rrrdr##',
      '.....##rrdrd',
      '......#pp#pr',
      '......#rr#rr',
      '......#dd#dd',
      '.......#####',
      '............',
      '............',
    ]),
  );

  draw('shop', [
    '........................',
    '........................',
    '....################....',
    '...#pppwwwppppwwwppp#...',
    '...#prrHHHprrpHHHrrp#...',
    '..#pprrHHHprrpHHHrrpp#..',
    '..#prrrHHHprrpHHHrrrp#..',
    '.#prrrHHHHrrrrHHHHrrrp#.',
    '.#prrrHHHHrrrrHHHHrrrp#.',
    '#prrrHHHHprrrrpHHHHrrrp#',
    '#ddddSSSSddddddSSSSdddd#',
    '.#dd#SSSS#dddd#SSSS#dd#.',
    '..##c####h####h####b##..',
    '..#yb#%%%%%%%%%%%%#bb#..',
    '..#yb#..##......##%bb#..',
    '..#yb#.#ly#..###p#%bb#..',
    '..#yb##wlyb##gf#rr#bb#..',
    '.######################.',
    '.#wlllllyyyyyyyyyyyyyb#.',
    '.#ybbbbbbbbbbbbbbbbbbb#.',
    '..#ybcybbcybbcybbcybb#..',
    '..#bbcbcccbcccbcccbcc#..',
    '..####################..',
    '........................',
  ]);

  draw(
    'boss',
    mirror([
      '...........#',
      '.....#....#l',
      '.#..#l#..#wl',
      '#l#.#yy##wly',
      '#wl##byyylly',
      '.#lyybbyyylr',
      '.#ylyyyyydrp',
      '..#yyyyyydrr',
      '..#wllllllll',
      '..#ybbbbbbbb',
      '...#########',
      '...#wHHHHHHH',
      '...#wH##HHHH',
      '...#HH####HH',
      '...#HH#prr##',
      '...#HH#rrr#H',
      '...#SHH###H#',
      '....#SSHHH##',
      '....##SUHHHH',
      '......#HH#HH',
      '......#SS#SS',
      '......#UU#UU',
      '.......#####',
      '............',
    ]),
  );

  const blade = [
    '....................###.',
    '.................###ww#.',
    '................#wwwHS#.',
    '...............#wHHHSU#.',
    '..............#wHHHSU#..',
    '.............#wHHHSU#...',
    '............#wHHHSU#....',
    '...........#wHHHSU#.....',
    '..........#wHHHSU#......',
    '.........#wHHHSU#.......',
    '...##...#wHHHSU#........',
    '..#wl#.#wHHHSU#.........',
    '..#ly##wHHHSU#..........',
    '...#ly#HSHSU#...........',
    '....#ly###U#............',
    '.....#llly#.............',
    '.....#lyyb##............',
    '....#p#bb#ly##..........',
    '...#rd###.#lyy#.........',
    '..#rd#.....###..........',
    '.#ly#...................',
    '#wyb#...................',
    '#yb#....................',
    '.##.....................',
  ];
  draw(
    'battle',
    blade.map((row) => [...row].map((c, x) => (c === '.' ? row[23 - x] : c)).join('')),
  );

  draw('gold', [
    '................',
    '......#######...',
    '.....#wllllly#..',
    '....#lyyyyyyyl#.',
    '....#yllyyyyly#.',
    '....#byylllyyb#.',
    '.....#bbbbbbb#..',
    '....#####yylyy#.',
    '..##wllly##yyb#.',
    '.#wlyyyyyyb#bb#.',
    '.#lylllllyy#ly#.',
    '.#yybbbbbby#yb#.',
    '.#bbyyyyybb#bb#.',
    '..#bbbbbbb####..',
    '...#######......',
    '................',
  ]);

  const flask = [
    '.....######.....',
    '.....#lyyb#.....',
    '....#wHHHHS#....',
    '....#USSSSU#....',
    '.....#H..S#.....',
    '....#wH..HS#....',
    '...#w.SppS.U#...',
    '..#HSpprrrrSU#..',
    '..#HwwrrrrrdU#..',
    '..#HwwrrrrrdU#..',
    '..#SprrrrrddU#..',
    '..#SprrrrddhU#..',
    '...#SdddddhU#...',
    '....#SSSUUU#....',
    '.....######.....',
    '................',
  ];
  draw('potion', flask);
  draw(
    'ether',
    flask.map((row) => row.replace(/[prdh]/g, (c) => ({ p: 'g', r: 'f', d: 'j', h: 'k' })[c])),
  );

  draw('heart', [
    '................',
    '...####..####...',
    '..#pppr##pppr#..',
    '.#pwwwprrrrrrr#.',
    '#pwwwprrrrrrrrd#',
    '#pwwprrrrrrrrrd#',
    '#pprrrrrrrrrrdd#',
    '#rrrrrrrrrrrddd#',
    '.#rrrrrrrrrddd#.',
    '..#rrrrrrrddd#..',
    '...#rrrrrddd#...',
    '....#rrrddd#....',
    '.....#rddd#.....',
    '......#dd#......',
    '.......##.......',
    '................',
  ]);
  draw('mana', [
    '.......##.......',
    '......#gg#......',
    '......#gf#......',
    '.....#ggfj#.....',
    '....#wgffjj#....',
    '....#wgffjj#....',
    '...#wgfffjjj#...',
    '..#gwgfffjjjk#..',
    '..#gwwffjjjjk#..',
    '..#fwgfjjjjjk#..',
    '..#fffjjjjjkk#..',
    '..#fjjjjjjkkk#..',
    '...#jjjjjkkk#...',
    '....#kkkkkk#....',
    '.....######.....',
    '................',
  ]);

  draw('shield', [
    '.......##.......',
    '.....##ww##.....',
    '..###wHHHSS###..',
    '.#HHHSSUUUUSSS#.',
    '.#HSUgffjjjkSU#.',
    '.#HSfgffjjjkSU#.',
    '.#HSffgfjjjkSU#.',
    '.#HSjfffjjkkSU#.',
    '.#HSjjjfkkknSU#.',
    '..#HSjjjkkkSU#..',
    '..#HSjjjkkkSU#..',
    '...#HSjjkkSU#...',
    '....#HSjkSU#....',
    '.....#HSSU#.....',
    '......#SU#......',
    '.......##.......',
  ]);

  draw('sword', [
    '.............###',
    '...........##wH#',
    '..........#wwHS#',
    '.........#wHHS#.',
    '........#wHHS#..',
    '.......#wHHS#...',
    '..##..#wHHS#....',
    '.#wl##wHHS#.....',
    '..#ly#HHS#......',
    '...#ly#S#.......',
    '...#yly##.......',
    '..#d##lyl#......',
    '.#d#..#yb#......',
    '#ly#...##.......',
    '#yb#............',
    '.##.............',
  ]);

  draw('star', [
    '.......##.......',
    '......#wl#......',
    '......#ly#......',
    '.....#wlyy#.....',
    '#####wlyyyy#####',
    '#wwlllyyyyyyylb#',
    '.#wlyyyyyyyyyb#.',
    '..#lyyyyyyyyb#..',
    '...#lyyyyyyb#...',
    '...#lyyyyyyb#...',
    '...#lyyybyyb#...',
    '..#lyyb##byyb#..',
    '..#lyb#..#byb#..',
    '..#bb#....#bb#..',
    '..###......###..',
    '................',
  ]);

  draw('gem', [
    '.......##.......',
    '......#wA#......',
    '.....#wwAP#.....',
    '....#wwAPPQ#....',
    '...#wwAPPQQR#...',
    '..#wAAPPQQQRR#..',
    '.#AAAPPQQQQRRT#.',
    '.#PPPPQQQQRRRT#.',
    '..#PQQQQQRRTT#..',
    '...#PQQQRRTT#...',
    '....#PQRRTT#....',
    '.....#PRTT#.....',
    '......#RT#......',
    '.......##.......',
    '................',
    '................',
  ]);

  window.icon = (name, extraClass = '') => {
    if (!(name in pictures)) return '';
    const { size, svg } = pictures[name];
    return (
      '<svg class="icon' +
      (extraClass ? ' ' + extraClass : '') +
      '" viewBox="0 0 ' +
      size +
      ' ' +
      size +
      '" shape-rendering="crispEdges" aria-hidden="true">' +
      svg +
      '</svg>'
    );
  };
})();
