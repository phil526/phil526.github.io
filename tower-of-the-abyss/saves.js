/* Each file has its own key. Keeping the original key for slot one also
   preserves older builds' progress without a second copy or a migration write. */
const Saves = (() => {
  'use strict';
  const ids = [1, 2, 3];
  const key = (n) => (n === 1 ? 'pixelFired.v1' : 'pixelFired.v1.slot' + n);
  const temporary = new Map();
  function raw(k) {
    if (temporary.has(k)) return temporary.get(k);
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  }
  function put(k, value) {
    try {
      localStorage.setItem(k, value);
      temporary.delete(k);
      return true;
    } catch {
      // A blocked or full storage area can still support this tab's session.
      temporary.set(k, value);
      return false;
    }
  }
  function read(id) {
    const source = raw(key(id));
    if (source === null) return { id, source, empty: true };
    try {
      const value = JSON.parse(source);
      if (value?.data && typeof value.data === 'object' && !Array.isArray(value.data)) {
        const { run, data, squad, savedAt, muted } = value;
        if (
          !run ||
          (Array.isArray(run.heroes) &&
            run.heroes.length === 4 &&
            run.heroes.every((h) => Number.isInteger(h?.id) && DB.classes[h.id]) &&
            Array.isArray(run.grid) &&
            run.grid.length === 6 &&
            run.grid.every(
              (row) => Array.isArray(row) && row.every((node) => node && typeof node === 'object'),
            ) &&
            Array.isArray(run.path))
        )
          return { id, source, run, data, squad, savedAt, muted };
      }
    } catch {}
    return { id, source, damaged: true };
  }
  function write(slot, record) {
    const k = key(slot.id);
    // Don't let an older tab silently undo a new game or a more recent move.
    if (raw(k) !== slot.source) return 'conflict';
    const next = JSON.stringify({ ...record, savedAt: Date.now() });
    const persisted = put(k, next);
    slot.source = next;
    return persisted ? 'saved' : 'temporary';
  }
  function favourites(slot) {
    if (slot.id !== 1 || slot.empty) return {};
    try {
      return JSON.parse(raw('pixelFired.favourites.v1')) || {};
    } catch {
      return {};
    }
  }
  const audio = 'pixelFired.muted';
  return {
    read,
    write,
    favourites,
    list: () => ids.map(read),
    muted: () => (raw(audio) === null ? !!read(1).muted : raw(audio) === 'true'),
    mute: (value) => put(audio, String(value)),
  };
})();
