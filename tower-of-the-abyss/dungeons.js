/* Illustrations, encounter previews and place-specific ambient effects. All
   combat numbers and reward previews are read from the rules in model.js. */
const DungeonViews = (() => {
  const labels = ['Normal', 'Challenging', 'Hard', 'Brutal', 'Savage', 'Merciless', 'Nightmare', 'Abyssal'];
  const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  const lands = ['keep', 'briar', 'rime', 'eclipse', 'tide', 'storm', 'sakura', 'abyss'];
  const scene = (i) => 'var(--' + (lands[i] || 'keep') + ')';
  const sprite = (id, size) =>
    '<canvas data-monster="' +
    id +
    '" width="' +
    size +
    '" height="' +
    size +
    '" aria-hidden="true"></canvas>';
  const diamonds = (rank) =>
    '<span class="risk" aria-hidden="true">' +
    [0, 1, 2, 3].map((i) => '<i class="' + (i <= rank % 4 ? 'lit' : '') + (rank > 3 ? ' deep' : '') + '"></i>').join('') +
    '</span>';
  function selection(data, run, pick, button, floor = run?.floor || 1) {
    const z = DB.zones[pick],
      boss = DB.foes[z.boss],
      started = !!run?.path.length;
    const route = DB.zones
      .map((area, i) => {
        const checked = pick === i,
          open = DB.zoneOpen(data, i),
          bossName = open ? DB.foes[area.boss][0] : 'Locked',
          clears = data.clears[i];
        const badge = clears
          ? '<span class="clear-badge" title="' +
            clears +
            ' victories">' +
            uiIcon('tick') +
            clears +
            '</span>'
          : '';
        const title = open
          ? area.name + ', ' + labels[i] + ', boss ' + bossName + ', ' + clears + ' clears'
          : area.name + ', locked. ' + DB.lockReason(i);
        return button(
          'zone-' + i,
          `
       <span class="landscape" style="background-image:${scene(i)}"></span>
       <span class="sector">${numerals[i]}</span>${badge}
       ${open ? `<span class="patron">${sprite(area.boss, 208)}</span>` : `<span class="zone-lock">${uiIcon('lock')}</span>`}
       <span class="zone-text"><span class="zone-title">${area.name}</span>
       <span class="zone-boss">${bossName}</span>
       <span class="zone-rank">${diamonds(i)}${labels[i]}</span></span>
       ${corners()}`,
          'route-tile route-' + i + (checked ? ' chosen-zone' : '') + (open ? '' : ' locked-zone'),
          'aria-label="' + title + '" aria-pressed="' + checked + '"',
        );
      })
      .join('');
    const creatures = z.foes
      .map(
        (id) =>
          `<span title="${DB.foes[id][0]}" aria-label="${DB.foes[id][0]}">${sprite(id, 80)}</span>`,
      )
      .join('');
    const gear = DB.catalog.filter((i) => i.zone === pick && !i.base);
    const goods = [...gear.filter((i) => i.owner !== null && (pick || i.id.endsWith('b'))), gear.at(-1)];
    const loot = goods
      .map((o) => `<span title="${o.name} · ${o.desc}" aria-label="${o.name}">${wareArt(o)}</span>`)
      .join('');
    const go = started
      ? pick === run.zone
        ? 'Keep current dungeon'
        : floor < 3
          ? 'Set for next floor'
          : 'Set for next climb'
      : 'Choose ' + z.name;
    const sub = started
      ? 'Floor ' +
        floor +
        ' · ' +
        DB.zones[run.zone].name +
        ' · Room ' +
        Math.min(5, run.path.length) +
        ' of 5'
      : 'Floor ' + floor + ' of 3 · Five rooms and a boss';
    const danger =
      Math.round(100 * z.hp * [1, 1.32, 1.7][floor - 1]) +
      '% HP · ' +
      Math.round(100 * z.atk * [1, 1.18, 1.38][floor - 1]) +
      '% attack';
    return `<div class="route-picker">
     <div class="route-strip">${route}</div>
     <section class="route-summary route-${pick}" aria-live="polite">${corners()}
       <div class="inspect-foes">
        <h2>Enemies</h2><div class="zone-mobs">${creatures}</div>
        <p>${danger}</p>
       </div>
       <div class="inspect-boss">
        <h2>${boss[0]}</h2><p>Weak to ${boss[1].join(' & ')}</p><p>At half HP</p><p>${z.phase}</p>
       </div>
       <div class="inspect-loot">
        <h2>Dungeon loot</h2><div class="zone-goods">${loot}</div>
        <p>Per battle · ${z.gold} gold · ${z.xp} XP · ${z.ap} AP</p>
       </div>
     </section>
     <div class="travel-controls"><span>${sub}</span>${
       data.summits
         ? button(
             'abyssrank',
             uiIcon('tick') + 'Abyss Rank ' + (data.rank || 0) + ' / ' + Math.min(5, data.summits) + corners(),
             'embark rank',
             'title="Each rank: foes +15% HP, +10% attack, more shield; +20% gold. Rank 3+: bosses enrage at 60% HP. Applies from your next climb."',
           )
         : ''
     }${button('travel', uiIcon('map') + go + corners(), 'embark travel')}</div>
   </div>`;
  }
  // Silhouettes cut into the chart, with negative space for the parchment.
  function crest(zone) {
    if (!zone)
      return '<svg class="keep-crest" viewBox="-88 -54 176 104" aria-hidden="true"><use href="#engraved-crest"/></svg>';
    const parts = [
      '',
      '<path d="M-28-4 -46-16 -67-14 -84-38 -63-23 -51-24 -54-44 -42-30 -41-20 -28-17 -33-37 -15-15Z M-10-7 -4-34 0-47 4-34 10-7Z"/><path d="M-27-4 -35-14 -52-14 -42 0 -26 8 -22 23 -16 26 -8 39 0 43 0-13 -14-25 -14-8Z"/><path fill="var(--paper)" d="M-33-4 -12 2 -6 12 -21 9Z M-4-14 0-28 0 21Z M-7 28 0 25 0 37Z"/>',
      '<path d="M0-49 -16-16 -28-32 -28 4 -18 18 -12 34 0 43Z M-34-8 -64-32 -53-3 -76-11 -49 17 -27 13Z M-29 22 -40 22 -24 40Z"/><path fill="var(--paper)" d="M0-36 -10-9 0-17Z M-23-14 -20 0 -13 5Z M-23 3 -5 9 -10 15 -19 11Z M0 16 -5 28 0 34Z M-54-17 -45 4 -35 7Z"/>',
      '<path d="M0-51 -6-35 0-29 6-35Z M-18-13 -48-31 -81-32 -61-17 -74-17 -55-3 -65-2 -42 9 -52 10 -29 18 -21 10Z M-5 7 -20 24 -14 30 -4 21 0 44 0 2Z"/><path fill="var(--paper)" d="M-66-27 -33-16 -20-6 -41-14Z M-55-13 -29-3 -20 4Z M-43 0 -24 7 -30 8Z"/>',
    ];
    const art = parts[((zone - 1) % 3) + 1];
    const halo =
      zone === 3 || zone === 7
        ? '<circle r="24" cy="-7" stroke="currentColor" fill="var(--paper)" stroke-width="3"/><circle r="18" cy="-7"/><path d="M-14-7 0-13 14-7 0 0Z" fill="var(--paper)"/><path d="M0-12 4-7 0-1 -4-7Z"/>'
        : '';
    return `<svg class="keep-crest" viewBox="-88 -55 176 110" fill="currentColor" aria-hidden="true"><circle cy="-2" r="42" fill="none" stroke="currentColor" stroke-dasharray="2 4" stroke-width="1.5"/><circle cy="-2" r="39" fill="none" stroke="currentColor"/>${art}<g transform="scale(-1 1)">${art}</g>${halo}</svg>`;
  }
  function weather(ctx, w, h, t, zone) {
    ctx.save();
    const snow = zone === 2,
      leaves = zone === 1 || zone === 6;
    const colors =
      zone === 6
        ? ['#ffc6dc', '#ffe3ee', '#ff9cc2']
        : zone === 4
          ? ['#8ff0d8', '#d4fff4', '#5fd0ff']
          : zone === 5
            ? ['#fff3a0', '#c8d8ff', '#ffffff']
            : leaves
      ? ['#fbec84', '#cdf060', '#ffe082']
      : snow
        ? ['#bcefff', '#ffffff', '#ecffff']
        : ['#eb61ff', '#ffa5cc', '#ff7960'];
    for (let i = 1; i <= (snow ? 100 : 51); i++) {
      const k = i % 3,
        phase = i * 1.86 + t * 0.001;
      const y = ((i * 215.683 + t * (0.012 + k * 0.006)) % (h + 20)) - 10;
      const x = (i * 517.83 + (snow ? 0.009 : 0.004) * t + 12 * Math.sin(phase)) % w;
      const d = (w / 800 + 0.72) * (1 + 0.38 * k);
      ctx.globalAlpha = (0.46 + 0.3 * Math.sin(phase * 2)) * (snow ? 0.87 : 1);
      ctx.fillStyle = colors[k];
      const sy = zone === 3 || zone === 7 || zone === 4 ? h - y : y;
      ctx.fillRect(Math.round(x), Math.round(sy), d, d);
      if (leaves && i % 3 === 0) ctx.fillRect(x + d * Math.cos(phase), sy + d, d * 1.3, d * 0.75);
      if ((snow || zone === 3 || zone === 7) && i % 7 === 0) {
        ctx.fillRect(x - d, sy, 3 * d, d * 0.6);
        ctx.fillRect(x, sy - d, d * 0.6, 3 * d);
      }
    }
    ctx.restore();
  }
  return { scene, selection, crest, weather, lands };
})();
