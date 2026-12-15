/* Equipment can be inspected in battle. Use the same stock checks as a shop
   to change gear between rooms, including returning the previous trinket. */
const Equipment = (() => {
  let hero = 0,
    slot = 0;
  const safe = (g) => ['map', 'provisions', 'shop'].includes(g.screen);
  function open(index) {
    hero = index;
    slot = 0;
  }
  function view(g, button) {
    const h = g.heroes[hero];
    const entries = Traders.slotInfo(h);
    const safeHere = safe(g);
    const tabs = g.heroes
      .map((a, i) =>
        button(
          'wearer-' + i,
          '<span>' + face(a.id) + '</span>' + DB.classes[a.id].name,
          'kit-wearer' + (i === hero ? ' active' : ''),
          'aria-pressed="' + (hero === i) + '"',
        ),
      )
      .join('');
    const cells = entries
      .map((e, i) =>
        button(
          'socket-' + i,
          '<span class="kit-icon">' +
            (e.item ? Traders.illustration(e.item) : uiIcon(['Slash', 'Guard', 'Leaf', 'Gold'][i])) +
            '</span>' +
            '<span class="kit-title"><small>' +
            e.slot +
            '</small><b>' +
            (e.name || 'Empty') +
            '</b></span>' +
            '<span class="kit-info">' +
            (e.desc ? '<b>' + e.desc + '</b>' : '') +
            '<span>' +
            e.boon +
            '</span></span>',
          'kit-slot' + (i === slot ? ' active' : '') + (e.item ? ' filled' : ''),
          'aria-pressed="' + (slot === i) + '"',
        ),
      )
      .join('');
    const selected = entries[slot];
    const spares = Traders.stored(g).filter((item) => item.slot === slot);
    const swap = spares
      .map((item) => {
        const test = { ...h, charms: [...(h.charms || [])] };
        test.charms[slot] = item.id;
        return button(
          'fit-' + item.id,
          Traders.illustration(item) +
            '<span><b>' +
            item.name +
            '</b><small>' +
            Traders.slotInfo(test)[slot].desc +
            '</small></span>',
          'kit-fit',
        );
      })
      .join('');
    const change = selected.item ? button('removefit', 'Unequip', 'kit-fit takeoff') : '';
    return (
      '<div class="kit"><div class="kit-tabs">' +
      tabs +
      '</div><div class="kit-grid">' +
      cells +
      '</div>' +
      '<div class="kit-bottom"><p>' +
      (safeHere
        ? change || swap
          ? 'Select a spare or remove a trinket.'
          : 'Buy a ' + selected.slot.toLowerCase() + ' trinket at a shop to activate this class bonus.'
        : 'Change trinkets between rooms. Only filled slots grant bonuses.') +
      '</p>' +
      (safeHere && (change || swap) ? '<div class="kit-spares">' + change + swap + '</div>' : '') +
      '</div></div>'
    );
  }
  function act(g, id) {
    const [action, key] = id.split('-');
    if (action === 'wearer' && g.heroes[Number(key)]) {
      hero = Number(key);
      return { focus: id };
    }
    if (action === 'socket' && [0, 1, 2, 3].includes(Number(key))) {
      slot = Number(key);
      return { focus: id };
    }
    if (!safe(g)) return {};
    const heroItem = Traders.worn(g.heroes[hero], slot);
    const remove = action === 'removefit';
    const item = remove ? heroItem : Traders.stored(g).find((a) => a.id === key && a.slot === slot);
    if (!item || !(remove || action === 'fit')) return {};
    const select = (control) => Traders.act(g, 'trader-' + control, g.screen === 'shop');
    select('hero-' + hero);
    if (remove) select('slot-' + slot);
    else {
      select('pouch');
      select('offer-' + item.id);
    }
    const result = select('pay-' + item.id);
    return { changed: true, msg: result.msg, focus: 'socket-' + slot };
  }
  return { open, view, act };
})();
