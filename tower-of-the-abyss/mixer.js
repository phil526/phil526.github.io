/* Native sliders allow fine adjustment by touch or mouse. The game’s
   directional controls move between rows and adjust the same inputs. */
const Mixer = (() => {
  'use strict';
  const channels = [
    ['voice', 'Japanese voices', 'M3 4h18v12H10l-5 4v-4H3ZM7 9v2m3-4v6m4-5v4m3-3v2'],
    [
      'music',
      'Music',
      'M9 17V5l11-2v12M9 9l11-2M9 17a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0Zm11-2a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0Z',
    ],
    [
      'effects',
      'Sound effects',
      'M5 19l14-14M3 15l6 6M3 21l3-3M10 13l-7-7V3h3l7 7m1 6 2 2m-1 3 6-6m-3 3 3 3M13 8l5-5h3v3l-5 5',
    ],
  ];
  function hint(muted, pad) {
    if (muted) return 'Sound is muted. Unmute to hear previews.';
    if (!pad && matchMedia('(pointer: coarse)').matches) return 'Drag to adjust · Tap Test to listen';
    return '← → Adjust  ·  ' + (pad ? 'A' : 'Enter') + ' to test';
  }
  function draw(button, muted, pad) {
    const rows = channels.map(([key, label, path]) => {
      const n = music.level(key);
      const glyph = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>';
      const slider =
        '<input type="range" data-act="level-' +
        key +
        '" min="0" max="100" value="' +
        n +
        '" aria-label="' +
        label +
        ' volume" aria-valuetext="' +
        n +
        '%">';
      return (
        '<div class="mix-row">' +
        glyph +
        '<div class="mix-level"><div>' +
        label +
        '<span>' +
        n +
        '%</span></div>' +
        '<div class="mix-track" style="--level:' +
        n +
        '%">' +
        slider +
        '</div></div>' +
        button(
          'listen-' + key,
          '<i></i>Test',
          'btn mix-test',
          'aria-label="Test ' + label.toLowerCase() + '"',
        ) +
        '</div>'
      );
    });
    return (
      '<div class="mix-channels">' +
      rows.join('') +
      '</div>' +
      '<div class="mix-hint" aria-live="polite">' +
      hint(muted, pad) +
      '</div><div class="mix-actions">' +
      button('audio', uiIcon(muted ? 'muted' : 'sound') + (muted ? 'Unmute all' : 'Mute all')) +
      button('mixdone', 'Done', 'btn primary') +
      '</div>'
    );
  }
  function adjust(input, step = 0) {
    const key = input.dataset.act.slice(6);
    const n = music.level(key, Math.min(100, Math.max(0, input.valueAsNumber + step)));
    input.value = n;
    input.setAttribute('aria-valuetext', n + '%');
    input.parentElement.style.setProperty('--level', n + '%');
    input.closest('.mix-level').querySelector('span').textContent = n + '%';
  }
  function preview(id, muted, tip) {
    const key = id.split('-')[1];
    if (muted) return tip('Unmute all to hear previews.');
    if (!music.level(key)) return tip('Raise the volume to hear this channel.');
    music.preview(key);
  }
  return { draw, adjust, preview, hint };
})();
