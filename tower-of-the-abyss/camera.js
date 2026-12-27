/* HD-2D battle camera. Shot timings follow the reference battle clip Philip chose
   (26 Dec 2026): a locked wide shot while choosing, a fast push-in on the caster
   with zoom blur, a swing round to the target, one impact with a short decaying
   shake, then a hard cut back to the wide shot. The interface never moves.

   Everything is a pure function of the action clock (0..1) and the action length,
   so the camera stays in step with the spell effects at any frame rate. */
const BattleCam = (() => {
  'use strict';
  const { sin, PI, abs, max, min } = Math;
  const clamp = (v, l = 0, h = 1) => max(l, min(h, v));
  const span = (p, a, b) => clamp((p - a) / (b - a));
  const out3 = (t) => 1 - (1 - t) ** 3;
  const inOut = (t) => t * t * (3 - 2 * t);
  const mix = (a, b, t) => a + (b - a) * t;
  const tau = PI * 2;

  // Spell light used to grade the scene while a move plays. Matches the
  // palettes in effects.js closely enough without depending on its internals.
  const light = {
    Fire: '#ff7a2e',
    Inferno: '#ff6a24',
    Meteor: '#ff6a24',
    Flare: '#ff7a2e',
    'Blood Edge': '#ff4a52',
    'War Cry': '#ff5a4a',
    Earthsplitter: '#e0894a',
    Ice: '#47b8ff',
    Whiteout: '#7fd8ff',
    'Frozen Howl': '#47b8ff',
    'Snow Blind': '#7fd8ff',
    'Cold Snap': '#47b8ff',
    Thunderclap: '#5cc8ff',
    'Aegis Blow': '#5cc8ff',
    Blunt: '#6fbfff',
    Light: '#ffc95a',
    Judgment: '#ffc95a',
    Sanctuary: '#ffd27a',
    Starfall: '#9d8cff',
    Slash: '#ffc260',
    'Gold Rush': '#ffc95a',
    Stampede: '#ffb44a',
    Dark: '#b24cff',
    Nightfall: '#8a4cff',
    'Soul Rend': '#9a4cff',
    'Dusk Veil': '#8a4cff',
    'Void Cry': '#c46cff',
    'Sonic Wave': '#c46cff',
    'Black Lotus': '#d24cc0',
    'Starfall Rift': '#e0407a',
    'Rift Pulse': '#e0407a',
    Venom: '#7ee05a',
    'Acid Rain': '#7ee05a',
    'Spore Cloud': '#7ee05a',
    'Briar Storm': '#5cd46a',
    'Needle Rain': '#5cd46a',
    Heal: '#5cf0a0',
    Potion: '#5cf0a0',
    Dagger: '#3fe0c4',
    Piercing: '#3fe0c4',
    Backstab: '#3fe0c4',
    Buff: '#6fc8ff',
    Guard: '#6fc8ff',
  };
  const bigEnemy = ['Inferno', 'Briar Storm', 'Whiteout', 'Starfall Rift'];

  // Decide how much camera a move gets.
  //  big  : hero skills that hit foes, boss and area spells (push, swing, heavy shake)
  //  hit  : basic attacks and ordinary enemy blows (short push, light shake)
  //  calm : heals, guards, buffs and items (gentle push, no shake)
  function plan(fx, points, duration) {
    const source = points[fx.source];
    const strikes = fx.hits.filter(([i, , k]) => i !== fx.source && (k === 'hurt' || k === 'crit'));
    const target = points[strikes[0]?.[0]] || points[fx.hits[0]?.[0]] || source || points[0];
    const hero = fx.source >= 0 && fx.source < 4;
    const crit = strikes.some(([, , k]) => k === 'crit');
    let tier = 'calm';
    if (strikes.length) {
      if (hero) tier = fx.skill > 0 && fx.skill !== 3 ? 'big' : 'hit';
      else tier = bigEnemy.includes(fx.name) || strikes.length > 1 ? 'big' : 'hit';
    }
    // Everyone struck, averaged, so area spells frame the whole group.
    const struck = strikes.map(([i]) => points[i]).filter(Boolean);
    const group = struck.length
      ? {
          x: struck.reduce((s, p) => s + p.x, 0) / struck.length,
          y: struck.reduce((s, p) => s + p.y, 0) / struck.length,
        }
      : target;
    return {
      tier,
      crit,
      duration,
      hero,
      source: source || target,
      target: group || target,
      side: hero ? 1 : -1,
      color: light[fx.name] || light[fx.type] || (hero ? '#ffc260' : '#ff6a4a'),
      impact: 0.52,
    };
  }

  // How long a move plays. Big moves get extra time for the push and swing.
  function stretch(fx, duration, points) {
    const tier = plan(fx, points, duration).tier;
    return tier === 'big' ? Math.round(duration * 1.38) : duration;
  }

  function shake(sh, p) {
    // Seconds since the blow lands. Roughly 11 Hz side to side, a little up and
    // down, dying away to nothing (the clip settles in about 0.3 s).
    const s = ((p - sh.impact) * sh.duration) / 1000;
    const length = sh.tier === 'big' ? 0.34 : 0.2;
    if (s < 0 || s > length) return { x: 0, y: 0 };
    const amp = (sh.tier === 'big' ? 17 : 6) * (sh.crit ? 1.4 : 1);
    const decay = (1 - s / length) ** 2;
    return {
      x: amp * decay * sin(tau * 11 * s + 0.6),
      y: amp * 0.45 * decay * sin(tau * 13 * s + 2.1),
    };
  }

  // Returns the camera for this instant. Focus is in stage units (rem).
  // strength: 1 on wide screens; smaller on portrait, where the battlefield is
  // only the top half of the screen and a big push would hide fighters.
  function frame(sh, p, w, h, strength = 1) {
    const c = { x: w / 2, y: h / 2 };
    let focus = c,
      zoom = 1,
      center = 0, // how far the focus is pulled toward the middle of the frame
      orbit = 0, // -1..1, sideways swing round the focus
      blur = 0,
      grade = 0,
      flash = 0;
    const cut = 0.84;
    if (sh.tier === 'big') {
      const push = out3(span(p, 0, 0.22));
      const swing = inOut(span(p, 0.22, 0.48));
      const hold = span(p, 0.48, cut);
      focus = {
        x: mix(sh.source.x, sh.target.x, swing),
        y: mix(sh.source.y, sh.target.y, swing),
      };
      zoom = 1 + 0.3 * push - 0.08 * swing + 0.04 * hold;
      center = 0.62 * push;
      orbit = sh.side * (swing + 0.18 * hold);
      // Blur follows how fast the camera is moving in.
      blur = p < 0.22 ? (1 - span(p, 0, 0.22)) ** 1.5 : 0;
      grade = 0.75 * span(p, 0, 0.16);
      // A long warm bloom on the blow, like the clip's blown-out highlight.
      flash = p > sh.impact && p < sh.impact + 0.16 ? (1 - span(p, sh.impact, sh.impact + 0.16)) ** 1.6 : 0;
    } else if (sh.tier === 'hit') {
      const push = out3(span(p, 0, 0.3));
      focus = {
        x: mix(sh.source.x, sh.target.x, 0.62),
        y: mix(sh.source.y, sh.target.y, 0.62),
      };
      zoom = 1 + 0.12 * push + 0.02 * span(p, 0.3, cut);
      center = 0.35 * push;
      orbit = sh.side * 0.3 * inOut(span(p, 0.1, 0.6));
      grade = 0.25 * span(p, 0.05, 0.25);
      flash =
        sh.crit && p > sh.impact && p < sh.impact + 0.04 ? 0.7 * (1 - span(p, sh.impact, sh.impact + 0.04)) : 0;
    } else {
      // Calm moves ease in and out with no cut.
      const k = sin(PI * clamp(p)) ** 2;
      focus = sh.target;
      zoom = 1 + 0.06 * k;
      center = 0.25 * k;
      grade = 0.3 * k;
    }
    if (sh.tier !== 'calm' && p >= cut) {
      // Hard cut back to the wide shot once the numbers have shown.
      focus = c;
      zoom = 1;
      center = 0;
      orbit = 0;
      blur = 0;
      flash = 0;
      grade *= 1 - span(p, cut, 1);
    }
    zoom = 1 + (zoom - 1) * strength;
    center *= strength;
    orbit *= strength;
    const s = shake(sh, p);
    s.x *= 0.5 + 0.5 * strength;
    s.y *= 0.5 + 0.5 * strength;
    // Screen position the focus is pulled toward, then the pan that puts it there.
    const sx = c.x + (focus.x - c.x) * (1 - center),
      sy = c.y + (focus.y - c.y) * (1 - center);
    const tx = sx - (c.x + (focus.x - c.x) * zoom),
      ty = sy - (c.y + (focus.y - c.y) * zoom);
    return {
      zoom,
      tx: tx + s.x,
      ty: ty + s.y,
      orbit,
      blur,
      grade,
      flash,
      focus,
      color: sh.color,
      // The painted set sits behind the fighters, so it moves less and swings
      // the other way: that difference is what reads as depth.
      world: {
        zoom: 1 + (zoom - 1) * 0.7,
        tx: tx * 0.7 + orbit * 26 + s.x,
        ty: ty * 0.7 + s.y,
        yaw: orbit * -5.5,
      },
    };
  }

  // Fighters nearer the camera (lower on screen) slide further during a swing.
  function parallax(cam, foot, h) {
    return -cam.orbit * ((foot - h * 0.55) / h) * 46;
  }

  return { plan, frame, stretch, parallax, light };
})();
if (typeof module !== 'undefined') module.exports = BattleCam;
