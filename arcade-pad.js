/* Trocadero Arcade • no page zoom on iPad/iPhone (26 Dec 2026).
   Safari ignores user-scalable=no, so a pinch (two thumbs on the glass), a double tap or
   tapping a small text box could enlarge a game and leave it stuck. This stops those zooms
   without touching the game's own touch controls, and menus still swipe-scroll. */
(() => {
  'use strict';
  if (window.TrocaderoNoZoom || !document.documentElement) return;
  window.TrocaderoNoZoom = true;
  const d = document, root = d.documentElement, vv = window.visualViewport;
  const zoomed = () => !!vv && vv.scale > 1.02;
  const typing = el => !!(el && el.closest && el.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]),textarea,select,[contenteditable]:not([contenteditable="false"])'));

  // 1. Pinch and double-tap zoom, plus the long-press magnifier. The rules have zero
  //    specificity and go first in <head>, so every game's own touch-action and
  //    user-select rules still win. pan-x pan-y keeps scrolling but drops zooming.
  //    While the page is enlarged, pinching is let back in everywhere as the way out.
  const st = d.createElement('style');
  st.id = 'trocadero-nozoom';
  st.textContent = ':where(*){touch-action:pan-x pan-y}' +
    ':where(html){-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}' +
    ':where(input,textarea,select,[contenteditable]:not([contenteditable="false"])){-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}' +
    'html.troc-enlarged,html.troc-enlarged *{touch-action:pan-x pan-y pinch-zoom!important}' +
    '#troc-enlarged{position:fixed;left:0;top:0;z-index:2147483647;transform-origin:0 0;padding:10px 14px;border-radius:8px;background:rgba(2,5,7,.9);color:#fff;font:600 15px/1.35 system-ui,sans-serif;letter-spacing:0;text-transform:none;border:1px solid rgba(255,255,255,.4);pointer-events:none}';
  const head = d.head || root;
  head.insertBefore(st, head.firstChild);

  // 2. Viewport tag: maximum-scale=1 also stops Safari zooming in when a text box gets focus.
  let fixed = '';
  const meta = () => {
    let m = d.querySelector('meta[name="viewport"]');
    if (!m) { m = d.createElement('meta'); m.name = 'viewport'; (d.head || root).appendChild(m); }
    return m;
  };
  const fixMeta = () => {
    const m = meta();
    const kept = (m.content || 'width=device-width').split(',').map(s => s.trim()).filter(s => s && !/scal/i.test(s));
    if (!kept.some(s => /^width/i.test(s))) kept.unshift('width=device-width');
    fixed = kept.concat('initial-scale=1', 'minimum-scale=1', 'maximum-scale=1', 'user-scalable=no').join(',');
    if (m.content !== fixed) m.content = fixed;
  };
  fixMeta();
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', fixMeta, { once: true });

  // 3. Any pinch that gets past the style rule. Only blocked at normal size, so an
  //    enlarged page can always be pinched back out.
  const firm = { capture: true, passive: false };
  const stop = e => { if (e.cancelable && !zoomed()) e.preventDefault(); };
  d.addEventListener('gesturestart', stop, firm);
  d.addEventListener('gesturechange', stop, firm);
  d.addEventListener('touchmove', e => { if (e.touches && e.touches.length > 1) stop(e); }, firm);

  // 4. Enlarged anyway: ask Safari for normal size, and if it won't, let the player
  //    pinch it back and say so.
  if (!vv) return;
  let note = null, timer = 0;
  const place = () => {
    if (note) note.style.transform = 'translate(' + (vv.offsetLeft + 12 / vv.scale) + 'px,' + (vv.offsetTop + 12 / vv.scale) + 'px) scale(' + (1 / vv.scale) + ')';
  };
  const check = () => {
    const on = zoomed() && !typing(d.activeElement);
    if (on && !timer && !note) {
      const m = meta();
      m.content = fixed.replace('maximum-scale=1', 'maximum-scale=1.001');
      requestAnimationFrame(() => { m.content = fixed; });
      timer = setTimeout(() => {
        timer = 0;
        if (!zoomed() || !d.body) return;
        root.classList.add('troc-enlarged');
        note = d.createElement('div');
        note.id = 'troc-enlarged';
        note.textContent = 'Pinch two fingers together to make the screen normal again';
        d.body.appendChild(note);
        place();
      }, 400);
    }
    if (!on && note) { note.remove(); note = null; root.classList.remove('troc-enlarged'); }
    place();
  };
  vv.addEventListener('resize', check);
  vv.addEventListener('scroll', place);
  addEventListener('pageshow', check);
  check();
})();

/* Trocadero Arcade \u2022 Xbox controls. This file makes no network requests.
   Games call read() explicitly, leaving the browser's Gamepad API untouched.
   Each layout uses the standard A B X Y LB RB LT RT View Menu LS RS \u2191 \u2193 \u2190 \u2192 order. */
(() => {
  'use strict';
  if (window.TrocaderoPad) return;
  const games = {
  "palax-2.0": {
    "title": "Palax 2.0",
    "sticks": [
      "Pitch and yaw",
      "Roll"
    ],
    "actions": [
      "Missile",
      "Dodge right",
      "Dodge left",
      "Bomb",
      "Brake",
      "Boost",
      "Lock on",
      "Fire",
      "Change view",
      "Pause",
      "Drone order / choice 1",
      "Alt. weapon / choice 2",
      "Pitch up",
      "Pitch down",
      "Yaw left",
      "Yaw right"
    ],
    "note": "Use the left stick to fly. Hold LT to lock, then tap A to launch a missile."
  },
  "nightfall": {
    "title": "Nightfall",
    "sticks": [
      "Move",
      "Look"
    ],
    "actions": [
      "Lift / collect chip",
      "Crouch",
      "Recharge",
      "",
      "Threat pulse",
      "Bullet time",
      "Focus",
      "Fire",
      "",
      "Pause",
      "Sprint (hold)",
      "",
      "",
      "",
      "Lean left",
      "Lean right"
    ]
  },
  "endz-street-clash": {
    "title": "ENDZ \u2014 Street Clash",
    "sticks": [
      "Move",
      ""
    ],
    "actions": [
      "Jump",
      "Dash",
      "Light attack",
      "Heavy attack",
      "Rush",
      "Fall",
      "",
      "Crossfire",
      "Training drill",
      "Pause",
      "",
      "",
      "Up",
      "Down",
      "Left",
      "Right"
    ],
    "note": "Use the left stick or D-pad to fight. Tap View in Training to change the drill."
  },
  "tower-of-the-abyss": {
    "title": "Spire of the Fallen Star",
    "sticks": [
      "Navigate",
      ""
    ],
    "actions": [
      "Choose",
      "Back",
      "Bag",
      "Guide",
      "Inn / previous target",
      "Next target",
      "",
      "",
      "",
      "Menu",
      "",
      "",
      "Up",
      "Down",
      "Left",
      "Right"
    ]
  },
  "blackwake": {
    "title": "Blackwake",
    "sticks": [
      "Steer and set speed",
      "Orbit camera"
    ],
    "actions": [
      "Take helm / full sail",
      "Back / resume",
      "Repair hull",
      "Sound",
      "Repair hull",
      "Full sail",
      "Reduce speed",
      "Fire broadside",
      "",
      "Pause",
      "",
      "",
      "Speed up",
      "Slow down",
      "Steer left",
      "Steer right"
    ],
    "note": "Steer with the left stick. Push up to take the helm. RT fires at the nearest ship."
  },
  "gangs-of-london": {
    "title": "The Dons of London",
    "sticks": [
      "Move / steer",
      "Look"
    ],
    "actions": [
      "Jump / handbrake",
      "Slide, crouch / rear view",
      "Reload / use",
      "Tap to swap, hold for melee / enter or exit car",
      "Swap or answer phone / interact on foot",
      "Hold and release to throw",
      "Aim / brake or reverse",
      "Fire / accelerate",
      "Scores / grenade shop / map",
      "Pause",
      "Sprint / horn",
      "Melee",
      "Ping",
      "Change view",
      "Swap weapons",
      "Tap to swap or change shoulder, hold to cycle grenades"
    ],
    "note": "Choose your crew and outfit. Use View on the loadout or result screen for extra grenades. Tap Y to switch guns or hold it for melee. Hold RB to throw further and release to throw. Hold D-pad right to cycle grenades. D-pad down changes view. D-pad up pings. LB answers a call."
  },
  "elevens": {
    "title": "Elevens",
    "sticks": [
      "Move",
      "Skill flick"
    ],
    "actions": [
      "Pass / tackle",
      "Shoot / tackle",
      "Cross / slide tackle",
      "Through / contain",
      "Switch / call run",
      "Close control",
      "Jockey / modifier",
      "Sprint",
      "Offside trap",
      "Pause",
      "Team press",
      "Skill / keeper",
      "Move up",
      "Move down",
      "Move left",
      "Move right"
    ],
    "note": "On the ball, A passes, B shoots, X crosses and Y plays a through ball."
  },
  "palax": {
    "title": "PALAX First Flight",
    "sticks": [
      "Pitch and yaw",
      "Roll"
    ],
    "actions": [
      "Missile",
      "Dodge right",
      "Dodge left",
      "Bomb",
      "Brake",
      "Boost",
      "Lock on",
      "Fire",
      "Change view",
      "Pause",
      "Drone order",
      "Alt. weapon",
      "Pitch up",
      "Pitch down",
      "Yaw left",
      "Yaw right"
    ]
  },
  "chalk-court": {
    "title": "Chalk Court",
    "sticks": [
      "Move",
      ""
    ],
    "actions": [
      "Pass / steal",
      "Super",
      "Shoot / block",
      "Super",
      "Turbo",
      "Turbo",
      "Turbo",
      "Turbo",
      "Pause",
      "Pause",
      "",
      "",
      "Up",
      "Down",
      "Left",
      "Right"
    ],
    "note": "Hold RT for turbo. A passes on attack and steals on defence. X shoots or blocks."
  },
  "harlow-heat": {
    "title": "Harlow Heat",
    "sticks": [
      "Move",
      ""
    ],
    "actions": [
      "Jump",
      "Special",
      "Attack",
      "Attack",
      "Dash",
      "Guard",
      "Dash",
      "Special",
      "Taunt",
      "Pause",
      "Dash",
      "",
      "Up",
      "Down",
      "Left",
      "Right"
    ]
  },
  "skyforge": {
    "title": "Rocket Ronnie's Adventures",
    "sticks": [
      "Move",
      "Look"
    ],
    "actions": [
      "Fly (hold)",
      "Dash / roll",
      "Fire",
      "Shield",
      "Sprint / boost",
      "Special",
      "Aim",
      "Fire",
      "Pause",
      "Pause",
      "Sprint / boost",
      "Camera",
      "Up",
      "Down",
      "Left",
      "Right"
    ]
  },
  "rush-hour": {
    "title": "Rush Hour",
    "sticks": [
      "Jump / duck",
      ""
    ],
    "actions": [
      "Jump",
      "Duck",
      "Trick",
      "Pause",
      "Brake",
      "Pedal",
      "Brake",
      "Pedal",
      "",
      "Pause",
      "",
      "",
      "Jump",
      "Duck",
      "Menu left",
      "Menu right"
    ],
    "note": "Push up or press A to jump. Hold B to duck. RT pedals and LT brakes."
  },
  "dead-air": {
    "title": "DEAD AIR",
    "sticks": [
      "Move",
      "Aim and fire"
    ],
    "actions": [
      "Dash",
      "Dash",
      "Fire",
      "Fire",
      "Dash",
      "Fire",
      "Dash",
      "Fire",
      "Pause",
      "Pause",
      "",
      "",
      "Move up",
      "Move down",
      "Move left",
      "Move right"
    ],
    "note": "The right stick aims and fires. Use RT for manual fire and B to dash."
  },
  "dead_mans_swing": {
    "title": "Dead Man's Swing",
    "sticks": [
      "Move",
      ""
    ],
    "actions": [
      "Jump",
      "Slide / dodge",
      "Fire",
      "Special",
      "Special",
      "Special",
      "Slide / dodge",
      "Fire",
      "",
      "Pause",
      "",
      "",
      "Up",
      "Down",
      "Left",
      "Right"
    ]
  },
  "neon_ward": {
    "title": "NEON WARD",
    "sticks": [
      "Move",
      ""
    ],
    "actions": [
      "Jump",
      "Special",
      "Attack",
      "Taunt",
      "Dash",
      "Taunt",
      "Ultimate",
      "Special",
      "",
      "Pause",
      "Dash",
      "",
      "Up",
      "Down",
      "Left",
      "Right"
    ]
  },
  "order-up": {
    "title": "ORDER UP!",
    "sticks": [
      "Move",
      ""
    ],
    "actions": [
      "Pick up / drop",
      "Dash",
      "Use",
      "Switch chef",
      "Help",
      "Switch chef",
      "Dash",
      "Use",
      "Pause",
      "Pause",
      "",
      "",
      "Move up",
      "Move down",
      "Move left",
      "Move right"
    ],
    "note": "Use A to pick up or drop, X to use and B to dash. Y switches chef."
  },
  "overgrown-city": {
    "title": "The Overgrown City",
    "sticks": [
      "Move",
      ""
    ],
    "actions": [
      "Jump",
      "Dash",
      "Staff attack",
      "Grapple",
      "Dash",
      "Grapple",
      "Dash",
      "Grapple",
      "Map",
      "Pause",
      "",
      "",
      "Up",
      "Down",
      "Left",
      "Right"
    ]
  },
  "toll-breakers": {
    "title": "Toll Breakers",
    "sticks": [
      "Power and angle",
      ""
    ],
    "actions": [
      "Launch / power",
      "Back / pause",
      "Retry / shop",
      "Look around",
      "Previous hero",
      "Next hero",
      "",
      "Quick play",
      "Look around",
      "Pause",
      "",
      "",
      "Up",
      "Down",
      "Left",
      "Right"
    ]
  },
  "halvane-in-bloom": {
    "title": "Halvane in Bloom",
    "sticks": [
      "Move cursor",
      ""
    ],
    "actions": [
      "Select / place",
      "Cancel",
      "Bloom / shop",
      "Hint",
      "Previous page",
      "Next page",
      "",
      "",
      "",
      "Menu",
      "",
      "",
      "Up",
      "Down",
      "Left",
      "Right"
    ]
  },
  "hedgehold": {
    "title": "Hedgehold",
    "sticks": [
      "Move cursor",
      ""
    ],
    "actions": [
      "Select / build",
      "Cancel",
      "Next wave",
      "Storm",
      "Previous tower",
      "Next tower",
      "",
      "Roll",
      "Target mode",
      "Pause",
      "",
      "",
      "Up",
      "Down",
      "Left",
      "Right"
    ]
  },
  "powder-panic": {
    "title": "Powder Panic",
    "sticks": [
      "Jump / duck",
      ""
    ],
    "actions": [
      "Jump",
      "Duck",
      "Trick",
      "Pause",
      "Tuck",
      "Tuck",
      "Tuck",
      "Tuck",
      "",
      "Pause",
      "",
      "",
      "Jump",
      "Duck",
      "Menu left",
      "Menu right"
    ]
  },
  "kagura-line": {
    "title": "Kagura Line",
    "sticks": [
      "Move",
      "Aim and fire"
    ],
    "actions": [
      "Roll",
      "Surge",
      "Pulse",
      "Swap weapon",
      "Pulse",
      "Surge",
      "Roll",
      "Fire",
      "Pause",
      "Pause",
      "",
      "",
      "Move up",
      "Move down",
      "Move left",
      "Move right"
    ]
  },
  "night-sortie": {
    "title": "Night Sortie",
    "sticks": [
      "Move",
      "Aim"
    ],
    "actions": [
      "Jet hop",
      "Dodge / boost",
      "Reload",
      "Repair",
      "Special",
      "Saber / missiles",
      "Missiles / zoom",
      "Fire rifle",
      "Map",
      "Pause",
      "Camera",
      "Support / lock",
      "Support",
      "Saber",
      "Previous target",
      "Next target"
    ],
    "note": "In chase view, LT zooms, RB locks missiles, \u2193 uses the saber and RS locks a target."
  },
  "sloggers": {
    "title": "Sloggers",
    "sticks": [
      "Aim",
      ""
    ],
    "actions": [
      "Swing",
      "",
      "Power shot",
      "Pause",
      "Step back",
      "Step in",
      "",
      "Power shot",
      "",
      "Pause",
      "",
      "",
      "Aim up",
      "Aim down",
      "Aim left",
      "Aim right"
    ],
    "note": "Use the left stick to aim. Tap A for a swing or hold RT for a power shot."
  },
  "fracture": {
    "title": "Fracture",
    "sticks": [
      "Move",
      "Look"
    ],
    "actions": [
      "Jump",
      "Slide / crouch",
      "Interact / reload",
      "Next weapon",
      "Hold / follow",
      "Grenade",
      "Aim",
      "Fire",
      "Sound",
      "Pause",
      "Sprint",
      "Interact",
      "Interact",
      "Reload",
      "Previous weapon",
      "Next weapon"
    ]
  },
  "squeakshot": {
    "title": "Squeakshot",
    "sticks": [
      "Move",
      "Turn"
    ],
    "actions": [
      "Roll",
      "Roll",
      "Fire",
      "Pause",
      "Roll",
      "Roll",
      "Roll",
      "Fire",
      "",
      "Pause",
      "",
      "",
      "Move up",
      "Move down",
      "Move left",
      "Move right"
    ],
    "note": "Move with the left stick and turn with the right. RT fires. A or B rolls."
  }
};
  const path = location.pathname.split('/').filter(Boolean);
  const game = Object.hasOwn(games, path[0]) ? path[0] : '';
  if (!game && path.length && path[0] !== 'index.html') return;
  const labels = ['A','B','X','Y','LB','RB','LT','RT','View','Menu','LS','RS','\u2191','\u2193','\u2190','\u2192'];
  const standard = () => labels.map((_, i) => i);
  const defaults = () => ({ buttons: standard(), swapSticks: false, invert: false });
  const profiles = new Map();
  const storageKey = slug => 'trocadero.xbox.1.' + slug;
  function profile(slug) {
    if (!profiles.has(slug)) {
      let value = defaults();
      try {
        const data = JSON.parse(localStorage.getItem(storageKey(slug)));
        const b = data?.buttons;
        if (Array.isArray(b) && b.length === 16 && new Set(b).size === 16 &&
            b.every(n => Number.isInteger(n) && n >= 0 && n < 16))
          value = { buttons: b, swapSticks: data.swapSticks === true, invert: data.invert === true };
      } catch {}
      profiles.set(slug, value);
    }
    return profiles.get(slug);
  }
  addEventListener('storage', e => {
    if (!e.key || e.key.startsWith('trocadero.xbox.1.')) profiles.clear();
  });
  function getPads() {
    try { return Array.from(navigator.getGamepads?.() || []); } catch { return []; }
  }
  function xbox(p) {
    return p && p.connected !== false && p.axes?.length >= 4 && p.buttons?.length >= 16 &&
      !/DualSense|DualShock|PlayStation|054c|Nintendo|057e|Joy-Con/i.test(p.id || '') &&
      (p.mapping === 'standard' || /Xbox|XInput|045e/i.test(p.id || ''));
  }
  const visible = () => !document.hidden && document.hasFocus();
  const held = (p,i) => !!p?.buttons?.[i]?.pressed || (p?.buttons?.[i]?.value || 0) >= (i===6||i===7 ? .18 : .5);
  const any = (p, min=.3) => p.buttons.some((_,i) => held(p,i)) ||
    p.axes.slice(0,4).some(v => Math.abs(v) > min);
  const blank = Object.freeze({ pressed: false, value: 0, touched: false });
  const parted = new Set();
  const previous = new Map();
  const triggers = new Map();
  let selected = -1, messageShown = false, menuAt = -1, owner = -1;
  let modal = null, root, panel, toast, timer, last, armed, choice, pending, status, current;
  let stickDir = -1, repeatAt = 0, joystick = null;
  const multi = new Set(["endz-street-clash","elevens","palax","chalk-court","harlow-heat","skyforge","rush-hour","dead-air","dead_mans_swing","neon_ward","order-up","powder-panic","kagura-line","night-sortie","sloggers","squeakshot"]);
  function waitRelease() {
    for (const p of getPads()) if (xbox(p)) parted.add(p.index);
    triggers.clear();
    previous.clear();
    menuAt = -1;
    owner = -1;
  }
  try {
    if (game && sessionStorage.getItem('trocadero.pad.enter') === game) {
      waitRelease();
      sessionStorage.removeItem('trocadero.pad.enter');
    }
  } catch {}
  addEventListener('blur', waitRelease);
  addEventListener('pagehide', waitRelease);
  addEventListener('pageshow', e => { if (e.persisted) waitRelease(); });
  document.addEventListener('visibilitychange', waitRelease);
  addEventListener('gamepaddisconnected', e => {
    const i = e.gamepad.index;
    parted.delete(i);
    previous.delete(i);
    triggers.delete(i);
    if (i === selected) selected = -1;
    if (i === owner) { menuAt = -1; owner = -1; }
    if (modal && joystick === i) { armed = false; joystick = null; pending = null; render('Controller disconnected. Reconnect or press Esc.'); }
  });
  function buttons(p, blocked) {
    if (blocked) return p.buttons.map(() => blank);
    const latch = triggers.get(p.index) || [false,false];
    const src = p.buttons.slice();
    for (let i=6;i<8;i++) {
      const b = src[i];
      if (!b) continue;
      const value = Math.min(1, Math.max(0, Number(b.value) || (b.pressed ? 1 : 0)));
      const down = !!b.pressed || value >= (latch[i-6] ? .10 : .18);
      latch[i-6] = down;
      if (down !== b.pressed || value !== b.value)
        src[i] = { value, pressed: down, touched: b.touched || down };
    }
    triggers.set(p.index,latch);
    if (!game) return src;
    const cfg = profile(game);
    const result = cfg.buttons.map(n => src[n] || blank);
    for (let i=16;i<src.length;i++) result.push(src[i]);
    return result;
  }
  function project(p, blocked) {
    const axes = blocked ? p.axes.map(() => 0) : p.axes.slice();
    if (!blocked && game) {
      const cfg = profile(game);
      if (cfg.swapSticks) [axes[0],axes[1],axes[2],axes[3]] = [axes[2],axes[3],axes[0],axes[1]];
      if (cfg.invert && axes[3]) axes[3] = -axes[3];
    }
    return { index:p.index, id:p.id, mapping:'standard', connected:p.connected !== false,
      timestamp:p.timestamp, axes, buttons:buttons(p,blocked),
      vibrationActuator:p.vibrationActuator, hapticActuators:p.hapticActuators };
  }
  function read() {
    const all = getPads();
    const front = visible();
    if (front && !modal) {
      const live = all.find(p => xbox(p) && any(p,.39) && !parted.has(p.index));
      if (live) selected = live.index;
    }
    const single = !multi.has(game) && xbox(all[selected]);
    return all.map(p => {
      if (!p || p.connected === false) return null;
      if (!xbox(p)) return single && !any(p,.42) ? null : p;
      if (single && p.index !== selected) return null;
      const locked = !front || modal || parted.has(p.index);
      if (!front) parted.add(p.index);
      else if (!modal && parted.has(p.index) && !any(p,.22)) parted.delete(p.index);
      return project(p,locked);
    });
  }
  function create() {
    if (root) return;
    const host = document.createElement('div');
    host.id = 'trocadero-controller';
    host.style.cssText = 'position:fixed!important;inset:0!important;z-index:2147483646!important;pointer-events:none!important;display:block!important';
    (document.fullscreenElement || document.body).appendChild(host);
    root = host.attachShadow({mode:'open'});
    root.innerHTML = `<style>
:host{color-scheme:dark}
*{box-sizing:border-box}
[hidden]{display:none!important}
dialog,.hint{font:500 15px/1.32 system-ui,'Segoe UI',sans-serif;letter-spacing:normal;text-align:left;text-transform:none;color:#f3f5ff;background:#0d1525;box-shadow:0 20px 90px #050a16ab}
.hint{position:fixed;bottom:max(18px,5vh);left:50%;transform:translateX(-50%);padding:12px 19px;border:1px solid #4b6278;border-radius:24px;width:max-content;max-width:94vw;font-size:14px;line-height:1.5}
.hint b,.hint strong{color:#7cf3cc}.hint strong{margin-right:12px}
dialog{position:fixed;margin:auto;inset:0;width:min(750px,95vw);max-width:95vw;height:auto;max-height:94vh;max-height:94dvh;padding:0;border:1px solid #586a85;border-radius:19px;pointer-events:auto;cursor:default;overflow:hidden;user-select:none}
dialog[open]{display:flex;flex-direction:column}
dialog::backdrop{background:#020511bc;pointer-events:auto}
header,footer,.prompt,.buttons{display:flex;gap:12px;align-items:center}
header,footer,.note{flex:none}header{padding:19px 23px 4px}
.title{min-width:0;flex:1}
.eyebrow{display:flex;align-items:center;font-size:11px;font-weight:800;letter-spacing:1.7px;color:#7cf3cc;text-transform:uppercase;gap:8px}
.eyebrow svg{color:#81edc9}
h2{margin:4px 0 0;line-height:1.12;font-size:clamp(20px,3.5vw,29px);font-weight:780;letter-spacing:-.7px}
.status{color:#b6cfe6;border:1px solid #445774;padding:5px 12px;border-radius:22px;font-size:12px}
button{appearance:none;font:inherit;letter-spacing:normal;color:#f3f7ff;background:#28354c;cursor:pointer;border-radius:8px;border:1px solid transparent;padding:8px 12px;touch-action:manipulation}
button:hover,button:focus-visible{border-color:#cadff7;outline:none}
button:disabled{opacity:.35;cursor:default}
#close{font-size:22px;line-height:1;background:transparent;min-width:40px}
.note{margin:5px 23px 14px;color:#c3d2e8;font-size:14px;min-height:1.34em}
.content{min-height:0;position:relative;display:flex;flex-direction:column;container-type:inline-size}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 10px;padding:3px 21px 9px;overflow-y:auto;scrollbar-color:#54678a transparent;overscroll-behavior:contain}
.action{display:flex;align-items:center;gap:10px;background:#172338;border:2px solid transparent;text-align:left;min-height:43px;padding:5px 9px;font-weight:560;font-size:14px;line-height:1.15}
.action.chosen{background:#223e47;border:2px solid #86f4cf}
.action:focus-visible{outline:none;border-color:#86f4cf}
.action.unused{color:#91a4c2}
.action b{color:#f3f8ff;border:1px solid #677998;border-radius:7px;background:#0c1424;min-width:42px;min-height:26px;display:inline-flex;align-items:center;justify-content:center;font-size:13px;white-space:nowrap;line-height:1.2;padding:3px 6px}
.action small{display:block;font-size:11px;margin-top:2px;color:#a7bbd5}
.action b[data-key="0"],.action b[data-key="1"],.action b[data-key="2"],.action b[data-key="3"]{min-width:27px;height:27px;border-radius:50%;margin:0 7px;color:#070e19;font-weight:850;font-size:15px;border:0}
.action b[data-key="0"]{background:#8bd755}.action b[data-key="1"]{background:#fa746b}.action b[data-key="2"]{background:#69bbff}.action b[data-key="3"]{background:#fbd858}
footer{padding:12px 21px 15px;justify-content:space-between;border-top:1px solid #2a3a51}
.help{color:#c1d2e7;white-space:pre;font-size:14px;font-weight:600}
.prompt{position:absolute;inset:0;flex-direction:column;justify-content:center;background:#0a1223f7;padding:10px;text-align:center;overflow:auto}
.prompt strong{font-size:20px}
.sub{font-size:14px;color:#adc3dd}
#yes{color:#0b1e23;background:#78e6c4}
@container (max-width:491px){.grid{grid-template-columns:1fr;padding:3px 11px 9px}}
@media(max-width:550px){header,footer{padding:10px 12px;gap:6px}.status{display:none}.note{margin:4px 12px 9px;font-size:12px}.help{font-size:12px}.action{min-height:41px}.prompt strong{font-size:17px}#reset{font-size:12px}}
@media(max-height:535px){header,footer{padding-top:6px;padding-bottom:5px}.note{font-size:12px;margin:0 14px 6px}.eyebrow,.status{display:none}.prompt{gap:5px}.prompt strong{font-size:16px}.sub{font-size:12px}.action{min-height:38px}h2{font-size:18px}}
</style>
<aside class="hint" role="status" hidden><strong>Xbox</strong>Hold <b>Menu</b> or press <b>F2</b> for controls</aside>
<dialog aria-labelledby="pad-title" aria-describedby="pad-note">
<header><div class="title"><div class="eyebrow"><svg width="23" height="16" viewBox="0 0 24 17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M7 2h10q3 0 4 4l1.5 6Q23 17 19 15l-3-3H8l-3 3q-4 2-3.5-3L3 6q1-4 4-4Z"/><path d="M6 7h4M8 5v4M15 8h.2M18 6h.2"/></svg>Xbox controls</div><h2 id="pad-title"></h2></div><span class="status"></span><button id="close" aria-label="Close controls">&times;</button></header>
<p class="note" id="pad-note" role="status"></p>
<section class="content"><div class="grid"></div>
<div class="prompt" hidden><strong role="status"></strong><span class="sub"></span><div class="buttons"><button id="cancel">Cancel</button><button id="yes">Restore</button></div></div></section>
<footer><span class="help"></span><button id="reset">Reset layout</button></footer>
</dialog>`;
    panel = root.querySelector('dialog');
    toast = root.querySelector('.hint');
    panel.addEventListener('cancel', e => {e.preventDefault(); close();});
    for (const name of ['pointerdown','pointerup','click','wheel','touchstart','touchend','mousedown','mouseup'])
      panel.addEventListener(name, e => e.stopPropagation());
    panel.addEventListener('click', e => {
      const el = e.target.closest('button');
      if (!el) return;
      if (el.id === 'close') close();
      else if (el.id === 'reset') reset();
      else if (el.id === 'cancel') back();
      else if (el.id === 'yes') confirmReset();
      else if (el.dataset.row != null) { choice = +el.dataset.row; choose(); }
    });
    document.addEventListener('fullscreenchange', () => {
      const destination = document.fullscreenElement || document.body;
      if (host.parentNode !== destination) {
        if (modal) close();
        destination.appendChild(host);
      }
    });
  }
  function notify() {
    if (!game || messageShown || !document.body || document.querySelector('dialog[open]')) return;
    messageShown = true;
    create();
    toast.hidden = false;
    timer = setTimeout(() => { toast.hidden=true; }, 4400);
  }
  function show(slug=game, pad=null) {
    if (modal || !Object.hasOwn(games,slug) || !document.body) return false;
    create();
    clearTimeout(timer);
    toast.hidden = true;
    last = document.activeElement;
    current = slug;
    modal = games[slug];
    choice = 0; pending = null; armed = false; stickDir = -1; joystick = pad;
    waitRelease();
    if (document.pointerLockElement) document.exitPointerLock?.();
    panel.showModal();
    render();
    return true;
  }
  function close() {
    if (!modal) return;
    waitRelease();
    panel.close();
    modal = null; current = ''; pending = null;
    if (last?.isConnected) last.focus({preventScroll:true});
  }
  const rows = () => 18 + (modal.sticks[1] ? 2 : 0);
  function focus() {
    for (const b of panel.querySelectorAll('[data-row]')) {
      const on = Number(b.dataset.row) === choice;
      b.classList.toggle('chosen',on);
      b.tabIndex = on ? 0 : -1;
      if (on && pending === null) {
        b.focus({preventScroll:true});
        b.scrollIntoView({block:'nearest',inline:'nearest'});
      }
    }
  }
  function render(note='') {
    const cfg = profile(current);
    const q = s => root.querySelector(s);
    q('h2').textContent = modal.title;
    q('.status').textContent = cfg.buttons.some((n,i)=>n!==i) || cfg.swapSticks || cfg.invert ? 'Custom' : 'Default';
    q('.note').textContent = note || modal.note || 'A selects and B goes back. Use the D-pad or left stick to move through menus.';
    const html = [];
    for (let n=0;n<rows();n++) {
      const k = n < 16 ? cfg.buttons[n] : n;
      const base = n < 16 ? labels[n] : n === 16 ? 'Left stick' : 'Right stick';
      const value = n < 16 ? labels[k] : n < 18 ? (cfg.swapSticks ? (n === 16 ? 'Right stick' : 'Left stick') : base) :
        n === 18 ? (cfg.swapSticks ? 'Swapped' : 'Normal') : (cfg.invert ? 'On' : 'Off');
      const action = n < 16 ? modal.actions[n] : n < 18 ? modal.sticks[n-16] : n === 18 ? 'Switch sticks' : 'Invert look Y';
      if (n===17 && !action) continue;
      html.push('<button type="button" data-row="'+n+'" class="action'+(!action?' unused':'')+'">'+
        '<b data-key="'+k+'">'+value+'</b><span>'+(action || 'Unassigned')+
        (n < 16 && n!==k ? '<small>Game prompt '+base+'</small>' : '')+'</span></button>');
    }
    q('.grid').innerHTML = html.join('');
    const reset = pending === 'reset';
    q('.prompt').hidden = pending === null;
    q('.grid').inert = pending !== null;
    q('#reset').disabled = pending !== null;
    q('#yes').hidden = !reset;
    q('.prompt strong').textContent = reset ? 'Restore the Xbox defaults for this game?' :
      pending !== null ? 'Press a button for '+ (modal.actions[pending] || labels[pending]) : '';
    q('.sub').textContent = reset ? 'Other games and your progress will stay the same.' : 'The two controls will swap. Press Menu to cancel.';
    q('.help').textContent = pending === null ? 'A  Change     B  Back     X  Reset' : reset ? 'A  Restore     B  Cancel' : 'Menu  Cancel';
    focus();
    if (pending !== null) q('#cancel').focus({preventScroll:true});
  }
  function save(cfg, msg) {
    profiles.set(current,cfg);
    try { localStorage.setItem(storageKey(current), JSON.stringify(cfg)); }
    catch { msg = 'Changed for this tab. Your browser blocked saving.'; }
    pending = null; armed = false;
    render(msg);
  }
  function choose() {
    const cfg = profile(current);
    if (choice===16 || choice===17 || choice===18) {
      if (modal.sticks[1]) save({...cfg,swapSticks:!cfg.swapSticks}, 'Stick layout saved for this game.');
      else render('Use the left stick for '+modal.sticks[0].toLowerCase()+'.');
      return;
    }
    if (choice===19) { save({...cfg,invert:!cfg.invert}, 'Look direction saved.'); return; }
    if (choice===9) {render('Menu stays available for pause and the controls screen.');return;}
    pending = choice; armed = false; render();
  }
  function bind(code) {
    if (!Number.isInteger(pending) || code<0 || code>15) return;
    if (code===9) {back(); return;}
    const cfg = profile(current);
    const b = cfg.buttons.slice(), other = b.indexOf(code);
    [b[pending], b[other]] = [b[other], b[pending]];
    save({...cfg,buttons:b}, 'Saved on this browser. Game prompts show the original buttons.');
  }
  function reset() {pending='reset'; armed=false; render();}
  function confirmReset() {save(defaults(),'Xbox defaults restored for this game.');}
  function back() {
    if (pending===null) close();
    else { pending=null; armed=false; render(); }
  }
  function nav(dir) {
    const length = rows() === 18 ? 17 : rows();
    const cols = root.querySelector('.grid').clientWidth >= 492 ? 2 : 1;
    const n = dir===12 ? -cols : dir===13 ? cols : dir===14 ? -1 : 1;
    choice = (choice+n+length)%length;
    focus();
  }
  function keyboard(e) {
    if (!modal) {
      if (game && e.type==='keydown' && e.key==='F2' && !e.repeat &&
          !e.ctrlKey && !e.altKey && !e.metaKey && !e.target.closest?.('input,textarea,select,[contenteditable=true]')) {
        e.preventDefault(); e.stopImmediatePropagation(); show();
      }
      return;
    }
    e.stopImmediatePropagation();
    if (e.type!=='keydown' || e.key==='Tab') return;
    const arrows = ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
    if (!arrows.includes(e.key) && e.repeat) return;
    if (e.key==='Escape' || e.key==='F2') { e.preventDefault(); back(); }
    else if (pending === null && arrows.includes(e.key)) { e.preventDefault(); nav(arrows.indexOf(e.key)+12); }
  }
  addEventListener('keydown',keyboard,true);
  addEventListener('keyup',keyboard,true);
  function handle(p,t,edges) {
    if (joystick != null && joystick !== p.index) return;
    if (!armed) {
      if (!any(p,.31)) armed = true;
      return;
    }
    if (Number.isInteger(pending)) {
      const n = edges.findIndex(Boolean);
      if (n>=0) bind(n);
      return;
    }
    if (edges[1] || edges[9]) { back(); return; }
    if (pending === 'reset') { if (edges[0]) confirmReset(); return; }
    if (edges[0]) { choose(); return; }
    if (edges[2]) { reset(); return; }
    const dir = held(p,12)||p.axes[1]<-.58 ? 12 : held(p,13)||p.axes[1]>.58 ? 13 :
      held(p,14)||p.axes[0]<-.58 ? 14 : held(p,15)||p.axes[0]>.58 ? 15 : -1;
    if (dir>=0 && (dir!==stickDir || t>=repeatAt)) {
      repeatAt = t+(dir===stickDir ? 138 : 380);
      nav(dir);
    }
    stickDir = dir;
  }
  function tick(t) {
    requestAnimationFrame(tick);
    if (!visible()) return;
    const pads=getPads();
    if (!xbox(pads[owner])) {menuAt=-1;owner=-1;}
    for (const p of pads) {
      if (!xbox(p)) continue;
      const was = previous.get(p.index) || [];
      const now = labels.map((_,i) => held(p,i));
      previous.set(p.index,now);
      if (modal) {
        if (joystick === null && any(p,.38)) joystick = p.index;
        handle(p,t,now.map((v,i) => v && !was[i]));
        if (!modal) break;
      } else {
        if (parted.has(p.index)) {
          if (!any(p,.22)) parted.delete(p.index);
          continue;
        }
        if (!messageShown && any(p,.48)) notify();
        if (!game) continue;
        if (now[9]) {
          if (owner < 0) {owner=p.index;menuAt=t;}
          if (owner===p.index && t-menuAt>760) {show(game,p.index); break;}
        } else if (owner===p.index) {menuAt=-1;owner=-1;}
      }
    }
  }
  window.TrocaderoPad = Object.freeze({
    version: '1.0', read, show, get open(){return !!modal;},
    enter(slug) { if (Object.hasOwn(games,slug)) try {sessionStorage.setItem('trocadero.pad.enter',slug);} catch {} }
  });
  if (navigator.getGamepads) requestAnimationFrame(tick);
})();
