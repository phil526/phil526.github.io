/* HD-2D finish for the battle scene: tilt-shift depth of field on the painted set,
   radial zoom blur while the camera pushes in, soft bloom on spells, scene light
   tinted by the active spell and a short warm flash on big blows.

   All of it is drawn at a small size and enlarged by the browser, which gives the
   blur for free and keeps the cost low on an Xbox or an iPad. */
const HD2D = (() => {
  'use strict';
  const PLATE_W = 240,
    PLATE_H = 135; // 1/4 of the 960 × 540 composition the paintings use
  const images = new Map();
  let world, dof, dofCtx, zoom, zoomCtx, plate, plateCtx;
  let glow, glowCtx, spell, spellLight, grade, dim, tint, pool, flash;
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
    dof = make('dof', world);
    dof.width = PLATE_W;
    dof.height = PLATE_H;
    dofCtx = dof.getContext('2d');
    zoom = make('zoomblur', world);
    zoom.width = PLATE_W * 2;
    zoom.height = PLATE_H * 2;
    zoomCtx = zoom.getContext('2d');
    plate = document.createElement('canvas');
    plate.width = PLATE_W * 2;
    plate.height = PLATE_H * 2;
    plateCtx = plate.getContext('2d');
  }

  // The painting behind the battle, as set by CSS on #world.
  function painting() {
    const bg = getComputedStyle(world).backgroundImage || '';
    const all = [...bg.matchAll(/url\(["']?([^"')]+)["']?\)/g)];
    const url = all.length ? all[all.length - 1][1] : '';
    if (!url) return null;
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
    const z = parseFloat(getComputedStyle(document.body).getPropertyValue('--land-zoom')) || 1;
    const W = plate.width * z,
      H = plate.height * z;
    plateCtx.drawImage(img, (plate.width - W) / 2, plate.height - H, W, H);
    if (amb && amb.width) plateCtx.drawImage(amb, 0, 0, plate.width, plate.height);
    dofCtx.clearRect(0, 0, PLATE_W, PLATE_H);
    dofCtx.drawImage(plate, 0, 0, PLATE_W, PLATE_H);
    return true;
  }

  // Called once per battle screen. Adds the bloom canvas next to the spell
  // layer and the light grade over the fighters (below the menus).
  function attach(lens, spellplane, lightplane) {
    setup();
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
    grade.innerHTML = '<i class="dim"></i><i class="tint"></i><i class="pool"></i><i class="flash"></i>';
    lens.after(grade);
    [dim, tint, pool, flash] = grade.children;
    world.classList.add('hd2d');
    lastPlate = -1e9;
    idle();
  }

  function idle() {
    if (!grade) return;
    dim.style.opacity = 0;
    tint.style.opacity = 0;
    pool.style.opacity = 0;
    flash.style.opacity = 0;
    if (zoom) zoom.style.opacity = 0;
    if (glowCtx) glowCtx.clearRect(0, 0, glow.width, glow.height);
  }

  function leave() {
    if (world) world.classList.remove('hd2d');
    idle();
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
    const steps = 7;
    for (let i = 0; i < steps; i++) {
      const s = 1 + (0.11 * k * i) / (steps - 1);
      zoomCtx.globalAlpha = 1 / (i + 1);
      zoomCtx.drawImage(plate, f.x - f.x * s, f.y - f.y * s, W * s, H * s);
    }
    // Keep the middle sharp: punch a soft hole round the focus.
    zoomCtx.globalCompositeOperation = 'destination-out';
    zoomCtx.globalAlpha = 1;
    const g = zoomCtx.createRadialGradient(f.x, f.y, 0, f.x, f.y, W * 0.42);
    g.addColorStop(0, '#000');
    g.addColorStop(0.45, '#000');
    g.addColorStop(1, '#0000');
    zoomCtx.fillStyle = g;
    zoomCtx.fillRect(0, 0, W, H);
    zoomCtx.globalCompositeOperation = 'source-over';
    zoom.style.opacity = Math.min(1, k * 1.25).toFixed(3);
  }

  function bloom() {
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
    glowCtx.globalAlpha = 1;
    glowCtx.globalCompositeOperation = 'source-over';
  }

  // One frame while a move plays.
  function play(t, cam, w, h) {
    if (!grade) return;
    refreshPlate(t, false);
    zoomBlur(cam, w, h);
    bloom();
    tint.style.background = cam.color;
    tint.style.opacity = (cam.grade * 0.22).toFixed(3);
    // The field darkens a touch so the spell carries the light (as in the clip).
    dim.style.opacity = (cam.grade * 0.9).toFixed(3);
    // The light sits where the focus lands on screen (stage units).
    const fx = (w / 2 + (cam.focus.x - w / 2) * cam.zoom + cam.tx).toFixed(1) + 'rem',
      fy = (h / 2 + (cam.focus.y - h / 2) * cam.zoom + cam.ty).toFixed(1) + 'rem';
    pool.style.setProperty('--px', fx);
    pool.style.setProperty('--py', fy);
    pool.style.setProperty('--pc', cam.color);
    pool.style.opacity = (cam.grade * 0.28).toFixed(3);
    flash.style.setProperty('--px', fx);
    flash.style.setProperty('--py', fy);
    flash.style.opacity = cam.flash.toFixed(3);
  }

  // Between moves: only the depth of field needs the moving light.
  function tick(t) {
    if (world && world.classList.contains('hd2d')) refreshPlate(t, false);
  }

  return { attach, play, idle, tick, leave };
})();
