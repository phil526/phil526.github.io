/* Original heraldic icons shared between the party builder and command list. */
function uiIcon(id) {
  const paths = {
    inn: 'M2 10 12 2l10 8M5 9v12h14V9M10 21v-7h4v7M18 6V3h2v5M12 7v3m-1.5-1.5h3',
    moon: 'M20 15A9.5 9.5 0 0 1 9 3a9.5 9.5 0 1 0 11 12ZM16 3v6m-3-3h6m1 4v3m-1.5-1.5h3',
    scale: 'M12 2v18M6 21h12M3 6h18M5 6l-4 9h8L5 6m14 0-4 9h8l-4-9M1 15q4 6 8 0m6 0q4 6 8 0',
    tree: 'M12 2l4 4-4 4-4-4zm0 8v3m-7 3v-3h14v3M5 16l3 3-3 3-3-3zm14 0 3 3-3 3-3-3z',
    map: 'M2 5 9 2l6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17m6-14v17',
    gate: 'M2 21h20M4 20V4h4v4h8V4h4v16M9 20v-5a3 3 0 0 1 6 0v5M4 3V2m4 1V2m8 1V2m4 1V2',
    sound: 'M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8m3-11q7 7 0 14',
    muted: 'M3 9h4l5-5v16l-5-5H3z M16 9l6 6m-6 0 6-6',
    book: 'M12 7Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 2v13 M6 8.5l2 .4m-2 3 2 .4m8-3.4 2-.4m-2 3.8 2-.4',
    bag: 'M7 8V6a5 3 0 0 1 10 0v2M3 7h18v13H3V7l8 6h2l8-6 M10 13v2h4v-2',
    party: 'M7 7a3 3 0 1 1 6 0 3 3 0 1 1-6 0M2 20c0-10 16-10 16 0ZM16 4c5 0 5 7 0 7m2 2q4 1 4 6',
    expand: 'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
    menu: 'M3 5h18M3 12h18M3 19h18',
    close: 'm5 5 14 14M5 19 19 5',
    arrow: 'M3 12h18m-7-7 7 7-7 7',
    tick: 'M3 13l6 6L21 5',
    lock: 'M6 11V7a6 6 0 0 1 12 0v4M4 11h16v11H4zM12 15v3',
    Fire: 'M12 22C-1 21 5 9 8 7c0 4 2 5 2 5-2-5 5-7 3-11 6 4 10 20-1 21ZM12 21c-5 0-1-5 1-7 2 4 3 7-1 7Z',
    Slash: 'M6 14 17 3l5-1-1 5-11 11M3 12l9 9m-4-5-5 5m-1-2 3 3M11 13l7-7',
    Blunt: 'M3 20l9-10 3 3-10 9zM6 5l4-4 13 11-4 5L6 5Zm3 0 3-2m4 11 4-4',
    Piercing: 'M2 21 17 6m-5 1L22 2l-5 10L12 7ZM3 16l5 5',
    Dagger: 'M7 15Q17 4 21 2q0 10-10 16zM4 13l9 8M9 17l-4 5-3-3 5-4',
    Dark: 'M15 2a10 10 0 1 0 7 14A10 10 0 0 1 15 2ZM18 6l1 2 2 1-2 1-1 2-1-2-2-1 2-1z',
    Light:
      'M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2',
    Ice: 'M12 1v22M9 3l3 3 3-3M9 21l3-3 3 3M2 6l20 12M6 5l1 4-4 1m15 9-1-4 4-1M2 18 22 6m-4-1-1 4 4 1M6 19l1-4-4-1',
    Buff: 'M5 20l7-5 7 5V9h3L12 2 2 9h3zm3-9 4-3 4 3',
    Guard: 'M12 2c2 2 6 3 9 3 0 8-2 13-9 17C5 18 3 13 3 5q6 0 9-3Zm0 5v10',
    Heal: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
    Duel: 'M6 14 18 2l4 0 0 4-12 12M3 12l9 9m-4-5-5 5m-1-2 3 3 M10 14 2 6V2h4l8 8m0 4 7 7m0-9-9 9m7 1 3-3',
    Gold: 'M12 2 21 7v10l-9 5-9-5V7zM12 6l5 6-5 6-5-6z',
    Leaf: 'M5 19C-1 7 13 3 22 3 21 13 19 23 5 19ZM2 22 17 8M9 15l6-1M12 12V9',
    Staff: 'M4 22 15 10m-4-4 4 4 6-3-1-6-6 1zM14 7l6-6M5 17l2 3',
  };
  return (
    '<svg aria-hidden="true" class="icon ui" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" d="' +
    paths[id] +
    '"/></svg>'
  );
}
function royalLine() {
  return '<svg class="flourish" viewBox="0 0 155 18" fill="none" aria-hidden="true"><path d="M1 9h110l14-6 14 6-14 6-14-6m10 0h28" stroke="currentColor"/><path d="m143 9 6-5 6 5-6 5zM104 9l3-3 3 3-3 3zM70 8h34v2H70z" fill="currentColor"/></svg>';
}
function corners() {
  return (
    '<span class="corners" aria-hidden="true">' +
    ['tl', 'tr', 'bl', 'br']
      .map(
        (c) =>
          '<svg viewBox="0 0 38 38" class="' +
          c +
          '"><path d="M0 36V0h36M5 28V17L17 5h11M1 26l6-6M26 1l-6 6" fill="none" stroke="currentColor"/><path fill="currentColor" d="M0 0h16L9 3 3 9 0 16zm4 5h6l-6 5zM2 30l2 3-2 4-2-4zm28-28 3-2 4 2-4 2z"/></svg>',
      )
      .join('') +
    '</span>'
  );
}
function sigil(type) {
  return (
    '<span class="sigil t-' +
    type +
    '" title="' +
    type +
    '" aria-label="' +
    type +
    '">' +
    uiIcon(type) +
    '</span>'
  );
}
function face(id) {
  if (id === 5) return '<span aria-hidden="true" class="face alchemist"></span>';
  if (id > 5)
    return '<span aria-hidden="true" class="face recruit" style="--image:' + (id - 6) * 33.333 + '%"></span>';
  return '<span aria-hidden="true" class="face" style="--image:' + id * 25 + '%"></span>';
}
