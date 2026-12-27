/* HD-2D finish for the battle scene: tilt-shift depth of field on the painted set,
   radial zoom blur while the camera pushes in, soft bloom on spells, scene light
   tinted by the active spell and a short warm flash on big blows.

   All of it is drawn at a small size and enlarged by the browser, which gives the
   blur for free and keeps the cost low on an Xbox or an iPad. */
const HD2D = (() => {
  'use strict';
  const BASE_GRADE = 'contrast(1.1) saturate(0.84) brightness(1.2)';
  const PLATE_W = 240,
    PLATE_H = 135; // 1/4 of the 960 × 540 composition the paintings use
  const images = new Map();
  let world, dof, dofCtx, soft, softCtx, zoom, zoomCtx, plate, plateCtx;
  let glow, glowCtx, spell, spellLight, grade, dim, tint, shade, pool, flash, white, vig, lensEl;
  let rays, raysCtx, radial, radialCtx, fgEl, fgCtx, fgScratch, comp, compCtx, revEl, reverseOn = false;
  const revImages = new Map(); // base painting url -> Image of its reverse angle
  // How much each reverse painting is enlarged from its bottom edge so its
  // floor line lands where the forward painting's does (fighters keep their feet).
  const REV_ZOOM = { keep: 1.09, garden: 1.04, summit: 1.08, briar: 1, rime: 1.3, eclipse: 1, tide: 1.18, storm: 1.3, sakura: 1.25, abyss: 1.25 };
  const revZoom = (url) => REV_ZOOM[(url.match(/([a-z]+)-rev\.webp/) || [])[1]] || 1;
  let lastPlate = -1e9,
    lastURL = '';

  function make(id, parent) {
    let c = document.getElementById(id);
    if (!c) {
      c = document.createElement('canvas');
      c.id = id;
      c.setAttribute('aria-hidden', 'true');
      parent.append(c);
    }
    return c;
  }
  function setup() {
    if (world) return;
    world = document.getElementById('world');
    // The reverse-angle painting: shown for the impact shot of a big move.
    revEl = document.getElementById('reverseset') || document.createElement('i');
    revEl.id = 'reverseset';
    revEl.setAttribute('aria-hidden', 'true');
    world.append(revEl);
    dof = make('dof', world);
    dof.width = PLATE_W;
    dof.height = PLATE_H;
    dofCtx = dof.getContext('2d');
    // Close-ups: the whole set goes soft behind the fighters (the clip's long lens).
    soft = make('closeblur', world);
    soft.width = PLATE_W / 2;
    soft.height = PLATE_H / 2;
    softCtx = soft.getContext('2d');
    zoom = make('zoomblur', world);
    zoom.width = PLATE_W * 3;
    zoom.height = PLATE_H * 3;
    zoomCtx = zoom.getContext('2d');
    plate = document.createElement('canvas');
    plate.width = PLATE_W * 3;
    plate.height = PLATE_H * 3;
    plateCtx = plate.getContext('2d');
  }

  // The painting behind the battle, as set by CSS on #world.
  function painting() {
    const bg = getComputedStyle(world).backgroundImage || '';
    const all = [...bg.matchAll(/url\(["']?([^"')]+)["']?\)/g)];
    const base = all.length ? all[all.length - 1][1] : '';
    if (!base) return null;
    const rev = reverseFor(base);
    const url = reverseOn && rev ? rev.src : base;
    let img = images.get(url);
    if (!img) {
      img = new Image();
      img.src = url;
      images.set(url, img);
    }
    return img.complete && img.naturalWidth ? img : null;
  }

  // Redraw the small copy of the set (painting plus animated light) used by
  // the depth of field and the zoom blur.
  function refreshPlate(t, force) {
    if (!force && t - lastPlate < 90) return !!lastURL;
    const img = painting();
    if (!img) return false;
    lastPlate = t;
    lastURL = img.src;
    const amb = document.getElementById('ambience');
    plateCtx.globalAlpha = 1;
    // Match ground.css: the painting is enlarged from its bottom edge.
    const z = reverseOn
      ? revZoom(img.src)
      : parseFloat(getComputedStyle(document.body).getPropertyValue('--land-zoom')) || 1;
    const W = plate.width * z,
      H = plate.height * z;
    plateCtx.drawImage(img, (plate.width - W) / 2, plate.height - H, W, H);
    if (amb && amb.width) plateCtx.drawImage(amb, 0, 0, plate.width, plate.height);
    dofCtx.clearRect(0, 0, PLATE_W, PLATE_H);
    dofCtx.drawImage(plate, 0, 0, PLATE_W, PLATE_H);
    softCtx.drawImage(plate, 0, 0, soft.width, soft.height);
    return true;
  }

  // Each painting may have a '-rev' twin painted from the reverse angle.
  function reverseFor(base) {
    let img = revImages.get(base);
    if (!img) {
      img = new Image();
      img.src = base.replace(/\.webp(\?.*)?$/, '-rev.webp$1');
      revImages.set(base, img);
    }
    return img.complete && img.naturalWidth ? img : null;
  }
  function baseURL() {
    const bg = getComputedStyle(world).backgroundImage || '';
    const all = [...bg.matchAll(/url\(["']?([^"')]+)["']?\)/g)];
    return all.length ? all[all.length - 1][1] : '';
  }
  function setReverse(on) {
    const base = on ? baseURL() : '';
    const rev = base && reverseFor(base);
    on = !!rev;
    if (on === reverseOn) return;
    reverseOn = on;
    if (on) {
      revEl.style.backgroundImage = 'url("' + rev.src + '")';
      revEl.style.transform = 'scale(' + revZoom(rev.src) + ')';
    }
    revEl.style.opacity = on ? 1 : 0;
    lastPlate = -1e9;
  }

  // Speed lines and god rays bursting from the caster while it gathers power
  // (the clip, 2.9-3.5 s). Screen space, over the fighters, under the menus.
  // A pale, strongly saturated version of the spell's hue, for the multiply wash.
  const shades = new Map();
  function pale(c) {
    if (shades.has(c)) return shades.get(c);
    const m = /^#([0-9a-f]{6})/i.exec(c || '');
    let out = 'hsl(40 60% 80%)';
    if (m) {
      const n = parseInt(m[1], 16),
        r = (n >> 16) / 255,
        g = ((n >> 8) & 255) / 255,
        b = (n & 255) / 255;
      const mx = Math.max(r, g, b),
        mn = Math.min(r, g, b),
        d = mx - mn;
      let h = 0;
      if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      out = 'hsl(' + Math.round((h * 60 + 360) % 360) + ' 95% 72%)';
    }
    shades.set(c, out);
    return out;
  }
  // '#rrggbb' (or anything else) to an rgba() string at alpha a.
  function hexA(c, a) {
    const m = /^#([0-9a-f]{6})/i.exec(c || '');
    if (!m) return 'rgba(255,240,210,' + a.toFixed(3) + ')';
    const n = parseInt(m[1], 16);
    return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a.toFixed(3) + ')';
  }
  function drawRays(cam, t) {
    const k = cam.rays || 0;
    const W = rays.width,
      H = rays.height;
    raysCtx.clearRect(0, 0, W, H);
    rays.style.opacity = k > 0.01 ? 1 : 0;
    if (k <= 0.01) return;
    const box = grade.getBoundingClientRect();
    const cx = ((cam.screen.x - box.left) / box.width) * W,
      cy = ((cam.screen.y - box.top) / box.height) * H;
    const R = Math.hypot(W, H);
    raysCtx.globalCompositeOperation = 'lighter';
    // Thin white speed lines, flickering outward.
    for (let i = 0; i < 36; i++) {
      const seed = Math.sin(i * 91.7) * 43758.5;
      const r = seed - Math.floor(seed);
      const a = i * 2.39996 + t * 0.0004;
      const inner = R * (0.12 + 0.1 * r) + ((t * 0.9 + r * 400) % 160) * (W / 960);
      const len = R * (0.18 + 0.25 * r);
      const wdt = 0.012 + 0.014 * r;
      const g = raysCtx.createLinearGradient(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner, cx + Math.cos(a) * (inner + len), cy + Math.sin(a) * (inner + len));
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(0.3, i % 3 === 0 ? 'rgba(255,252,240,' + (0.6 * k).toFixed(3) + ')' : hexA(cam.color, 0.7 * k));
      g.addColorStop(1, 'rgba(255,255,255,0)');
      raysCtx.fillStyle = g;
      raysCtx.beginPath();
      raysCtx.moveTo(cx + Math.cos(a - wdt) * inner, cy + Math.sin(a - wdt) * inner);
      raysCtx.lineTo(cx + Math.cos(a) * (inner + len), cy + Math.sin(a) * (inner + len));
      raysCtx.lineTo(cx + Math.cos(a + wdt) * inner, cy + Math.sin(a + wdt) * inner);
      raysCtx.fill();
    }
    // A few broad, soft god rays slanting down from above the caster.
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i - 2) * 0.32 + Math.sin(t * 0.0012 + i) * 0.05;
      const g = raysCtx.createLinearGradient(cx, cy, cx + Math.cos(a) * R * 0.7, cy + Math.sin(a) * R * 0.7);
      g.addColorStop(0, 'rgba(255,240,200,' + (0.32 * k).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(255,220,160,0)');
      raysCtx.fillStyle = g;
      raysCtx.beginPath();
      raysCtx.moveTo(cx, cy);
      raysCtx.lineTo(cx + Math.cos(a - 0.09) * R, cy + Math.sin(a - 0.09) * R);
      raysCtx.lineTo(cx + Math.cos(a + 0.09) * R, cy + Math.sin(a + 0.09) * R);
      raysCtx.fill();
    }
    raysCtx.globalCompositeOperation = 'source-over';
  }

  // Called once per battle screen. Adds the bloom canvas next to the spell
  // layer and the light grade over the fighters (below the menus).
  function attach(lens, spellplane, lightplane) {
    setup();
    lensEl = lens;
    spell = spellplane;
    spellLight = lightplane || null;
    glow = document.createElement('canvas');
    glow.className = 'spellglow';
    glow.width = Math.max(1, Math.round(spellplane.width / 8));
    glow.height = Math.max(1, Math.round(spellplane.height / 8));
    glowCtx = glow.getContext('2d');
    spellplane.after(glow);
    grade = document.createElement('div');
    grade.className = 'grade';
    grade.innerHTML =
      '<i class="dim"></i><i class="tint"></i><i class="pool"></i><i class="flash"></i><i class="white"></i><i class="vig"></i><canvas class="rays"></canvas>';
    lens.after(grade);
    [dim, tint, pool, flash, white, vig, rays] = grade.children;
    // Split tone: shadows lifted toward the spell's complementary colour.
    shade = document.createElement('i');
    shade.className = 'shade';
    tint.after(shade);
    // Whole-frame radial blur: a small copy of the set, the fighters and the
    // spell, stacked outward from the focus while the camera rushes.
    radial = document.createElement('canvas');
    radial.className = 'radial';
    radial.width = 480;
    radial.height = 300;
    radialCtx = radial.getContext('2d');
    grade.prepend(radial);
    fgEl = document.createElement('canvas');
    fgEl.className = 'foreground';
    fgEl.width = 480;
    fgEl.height = 300;
    fgCtx = fgEl.getContext('2d');
    const scratch = document.createElement('canvas');
    scratch.width = fgEl.width;
    scratch.height = fgEl.height;
    fgScratch = scratch.getContext('2d');
    radial.after(fgEl);
    comp = document.createElement('canvas');
    comp.width = radial.width;
    comp.height = radial.height;
    compCtx = comp.getContext('2d');
    rays.width = 640;
    rays.height = 375;
    raysCtx = rays.getContext('2d');

    world.classList.add('hd2d');
    lastPlate = -1e9;
    idle();
  }

  function idle() {
    if (!grade) return;
    dim.style.opacity = 0;
    tint.style.opacity = 0;
    if (shade) shade.style.opacity = 0;
    pool.style.opacity = 0;
    flash.style.opacity = 0;
    white.style.opacity = 0;
    rays.style.opacity = 0;
    if (radial) radial.style.opacity = 0;
    if (fgEl) fgEl.style.opacity = 0;
    setReverse(false);
    if (zoom) zoom.style.opacity = 0;
    if (soft) soft.style.opacity = 0;
    if (lensEl) for (const el of lensEl.querySelectorAll('.bodyart')) (el.style.filter = ''), (el.streak = null);
    if (world) world.style.filter = BASE_GRADE;
    if (vig) vig.style.opacity = 0;
    if (glowCtx) glowCtx.clearRect(0, 0, glow.width, glow.height);
  }

  function leave() {
    if (world) world.classList.remove('hd2d');
    idle();
    if (world) world.style.filter = '';
  }

  // Map a stage point (rem) to the 960 × 540 composition.
  function toPlate(p, w, h) {
    return { x: (p.x / w) * plate.width, y: (p.y / h) * plate.height };
  }

  function zoomBlur(cam, w, h) {
    const k = cam.blur;
    if (k < 0.02 || !lastURL) {
      zoom.style.opacity = 0;
      return;
    }
    const f = toPlate(cam.focus, w, h);
    const W = zoom.width,
      H = zoom.height;
    zoomCtx.globalCompositeOperation = 'source-over';
    zoomCtx.globalAlpha = 1;
    zoomCtx.clearRect(0, 0, W, H);
    // Stack copies scaled out from the focus. Later copies are fainter.
    const steps = 22;
    for (let i = 0; i < steps; i++) {
      const s = 1 + (0.75 * k * (i + 0.5 * ((i * 7) % 3) / 3)) / (steps - 1);
      zoomCtx.globalAlpha = 1 / (i + 1);
      zoomCtx.drawImage(plate, f.x - f.x * s, f.y - f.y * s, W * s, H * s);
    }
    // Keep the middle sharp: punch a soft hole round the focus.
    zoomCtx.globalCompositeOperation = 'destination-out';
    zoomCtx.globalAlpha = 1;
    const g = zoomCtx.createRadialGradient(f.x, f.y, 0, f.x, f.y, W * 0.3);
    g.addColorStop(0, '#000');
    g.addColorStop(0.14, '#000');
    g.addColorStop(1, '#0000');
    zoomCtx.fillStyle = g;
    zoomCtx.fillRect(0, 0, W, H);
    zoomCtx.globalCompositeOperation = 'source-over';
    zoom.style.opacity = Math.min(1, k * 1.25).toFixed(3);
  }

  // Draw an element's on-screen box into the composite (mirrored if the lens is).
  function blit(el, box, sx, sy, flip, mode) {
    if (!el || !el.width) return;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.right < box.left || r.left > box.right) return;
    const x = (r.left - box.left) * sx,
      y = (r.top - box.top) * sy,
      w = r.width * sx,
      h = r.height * sy;
    compCtx.globalCompositeOperation = mode || 'source-over';
    if (flip) {
      compCtx.save();
      compCtx.translate(x + w, y);
      compCtx.scale(-1, 1);
      compCtx.drawImage(el, 0, 0, w, h);
      compCtx.restore();
    } else compCtx.drawImage(el, x, y, w, h);
  }
  // The acting hero, huge, dark and out of focus at the left of the reverse shot.
  function foreground(cam) {
    const k = cam.fg || 0;
    // Landscape only: on a portrait screen the field is the top half and the
    // figure would land in the menu area.
    const wide = grade.clientWidth > grade.clientHeight;
    const art = k > 0.01 && wide && lensEl && lensEl.querySelector('.actinghero .bodyart');
    if (!art) {
      fgEl.style.opacity = 0;
      return;
    }
    const W = fgEl.width,
      H = fgEl.height;
    fgCtx.clearRect(0, 0, W, H);
    const h = H * 1.35,
      w = (h * art.width) / art.height,
      x = W * 0.06 - w / 2 - (1 - k) * W * 0.08,
      y = H * 1.22 - h;
    // Heroes face left; on the reverse side they face the target, to the right.
    // A near-black figure with a thin warm rim where the spell light catches it.
    const put = (ctx, dx, dy, colour, keep) => {
      ctx.save();
      ctx.translate(x + w + dx, y + dy);
      ctx.scale(-1, 1);
      ctx.drawImage(art, 0, 0, w, h);
      ctx.restore();
      // keep: darken but leave a trace of the costume showing through.
      ctx.globalCompositeOperation = keep ? 'source-atop' : 'source-in';
      ctx.fillStyle = colour;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
    };
    put(fgCtx, 1.5, -1.5, '#ffc27a');
    put(fgScratch, 0, 0, 'rgba(22,10,20,0.8)', true);
    fgCtx.drawImage(fgScratch.canvas, 0, 0);
    fgScratch.clearRect(0, 0, W, H);
    fgEl.style.opacity = k.toFixed(3);
  }
  function radialBlur(cam) {
    const k = cam.blur || 0;
    if (k < 0.08 || !lastURL) {
      radial.style.opacity = 0;
      return;
    }
    const box = radial.getBoundingClientRect();
    const W = radial.width,
      H = radial.height,
      sx = W / box.width,
      sy = H / box.height;
    compCtx.globalCompositeOperation = 'source-over';
    compCtx.fillStyle = '#000';
    compCtx.fillRect(0, 0, W, H);
    // The set: the depth-of-field canvas rides the world's transform.
    blit(dof, box, sx, sy, false);
    if (lensEl) {
      const flip = !!cam.mirror;
      for (const art of lensEl.querySelectorAll('.bodyart')) blit(art, box, sx, sy, flip);
      blit(spell, box, sx, sy, flip);
      blit(spellLight, box, sx, sy, flip, 'lighter');
    }
    compCtx.globalCompositeOperation = 'source-over';
    const fx = (cam.screen.x - box.left) * sx,
      fy = (cam.screen.y - box.top) * sy;
    radialCtx.globalCompositeOperation = 'source-over';
    radialCtx.globalAlpha = 1;
    radialCtx.drawImage(comp, 0, 0);
    const steps = 9;
    for (let i = 1; i <= steps; i++) {
      const sc = 1 + 0.16 * k * (i / steps);
      radialCtx.globalAlpha = 1 / (i + 1);
      radialCtx.drawImage(comp, fx - fx * sc, fy - fy * sc, W * sc, H * sc);
    }
    // Sharp in the middle, like the clip: punch a soft hole round the focus.
    radialCtx.globalCompositeOperation = 'destination-out';
    radialCtx.globalAlpha = 1;
    const g = radialCtx.createRadialGradient(fx, fy, 0, fx, fy, H * 0.55);
    g.addColorStop(0, '#000');
    g.addColorStop(0.25, '#000');
    g.addColorStop(1, '#0000');
    radialCtx.fillStyle = g;
    radialCtx.fillRect(0, 0, W, H);
    radialCtx.globalCompositeOperation = 'source-over';
    radial.style.opacity = Math.min(0.95, k * 1.15).toFixed(3);
  }

  // Fighters away from the focus blur with the camera move too (the clip smears
  // the whole frame but keeps the subject sharp).
  function smear(cam) {
    if (!lensEl) return;
    const k = cam.blur,
      H = innerHeight;
    for (const el of lensEl.querySelectorAll('.fighter')) {
      const art = el.querySelector('.bodyart');
      if (!art) continue;
      let px = 0,
        streak = null;
      if (k > 0.02) {
        const r = el.getBoundingClientRect();
        const dx = r.left + r.width / 2 - cam.screen.x,
          dy = r.top + r.height / 2 - cam.screen.y;
        const fall = Math.min(1, Math.max(0, (Math.hypot(dx, dy) - 0.1 * H) / (0.3 * H)));
        px = k * fall * 1.5;
        // Radial streak: the sprite is echoed outward along the line from the
        // focus, about 8% of the distance at full strength (sprites.js draws it).
        if (art.width && r.width) {
          const len = k * fall * 0.08 * (art.width / r.width);
          streak = { x: dx * len * (cam.mirror ? -1 : 1), y: dy * len };
        }
      }
      art.streak = streak;
      // On the sprite, never the fighter box (that also caught the damage number).
      art.style.filter = px > 0.15 ? 'blur(' + px.toFixed(2) + 'px)' : '';
    }
  }
  function bloom(cam, w, h) {
    if (!spell || !glowCtx) return;
    glowCtx.clearRect(0, 0, glow.width, glow.height);
    glowCtx.globalCompositeOperation = 'source-over';
    glowCtx.drawImage(spell, 0, 0, glow.width, glow.height);
    if (spellLight) {
      glowCtx.globalCompositeOperation = 'lighter';
      glowCtx.drawImage(spellLight, 0, 0, glow.width, glow.height);
      glowCtx.globalCompositeOperation = 'source-over';
    }
    glowCtx.globalCompositeOperation = 'lighter';
    glowCtx.globalAlpha = 0.85;
    glowCtx.drawImage(glow, 0, 0);
    glowCtx.drawImage(glow, -glow.width * 0.04, -glow.height * 0.04, glow.width * 1.08, glow.height * 1.08);
    // During the push the spell light streaks out from the focus too, so the
    // radial blur reads on the brightest thing in frame, not only the set.
    const k = (cam && cam.blur) || 0;
    if (k > 0.05) {
      // The glow canvas sits inside the lens, which is mirrored on the reverse angle.
      const ox = +spell.dataset.ox || 0;
      const fx = (((cam.mirror ? 2 * cam.axis - cam.focus.x : cam.focus.x) + ox) / (w + 2 * ox)) * glow.width,
        fy = (cam.focus.y / h) * glow.height;
      for (let i = 1; i <= 6; i++) {
        const sc = 1 + 0.09 * k * i;
        glowCtx.globalAlpha = (0.55 * k) / i;
        glowCtx.drawImage(glow, fx - fx * sc, fy - fy * sc, glow.width * sc, glow.height * sc);
      }
    }
    glowCtx.globalAlpha = 1;
    glowCtx.globalCompositeOperation = 'source-over';
  }

  // One frame while a move plays.
  function play(t, cam, w, h) {
    if (!grade) return;
    setReverse(!!cam.angle);
    refreshPlate(t, false);
    zoomBlur(cam, w, h);
    // Lighter on the reverse angle so its painting still reads.
    soft.style.opacity = Math.min(reverseOn ? 0.4 : 0.7, Math.max(0, (cam.zoom - 1.25) / 0.6)).toFixed(3);
    bloom(cam, w, h);
    tint.style.background = cam.color;
    // Element grade: the whole scene is repainted in the spell's colour (overlay
    // keeps the blacks down, unlike soft-light).
    tint.style.opacity = (cam.grade * 0.24).toFixed(3);
    // Multiply by a pale wash of the spell colour: mids and highlights take the
    // hue, other colours sink, and black stays black (no lifted floor).
    shade.style.background = pale(cam.color);
    shade.style.opacity = (cam.grade * 0.55).toFixed(3);
    // Crushed blacks and punch on the painted set only (fighters stay true).
    // A gentle S-curve all the time (the paintings are a little flat), more on a skill.
    world.style.filter =
      'brightness(' + (1.2 - 0.3 * cam.grade).toFixed(3) + ') contrast(' + (1.1 + 0.6 * cam.grade).toFixed(3) + ') saturate(' + (0.84 + 0.4 * cam.grade).toFixed(3) + ')';
    vig.style.opacity = Math.min(1, cam.grade * 1.25).toFixed(3);
    // The field darkens a touch so the spell carries the light (as in the clip).
    dim.style.opacity = (cam.grade * 0.3).toFixed(3);
    // The light sits where the focus lands on screen (stage units).
    const fx = (w / 2 + (cam.focus.x - w / 2) * cam.zoom + cam.tx).toFixed(1) + 'rem',
      fy = (h / 2 + (cam.focus.y - h / 2) * cam.zoom + cam.ty).toFixed(1) + 'rem';
    pool.style.setProperty('--px', fx);
    pool.style.setProperty('--py', fy);
    pool.style.setProperty('--pc', cam.color);
    pool.style.opacity = 0; // a screen-blended pool lifts the blacks
    flash.style.setProperty('--px', fx);
    flash.style.setProperty('--py', fy);
    flash.style.opacity = cam.flash.toFixed(3);
    white.style.setProperty('--px', fx);
    white.style.setProperty('--py', fy);
    white.style.opacity = (cam.white || 0).toFixed(3);
    white.style.setProperty('--wr', (160 + 360 * (cam.whiteGrow || 0)).toFixed(0) + 'rem');
    const box = grade.getBoundingClientRect(),
      scale = box.width / w;
    cam.screen = {
      x: box.left + (w / 2 + (cam.focus.x - w / 2) * cam.zoom + cam.tx) * scale,
      y: box.top + (h / 2 + (cam.focus.y - h / 2) * cam.zoom + cam.ty) * scale,
    };
    smear(cam);
    radialBlur(cam);
    foreground(cam);
    drawRays(cam, t);
  }

  // Between moves: only the depth of field needs the moving light.
  function tick(t) {
    if (world && world.classList.contains('hd2d')) refreshPlate(t, false);
  }

  return { attach, play, idle, tick, leave };
})();
