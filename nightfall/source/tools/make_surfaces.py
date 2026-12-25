# Tiling surface detail for the laboratories, lifts and troops: a strip of six 512 px layers.
# Red and green hold the surface normal, blue how light the paint is there (128 = unchanged).
# Layers: 0 painted panel, 1 terrazzo, 2 brushed steel, 3 raw concrete, 4 ripstop cloth, 5 scratched armour.
# Run: python3 tools/make_surfaces.py   (numpy, scipy, Pillow) -> textures/surface-detail.webp
import os
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, map_coordinates
N = 512
rng = np.random.default_rng(9)
blur = lambda a, s: gaussian_filter(a, s, mode='wrap')
def noise(s, seed=None):
    a = blur(rng.standard_normal((N, N)), s); return (a - a.mean()) / a.std()
def fbm(s, n=4): return sum(noise(max(.6, s / 2 ** k)) * .55 ** k for k in range(n))
def ink(draw, soft=0, scale=3):
    """draw white on black, wrapping over every edge"""
    big = np.zeros((N, N))
    for ox in (-N, 0, N):
        for oy in (-N, 0, N):
            im = Image.new('L', (N, N)); draw(ImageDraw.Draw(im), ox, oy); big = np.maximum(big, np.asarray(im) / 255)
    return blur(big, soft) if soft else big
def scratches(n, lo, hi, angle=None, width=1, seed=1):
    r = np.random.default_rng(seed); L = [(r.uniform(0, N), r.uniform(0, N), r.uniform(lo, hi), (angle if angle is not None else r.uniform(0, 6.3)) + r.normal(0, .12), int(r.uniform(90, 255))) for _ in range(n)]
    def d(g, ox, oy):
        for x, y, l, a, v in L: g.line((x + ox, y + oy, x + ox + np.cos(a) * l, y + oy + np.sin(a) * l), fill=v, width=width)
    return ink(d, .45)
def layer(height, tone, k):
    gx = (np.roll(height, -1, 1) - np.roll(height, 1, 1)) * k; gy = (np.roll(height, -1, 0) - np.roll(height, 1, 0)) * k
    z = 1 / np.sqrt(gx * gx + gy * gy + 1)
    return np.stack([.5 - .5 * gx * z, .5 + .5 * gy * z, np.clip(tone, 0, 1)], -1)
out = []
# 0 painted panel: orange peel, handling scuffs, runs of grime, a few chips down to primer
sc = scratches(60, 20, 120, None, 1, 2); hand = np.clip(fbm(46), 0, None); chips = np.clip(noise(3.2) - 2.7, 0, 1)
streak = np.clip(blur(rng.standard_normal((N, N)), (60, 1.6)), 0, None); streak /= streak.max()
out.append(layer(noise(2.2) * .05 + fbm(16) * .05 - sc * .5 - chips * 1.2, .5 + .018 * noise(1) - .05 * hand - .13 * streak ** 1.5 - .16 * sc - .28 * chips, 1.0))
# 1 terrazzo: chips of stone set in pale binder, ground flat, polished
P = rng.uniform(0, N, (1500, 2)); V = rng.uniform(0, 1, 1500); yy, xx = np.mgrid[0:N, 0:N]
best = np.full((N, N), 1e9); second = best.copy(); who = np.zeros((N, N), int)
for i, (px, py) in enumerate(P):
    dx = np.abs(xx - px); dx = np.minimum(dx, N - dx); dy = np.abs(yy - py); dy = np.minimum(dy, N - dy); d = np.hypot(dx, dy) * (1 + .5 * (V[i] < .5))
    m = d < best; second = np.where(m, best, np.minimum(second, d)); who = np.where(m, i, who); best = np.minimum(best, d)
edge = np.clip((second - best) / 2.2 - .55, 0, 1); shade = V[who]; stone = edge * (shade > .32)
tint = np.where(shade > .86, -.30, np.where(shade > .62, -.12, .10))
out.append(layer(edge * .05 + noise(1) * .015 - scratches(26, 30, 160, None, 1, 5) * .10, .52 + stone * tint + .02 * noise(1) + .02 * fbm(60), .9))
# 2 brushed steel: long grain, cross scratches, dull patches
grain = blur(rng.standard_normal((N, N)), (.5, 34)); grain /= grain.std(); sc = scratches(70, 14, 90, None, 1, 8)
out.append(layer(grain * .13 + fbm(30) * .05 - sc * .5, .5 + .045 * grain + .05 * fbm(40) + .20 * sc, 1.0))
# 3 raw concrete: pores, form lines, hairline cracks, stains
pores = np.clip(noise(1.5) - 2.1, 0, 1) + np.clip(noise(3.6) - 2.6, 0, 1) * 1.6
form = np.zeros((N, N)); form[:, ::128] = 1; form[:, 1::128] = 1; form = blur(form, .8)
def crack(g, ox, oy):
    r = np.random.default_rng(3)
    for _ in range(5):
        x, y, a = r.uniform(0, N), r.uniform(0, N), r.uniform(0, 6.3)
        for _ in range(60): a += r.normal(0, .5); nx, ny = x + np.cos(a) * 6, y + np.sin(a) * 6; g.line((x + ox, y + oy, nx + ox, ny + oy), fill=255); x, y = nx, ny
cr = ink(crack, .5)
out.append(layer(noise(1) * .10 + fbm(12) * .20 - pores * 1.6 - form * .8 - cr * 1.6, .5 + .035 * noise(.8) + .085 * fbm(70) - .18 * pores - .12 * form - .28 * cr, 1.0))
# 4 ripstop cloth: over and under weave, a stronger thread every 32 px, creases, seams of wear
u, v = xx * 2 * np.pi / 8, yy * 2 * np.pi / 8; weave = np.where(((xx // 4) + (yy // 4)) % 2, np.abs(np.sin(u)), np.abs(np.sin(v)))
rip = ((xx % 32) < 2) | ((yy % 32) < 2); crease = -np.abs(fbm(26, 3)) 
out.append(layer(weave * .42 + rip * .5 + crease * 1.1 + noise(1) * .06, .5 + .09 * (weave - .5) + .07 * rip + .07 * crease + .05 * fbm(30), 1.0))
# 5 scratched armour: cast grain, gouges, edge dents, soot
gouge = scratches(38, 10, 70, None, 2, 14); fine = scratches(170, 8, 60, None, 1, 15); dents = blur(np.clip(noise(5) - 2.0, 0, 1), 1.5)
out.append(layer(noise(1.1) * .07 + fbm(18) * .06 - gouge * 1.1 - fine * .35 - dents * 1.8, .5 + .02 * noise(1) + .05 * fbm(50) + .22 * gouge + .13 * fine - .1 * dents, 1.0))
strip = (np.concatenate(out, 0) * 255).round().astype('uint8')
here = os.path.dirname(os.path.abspath(__file__)); Image.fromarray(strip).save(os.path.join(here, '../textures/surface-detail.webp'), quality=88, method=5)
Image.fromarray(np.concatenate([(o * 255).astype('uint8') for o in out], 1)).resize((1536, 256)).save('/tmp/nf/surf.jpg')
