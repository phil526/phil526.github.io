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
    Slash: '#ff6a4a', // hot steel red, so blades don't share the Light gold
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
    return tier === 'big' ? Math.round(duration * 2.1) : duration;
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
      roll = 0, // degrees of camera roll
      blur = 0,
      grade = 0,
      flash = 0,
      white = 0, // near-white impact sphere, 0..1
      whiteGrow = 0,
      fg = 0,
      rays = 0, // light rays / speed lines from the caster, 0..1
      angle = 0; // 1 = the reverse-angle backdrop
    const cut = 0.8;
    if (sh.tier === 'big') {
      // A five-shot mini film like the clip: push in on the caster, hold the
      // close-up while the power gathers, whip to a new angle on the target,
      // a white flash on the blow, then the impact shot, then a hard cut wide.
      const push = out3(span(p, 0, 0.1));
      const gather = span(p, 0.1, 0.3);
      const swing = inOut(span(p, 0.3, 0.48));
      const hold = span(p, 0.48, cut);
      // A melee hero has already dashed most of the way in by the cut, so the
      // swing starts from there, not from the empty spot they left.
      // A spell's camera rides along with the bolt (effects.js comet timing:
      // 0.19 -> 0.53), so the reverse shot never waits on an idle target.
      const bolt = span(p, 0.19, 0.53);
      const from = sh.melee
        ? p > 0.3
          ? 0.55 + 0.45 * swing
          : swing
        : p > 0.3
          ? Math.min(1, bolt * (0.35 + 0.65 * bolt) + 0.12) // lead the bolt a little
          : 0;
      focus = {
        x: mix(sh.source.x, sh.target.x, from),
        y: mix(sh.source.y, sh.target.y, from),
      };
      zoom = 1 + 0.95 * push + 0.12 * gather - 0.12 * swing + 0.12 * hold;
      center = push;
      roll = sh.side * (2.6 * push + 0.8 * gather - 2.4 * swing + 0.7 * hold);
      orbit = sh.side * (0.25 * gather + 0.55 * swing + 0.12 * hold);
      // Zoom blur rides the camera's speed: the push and the whip.
      blur = 0.9 * sin(PI * span(p, 0, 0.13)) ** 0.7;
      blur = max(blur, 0.5 * sin(PI * span(p, 0.3, 0.4)));
      grade = 0.8 * span(p, 0, 0.14);
      // Light rays and speed lines burst from the caster while it gathers power.
      rays = span(p, 0.08, 0.15) * (1 - span(p, 0.27, 0.33));
      // Mid-whip, hidden by the blur, the set switches to the reverse angle.
      // A hard cut at the end of the gather: the whole swing then plays from
      // the reverse side, so nobody changes sides mid-move.
      angle = p > 0.3 ? 1 : 0;
      // Over-the-shoulder: the hero's own silhouette in the near foreground of
      // the reverse shot, so it reads as the camera having turned round.
      fg = 0;
      // The clip's white-out: a near-white sphere for a beat, then a long glow.
      // A hard-rimmed sphere that grows fast, holds a beat, then goes (about 0.15 s).
      white = p > sh.impact - 0.01 ? (1 - span(p, sh.impact + 0.05, sh.impact + 0.12)) ** 1.5 : 0;
      whiteGrow = span(p, sh.impact - 0.01, sh.impact + 0.03);
      if (sh.zap) white *= sh.zap;
      flash = p > sh.impact && p < sh.impact + 0.24 ? (1 - span(p, sh.impact, sh.impact + 0.24)) ** 1.2 : 0;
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
      // Whip back to the wide shot once the numbers have shown: fast, with a
      // smear, never a pop.
      // A near-cut back to wide, like the clip (a long whip smeared badly).
      const e = inOut(span(p, cut, cut + 0.05));
      focus = { x: mix(focus.x, c.x, e), y: mix(focus.y, c.y, e) };
      zoom = mix(zoom, 1, e);
      center = mix(center, 0, e);
      orbit = mix(orbit, 0, e);
      roll = mix(roll, 0, e);
      blur = 0;
      flash = 0;
      white = 0;
      rays = 0;
      fg = 0;
      angle = e < 0.5 ? angle : 0;
      grade *= 1 - span(p, cut, 1);
    }
    zoom = 1 + (zoom - 1) * strength;
    roll *= strength;
    center *= strength;
    orbit *= strength;
    const s = shake(sh, p);
    s.x *= 0.5 + 0.5 * strength;
    s.y *= 0.5 + 0.5 * strength;
    // Screen position the focus is pulled toward, then the pan that puts it there.
    // Pulled toward the middle of the open playfield, not the screen: the party
    // panel covers the right of the frame and the bars the top and bottom.
    // Reverse angle: the fighters are seen from the other side, so the whole
    // lens is mirrored (game.js) and the camera aims at the mirrored focus.
    // The mirror line runs through the target, so the target keeps its place on
    // screen (clear of the party panel) and the caster swings round behind it.
    // Philip 27 Dec: like the clip, the big move stays straight on, the blow
    // travelling right to left; only the painted set changes angle. So the
    // lens is never mirrored (the code path stays for reference).
    // Philip 28 Dec: heroes on the LEFT, enemies on the right. The battle is
    // still laid out heroes-right in stage units; the lens is mirrored about
    // the stage centre for every frame (game.js), so the camera aims at the
    // mirrored focus. The party panel now sits on the left of the frame.
    const mirror = true;
    const axis = w / 2;
    if (mirror) focus = { x: 2 * axis - focus.x, y: focus.y };
    const aim = sh.target && mirror ? { x: 2 * axis - sh.target.x, y: sh.target.y } : sh.target;
    // On a big skill the subject sits a little lower, so the back row's heads
    // stay clear of the top bar in the close-up.
    const pc = { x: w * (mirror ? 0.58 : 0.42), y: h * (sh.tier === 'big' ? 0.53 : 0.47) };
    const sx = c.x + (focus.x - c.x) * (1 - center) + (pc.x - c.x) * center,
      sy = c.y + (focus.y - c.y) * (1 - center) + (pc.y - c.y) * center;
    let tx = sx - (c.x + (focus.x - c.x) * zoom),
      ty = sy - (c.y + (focus.y - c.y) * zoom);
    // Once on the target, keep it inside the middle 70% of the frame.
    if (sh.tier === 'big' && p > (sh.melee ? 0.3 : 0.47) && aim) {
      const gx = c.x + (aim.x - c.x) * zoom + tx,
        gy = c.y + (aim.y - c.y) * zoom + ty;
      // On the reverse angle the target lands on the right, next to the party
      // panel: hold it nearer the middle so the blow is not jammed against it.
      const left = mirror ? 0.28 : 0.12,
        right = mirror ? 0.88 : 0.72;
      tx += clamp(w * left - gx, 0, w) - clamp(gx - w * right, 0, w);
      ty += clamp(h * 0.2 - gy, 0, h) - clamp(gy - h * 0.75, 0, h);
    }
    // Never pan past the stage edge: the fighters' and spells' layers end there.
    // (Mirrored, the layers span 2·axis − w … 2·axis instead of 0 … w.)
    // Mirrored, allow a little past the far edge so the target can sit in the
    // open middle; the backdrop is overscanned and the effects fade before it.
    const L = 2 * axis - w,
      R = L + w;
    tx = clamp(tx, w - c.x - (R - c.x) * zoom, -c.x - (L - c.x) * zoom);
    ty = clamp(ty, -(h - c.y) * (zoom - 1), c.y * (zoom - 1));
    return {
      zoom,
      tx: tx + s.x,
      ty: ty + s.y,
      orbit,
      roll,
      blur,
      grade,
      flash,
      white,
      whiteGrow,
      fg,
      rays,
      angle,
      mirror,
      axis,
      focus,
      color: sh.color,
      // The painted set sits behind the fighters, so it moves less and swings
      // the other way: that difference is what reads as depth.
      world: {
        zoom: 1 + (zoom - 1) * 0.7,
        tx: tx * 0.7 + orbit * 26 + s.x,
        ty: ty * 0.7 + s.y,
        yaw: orbit * -5.5,
        roll: roll * 0.7,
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
