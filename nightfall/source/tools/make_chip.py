"""Paints the K-09 microchip: silicon, traces, gold and etched lettering for the model in make_vault.py.
    python3 make_chip.py      writes ../models/chip_{base,orm,normal,glow}.webp (top half the face, bottom half the back)"""
import os, math, random
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__)); S = 2048; U = S / .32; R = random.Random(2099); F = lambda s: ImageFont.truetype(next(p for p in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf') if os.path.exists(p)), s)
P = lambda x, y: ((x + .16) * U, (.16 - y) * U)
class Side:
    """colour, roughness, metal, height and light of one side"""
    def __init__(self, base, rough, metal): new = lambda c, m='L': Image.new(m, (S, S), c); self.c, self.r, self.m, self.h, self.g = new(base, 'RGB'), new(rough), new(metal), new(90), new((0, 0, 0), 'RGB'); self.d = {k: ImageDraw.Draw(getattr(self, k)) for k in 'crmhg'}
    def _all(self, f, c=None, r=None, m=None, h=None, g=None):
        for k, v in zip('crmhg', (c, r, m, h, g)):
            if v is not None: f(self.d[k], v)
    def rect(self, x0, y0, x1, y1, **o): a, b = P(min(x0, x1), max(y0, y1)), P(max(x0, x1), min(y0, y1)); self._all(lambda d, v: d.rectangle((*a, *b), fill=v), **o)
    def line(self, pts, w, **o): q = [P(*p) for p in pts]; self._all(lambda d, v: d.line(q, fill=v, width=max(1, round(w * U)), joint='curve'), **o)
    def dot(self, x, y, rad, **o): a, b = P(x, y); k = rad * U; self._all(lambda d, v: d.ellipse((a - k, b - k, a + k, b + k), fill=v), **o)
    def text(self, x, y, s, size, anchor='mm', turn=0, **o):
        f = F(size); w = int(f.getlength(s)) + 8; t = Image.new('L', (w, size * 2), 0); ImageDraw.Draw(t).text((w / 2, size), s, 255, f, 'mm'); t = t.rotate(turn, expand=True); a, b = P(x, y); at = (int(a - (t.width / 2 if anchor == 'mm' else 0)), int(b - t.height / 2))
        for k, v in o.items(): getattr(self, k).paste(v, at, t)
GOLD, COPPER = (232, 176, 84), (150, 88, 40)

def face():
    s = Side((9, 24, 27), 120, 40)
    # The board: buried copper, fans of traces from the package to the edge contacts, vias
    for i in range(140): x, y = R.uniform(-.15, .15), R.uniform(-.15, .15); s.rect(x, y, x + R.uniform(.004, .03), y + R.uniform(.004, .02), c=(11 + R.randrange(8), 30 + R.randrange(10), 33 + R.randrange(8)))
    for side in range(4):
        rot = lambda x, y: ((x, y), (y, -x), (-x, -y), (-y, x))[side]
        for i in range(46):
            u = (i - 22.5) / 22.5; a, b = u * .070, u * .118; k = .080 + .030 * (1 - abs(u)); lit = i % 6 == 0; pts = [rot(a, .074), rot(a, k), rot(b, k + abs(b - a)), rot(b, .1395)]
            s.line(pts, .0011, c=(168, 112, 52) if not lit else (190, 140, 70), r=70, m=235, h=112, g=(70, 225, 255) if lit else None); s.dot(*rot(b, .1395), .0016, c=GOLD, r=50, m=250, h=120)
            s.rect(*rot(b - .0018, .1415), *rot(b + .0018, .1492), c=GOLD, r=46, m=255, h=135)
    for i in range(420):
        x, y = R.uniform(-.147, .147), R.uniform(-.147, .147)
        if max(abs(x), abs(y)) > .078: s.dot(x, y, .0013, c=(176, 122, 58), r=70, m=230, h=118); s.dot(x, y, .0006, c=(6, 8, 9), r=160, m=0, h=40)
    # Lid round the die: brushed nickel, laser-etched
    s.rect(-.0755, -.0755, .0755, .0755, c=(150, 154, 160), r=78, m=255, h=140); a = np.asarray(s.c).astype('i2').copy(); x0, y0 = map(int, P(-.0755, .0755)); x1, y1 = map(int, P(.0755, -.0755)); n = np.random.default_rng(4).normal(0, 9, (y1 - y0, 1, 1)); a[y0:y1, x0:x1] = np.clip(a[y0:y1, x0:x1] + n, 0, 255); s.c.paste(Image.fromarray(a.astype('u1')))
    ink = dict(c=(38, 41, 46), r=150, h=118); s.text(-.0605, 0, 'SANEI  LABS', 46, turn=90, **ink); s.text(.0605, 0, 'K-09  /  2099', 46, turn=-90, **ink); s.text(0, .0605, '三栄 K-09 BIO-SYNAPTIC CORE'.split(' ', 1)[1], 44, **ink); s.text(0, -.0605, 'LOT 00  ·  1 OF 1  ·  HOST LOCKED', 40, **ink)
    for b in (-1, 1): s.line([(b * .070, .070), (b * .070, .060)], .0008, **ink); s.line([(b * .070, .070), (b * .060, .070)], .0008, **ink); s.line([(b * .070, -.070), (b * .070, -.060)], .0008, **ink); s.line([(b * .070, -.070), (b * .060, -.070)], .0008, **ink)
    # The die: blocks of logic and memory in thin-film colours
    D = .0465; s.rect(-D, -D, D, D, c=(22, 26, 40), r=40, m=190, h=150); film = [(58, 40, 96), (30, 66, 104), (24, 92, 96), (92, 44, 88), (44, 52, 118), (106, 74, 44), (28, 78, 72)]
    def split(x0, y0, x1, y1, n):
        w, h = x1 - x0, y1 - y0
        if n == 0 or min(w, h) < .006:
            g = .0005; c = R.choice(film); kind = R.randrange(4); s.rect(x0 + g, y0 + g, x1 - g, y1 - g, c=c, r=36 + R.randrange(30), m=200, h=150 + R.randrange(8)); t = R.choice((.0008, .0011, .0016)); k = 1.35 if kind % 2 else .7; q = tuple(min(255, int(v * k + 10)) for v in c)
            if kind < 2:
                y = y0 + g + t
                while y < y1 - g - t: s.line([(x0 + g * 2, y), (x1 - g * 2, y)], t * .45, c=q, h=158); y += t
            elif kind == 2:
                x = x0 + g + t
                while x < x1 - g - t: s.line([(x, y0 + g * 2), (x, y1 - g * 2)], t * .45, c=q, h=158); x += t
            else:
                x = x0 + g * 2
                while x < x1 - g * 2 - t:
                    y = y0 + g * 2
                    while y < y1 - g * 2 - t: s.rect(x, y, x + t * .7, y + t * .7, c=q if R.random() > .2 else tuple(v // 2 for v in c), h=156); y += t
                    x += t
            if R.random() < .25: s.line([(x0 + g, y0 + g), (x1 - g, y0 + g)], .0005, g=(40, 180, 220))
            return
        f = R.uniform(.34, .66)
        if w > h: split(x0, y0, x0 + w * f, y1, n - 1); split(x0 + w * f, y0, x1, y1, n - 1)
        else: split(x0, y0, x1, y0 + h * f, n - 1); split(x0, y0 + h * f, x1, y1, n - 1)
    split(-D + .003, -D + .003, D - .003, D - .003, 6)
    for i in range(44):
        u = -D + .0022 + i * (2 * D - .0044) / 43
        for a, b in ((u, D - .0012), (u, -D + .0012), (D - .0012, u), (-D + .0012, u)): s.rect(a - .0006, b - .0006, a + .0006, b + .0006, c=GOLD, r=50, m=255, h=165)
    # At its middle, a helix of living tissue under glass, and the light that runs out of it
    s.rect(-.0135, -.0135, .0135, .0135, c=(6, 10, 14), r=20, m=60, h=130); s.line([(-.0135, -.0135), (.0135, -.0135), (.0135, .0135), (-.0135, .0135), (-.0135, -.0135)], .0009, c=GOLD, r=40, m=255, h=170, g=(90, 60, 20))
    for i in range(60):
        v = i / 59; y = -.0118 + .0236 * v; a = v * 4 * math.pi; x = .0072 * math.sin(a)
        if i % 3 == 0: s.line([(-x, y), (x, y)], .0005, c=(60, 150, 160), g=(30, 150, 175))
        for q in (-1, 1): s.dot(q * x, y, .0011, c=(170, 240, 245), g=(150, 250, 255))
    for i in range(10):
        a = R.choice((0, 1, 2, 3)); u = R.uniform(-.011, .011); v = R.uniform(-.040, .040); k = R.uniform(.020, .030); pts = [(u, .0135), (u, k), (v, k + min(.012, abs(v - u) * .3)), (v, D)]; rot = lambda x, y: ((x, y), (y, -x), (-x, -y), (-y, x))[a]; s.line([rot(*p) for p in pts], .0005, c=(120, 230, 240), h=162, g=(60, 220, 255))
    # Memory stacks and small parts seen from above
    for q in (-1, 1):
        for i in range(4):
            for x, y, w, h in ((q * .098, -.0645 + i * .043, .015, .018), (-.0645 + i * .043, q * .098, .018, .015)):
                s.rect(x - w, y - h, x + w, y + h, c=(26, 27, 30), r=125, m=20, h=150); s.rect(x - w + .0012, y - h + .0012, x + w - .0012, y + h - .0012, c=(33, 34, 38), r=110, m=20, h=156); s.dot(x - w + .0036, y + h - .0036, .0011, c=(92, 94, 98), h=130); s.text(x, y + .003, 'SNI', 34, c=(120, 124, 128), r=90); s.text(x, y - .004, 'HX%02d' % R.randrange(100), 24, c=(98, 102, 106), r=90)
        for r in (-1, 1): s.rect(q * .1335 - .012, r * .1335 - .012, q * .1335 + .012, r * .1335 + .012, c=(168, 172, 178), r=74, m=255, h=150); s.dot(q * .1335, r * .1335, .0066, c=GOLD, r=60, m=255, h=170); s.line([(q * .1335 - .0045, r * .1335 - .0045), (q * .1335 + .0045, r * .1335 + .0045)], .0014, c=(60, 40, 18), h=100); s.rect(q * .098 - .009, r * .098 - .006, q * .098 + .009, r * .098 + .006, c=(196, 150, 84), r=80, m=230, h=150)
    s.text(-.118, .1545 - .0095, '', 20); return s
def back():
    s = Side((8, 20, 23), 130, 30)
    for i in range(34):
        for j in range(34):
            x, y = -.1398 + i * .00847, -.1398 + j * .00847
            if max(abs(x), abs(y)) < .046 and max(abs(x), abs(y)) > .030: continue
            s.dot(x, y, .0032, c=(120, 80, 36), r=90, m=200, h=100); s.dot(x, y, .0027, c=GOLD, r=54, m=255, h=140)
    s.rect(-.044, -.044, .044, .044, c=(14, 32, 36), h=96)
    for i in range(8):
        for j in range(3): x, y = -.036 + i * .0103, -.022 + j * .022; s.rect(x - .0034, y - .005, x + .0034, y + .005, c=(142, 104, 66), r=120, m=20, h=170); s.rect(x - .0034, y + .003, x + .0034, y + .005, c=(196, 198, 202), r=60, m=255, h=172); s.rect(x - .0034, y - .005, x + .0034, y - .003, c=(196, 198, 202), r=60, m=255, h=172)
    s.text(0, -.0385, 'SANEI K-09', 40, c=(150, 170, 172), r=140); return s

sides = [face(), back()]; out = os.path.join(HERE, '..', 'models')
stack = lambda k, m: Image.merge(m, Image.new(m, (S, 2 * S)).split()) if 0 else (lambda im: (im.paste(getattr(sides[0], k), (0, 0)), im.paste(getattr(sides[1], k), (0, S)), im)[-1])(Image.new(m, (S, 2 * S)))
base, rough, metal, height, light = stack('c', 'RGB'), stack('r', 'L'), stack('m', 'L'), stack('h', 'L'), stack('g', 'RGB')
h = np.asarray(height.filter(ImageFilter.GaussianBlur(1.2))).astype('f4') / 255; dx, dy = np.gradient(h, axis=1), np.gradient(h, axis=0); n = np.stack([-dx * 5, dy * 5, np.ones_like(h)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
half = lambda im: im.resize((1024, 2048), Image.LANCZOS); glow = Image.fromarray(np.maximum(np.asarray(light), (np.asarray(light.resize((512, 1024)).filter(ImageFilter.GaussianBlur(5)).resize((S, 2 * S))) * .8).astype('u1')))
half(base).save(f'{out}/chip_base.webp', quality=88, method=6); half(Image.merge('RGB', (rough.point(lambda _: 255), rough, metal))).save(f'{out}/chip_orm.webp', quality=82, method=6); half(Image.fromarray(((n * .5 + .5) * 255).astype('u1'))).save(f'{out}/chip_normal.webp', quality=88, method=6); half(glow).resize((512, 1024), Image.LANCZOS).save(f'{out}/chip_glow.webp', quality=86, method=6)
