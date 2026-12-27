// Battle formation: after picking four heroes, place them in a 2 + 2 line-up.
// Slots 0-1 are the front row (nearer the foes), slots 2-3 the back row.
// The rules themselves live in model.js (DB.ROW, rowDamage, rowGuard, intent).
const Formation = (() => {
  // How each class fights, used for the fit badges and the suggested line-up.
  // tank: holds the line; blade: swings a weapon; thrower: throws, so no reach loss;
  // caster: spells and prayers; hybrid: blade and spells.
  const kinds = ['blade', 'tank', 'caster', 'thrower', 'caster', 'thrower', 'blade', 'tank', 'hybrid', 'caster'];
  const frontWish = { tank: 0, blade: 1, hybrid: 2, thrower: 3, caster: 4 };
  const pct = (m) => Math.round(Math.abs(m - 1) * 100) + '%';

  function recommend(party) {
    const ranked = party
      .map((id, i) => ({ id, i, w: frontWish[kinds[id]] ?? 2 }))
      .sort((a, b) => a.w - b.w || a.i - b.i)
      .map((x) => x.id);
    // Within each row the sturdier hero stands on top (furthest from the camera).
    return ranked;
  }

  function fit(id, row) {
    const R = DB.ROW;
    const kind = kinds[id] || 'blade';
    if (row === 'front')
      return {
        tank: ['best', 'Holds the line for the back row'],
        blade: ['best', 'Weapon hits +' + pct(R.frontWeapon)],
        hybrid: ['good', 'Blade +' + pct(R.frontWeapon) + ', spells normal'],
        thrower: ['good', 'Throws +' + pct(R.frontWeapon) + ', but takes more hits'],
        caster: ['weak', 'Exposed: spells gain nothing here'],
      }[kind];
    return {
      tank: ['weak', 'Weapon hits −' + pct(R.backWeapon) + ', no one to protect'],
      blade: ['weak', 'Weapon hits −' + pct(R.backWeapon)],
      hybrid: ['good', 'Spells +' + pct(R.backSpell) + ', blade −' + pct(R.backWeapon)],
      thrower: ['best', 'Throws at full power from cover'],
      caster: ['best', 'Spells +' + pct(R.backSpell) + ' and sheltered'],
    }[kind];
  }

  function card(ui, slot, id) {
    const { classes, button, span, corners } = ui;
    const c = classes[id];
    const row = slot < 2 ? 'front' : 'back';
    const [grade, note] = fit(id, row);
    const label = { best: 'Ideal', good: 'Good', weak: 'Poor' }[grade];
    return button(
      'slot-' + slot,
      '<span class="form-art">' + face(id) + '</span>' +
        '<span class="form-text"><h3>' + c.hero + '</h3><b>' + c.name + ' · ' + c.role + '</b>' +
        span(label, 'form-fit ' + grade) + '<small>' + note + '</small></span>' +
        corners(),
      'form-card' + (ui.held === slot ? ' held' : '') + (ui.held >= 0 && ui.held !== slot ? ' target' : ''),
      'style="--c:' + c.color + '" aria-label="' + c.hero + ', ' + row + ' row, ' + label + ' fit. ' + note + '"',
    );
  }

  function view(ui) {
    const { formation, button, uiIcon, corners } = ui;
    const R = DB.ROW;
    const column = (row, title, slots, rules) =>
      '<div class="form-row ' + row + '"><h2><i></i>' + title + '<i></i></h2>' +
      slots.map((s) => card(ui, s, formation[s])).join('') +
      '<ul class="form-rules">' + rules.map((r) => '<li>' + r + '</li>').join('') + '</ul></div>';
    return (
      '<div class="column formation arrive">' +
      '<h1 class="heading"><i></i>Battle formation<i></i></h1>' +
      '<p class="form-help">' +
      (ui.held >= 0
        ? 'Now choose where ' + ui.classes[formation[ui.held]].given + ' should stand.'
        : 'Choose a hero, then a spot, to swap them. Two fight in front, two behind.') +
      '</p>' +
      '<div class="form-field">' +
      '<div class="form-foes" aria-hidden="true"><span>' + uiIcon('arrow') + '</span>Foes</div>' +
      column('front', 'Front row', [0, 1], [
        uiIcon('Slash') + 'Weapon hits <b>+' + pct(R.frontWeapon) + '</b>',
        uiIcon('Duel') + 'Foes aim single strikes here about <b>twice as often</b>',
      ]) +
      column('back', 'Back row', [2, 3], [
        uiIcon('Guard') + 'Takes <b>' + pct(R.backGuard) + ' less</b> damage while the front row stands',
        uiIcon('Staff') + 'Spells <b>+' + pct(R.backSpell) + '</b>',
        uiIcon('Dagger') + 'Swung weapons <b>−' + pct(R.backWeapon) + '</b> (Thief and Saboteur throw, so no loss)',
      ]) +
      '</div>' +
      '<div class="row launch form-launch">' +
      button('formback', '<span class="flip">' + uiIcon('arrow') + '</span>Party', 'destination form-back') +
      button('autoform', uiIcon('scale') + 'Suggest', 'destination form-auto', 'title="Tanks and blades in front, casters behind"') +
      button('start', uiIcon('gate') + 'Enter Tower' + corners(), 'embark ready') +
      '</div><div class="keys"></div></div>'
    );
  }

  return { kinds, recommend, fit, view };
})();
