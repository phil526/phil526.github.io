# The hangar's own surfaces, from seven pictures made in ChatGPT on 26 Dec 2026 (straight-on, evenly
# lit): concrete floor, wall panels, roof decking, container steel, a crate's side, its lid, blast door steel.
# Two strips of seven square layers come out of them:
#   textures/hangar.webp         what colour the surface is, lighting evened out, edges blended so it tiles
#   textures/hangar-relief.webp  red and green tilt the surface, blue is how polished it is
# Run: python3 tools/make_hangar.py FOLDER   (numpy, scipy, Pillow; FOLDER holds 1_floor.png ... 7_steel.png)
import os, sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
N = 1024
HERE = os.path.dirname(os.path.abspath(__file__))
blur = lambda a, s: gaussian_filter(a, (s, s, 0) if a.ndim == 3 else s, mode='wrap')
# name, evened out over how many pixels (0: leave it), blended edge, depth, average brightness, polish of paint
LAYERS = [('1_floor', 150, 40, 1.6, .40, .55), ('2_wall', 190, 14, 2.6, .44, .30), ('3_roof', 190, 14, 3.2, .25, .45),
          ('4_container', 190, 30, 3.4, .60, .50), ('5_crate_side', 0, 0, 3.4, .58, .55), ('6_crate_lid', 0, 0, 3.4, .58, .55),
          ('7_steel', 190, 14, 3.4, .42, .60)]

def tile(a, w):
    """Fade each edge into the picture's own other side over w pixels."""
    if not w: return a
    for axis in (0, 1):
        a = np.moveaxis(a, axis, 0); t = np.linspace(.5, 1, w)[:, None, None]; head, tail = a[:w].copy(), a[-w:][::-1].copy()
        a[:w] = head * t + tail * (1 - t); a[-w:] = (tail * t + head * (1 - t))[::-1]; a = np.moveaxis(a, 0, axis)
    return a

colour, relief = [], []
for name, even, edge, depth, bright, polish in LAYERS:
    a = np.asarray(Image.open(os.path.join(sys.argv[1], name + '.png')).convert('RGB').resize((N, N), Image.LANCZOS)).astype(np.float32) / 255
    a = tile(a.copy(), edge); grey = a.mean(-1)
    if even: a = a * (grey.mean() / np.maximum(.05, blur(grey, even)))[..., None] ** .8
    grey = a.mean(-1)
    if name == '2_wall': a = grey[..., None] + (a - grey[..., None]) * 1.2      # the lamps in there are warm: keep the old paint green
    a = np.clip(a * bright / a.mean(), 0, 1); grey = a.mean(-1)
    # Dark is deep: broad shapes from the blurred picture, grain from what is left.
    h = blur(grey, 5) * 1.0 + (blur(grey, 1.2) - blur(grey, 5)) * .55; h = (h - blur(h, 60)) * depth * 4
    gx, gy = (np.roll(h, -1, 1) - np.roll(h, 1, 1)), (np.roll(h, -1, 0) - np.roll(h, 1, 0)); z = 1 / np.sqrt(gx * gx + gy * gy + 1)
    # Rust and dirt are dull, scraped edges and paint are not.
    rust = np.clip((a[..., 0] - a[..., 2]) / np.maximum(a[..., 0], .05) * 2.4 - .35, 0, 1)
    shine = np.clip(polish + (grey - blur(grey, 30)) * 1.3 - rust * .45, .02, 1)
    colour.append(a); relief.append(np.stack([.5 - .5 * gx * z, .5 + .5 * gy * z, shine], -1))
out = os.path.join(HERE, '..', 'textures'); q = lambda L: Image.fromarray((np.clip(np.concatenate(L), 0, 1) * 255 + .5).astype(np.uint8))
q(colour).save(os.path.join(out, 'hangar.webp'), quality=80, method=6); q(relief).save(os.path.join(out, 'hangar-relief.webp'), quality=72, method=6)
for f in ('hangar.webp', 'hangar-relief.webp'): print(f, os.path.getsize(os.path.join(out, f)) // 1024, 'KB')
