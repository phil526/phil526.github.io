"""Painting straight on a mesh's texture with numpy: every texel knows where it sits on the body."""
import math
import numpy as np
from PIL import Image

def raster(tris_uv, attrs, size):
    """tris_uv (n,3,2) in 0..1 with v up; attrs (n,3,k). Returns a (size,size,k) map and a mask, row 0 at the top"""
    k = attrs.shape[2]; out = np.zeros((size, size, k), 'f4'); hit = np.zeros((size, size), bool); P = tris_uv.copy(); P[..., 1] = 1 - P[..., 1]; P = P * size - .5
    for t, a in zip(P, attrs):
        lo = np.maximum(np.floor(t.min(0)).astype(int) - 1, 0); hi = np.minimum(np.ceil(t.max(0)).astype(int) + 2, size)
        if (hi <= lo).any(): continue
        (x0, y0), (x1, y1), (x2, y2) = t; d = (y1 - y2) * (x0 - x2) + (x2 - x1) * (y0 - y2)
        if abs(d) < 1e-9: continue
        X, Y = np.meshgrid(np.arange(lo[0], hi[0]), np.arange(lo[1], hi[1])); u = ((y1 - y2) * (X - x2) + (x2 - x1) * (Y - y2)) / d; v = ((y2 - y0) * (X - x2) + (x0 - x2) * (Y - y2)) / d; w = 1 - u - v
        m = (u >= -.02) & (v >= -.02) & (w >= -.02)
        if not m.any(): continue
        ys, xs = Y[m], X[m]; out[ys, xs] = u[m][:, None] * a[0] + v[m][:, None] * a[1] + w[m][:, None] * a[2]; hit[ys, xs] = True
    return out, hit
def tri_faces(faces):
    """fan triangles as (face, corner) pairs"""
    return [(i, (0, j, j + 1)) for i, f in enumerate(faces) for j in range(1, len(f) - 1)]
def spread(img, hit, steps=24):
    """bleed the painted parts into the empty texels round them"""
    img = img.copy(); hit = hit.copy(); flat = img.ndim == 2
    if flat: img = img[..., None]
    for _ in range(steps):
        acc = np.zeros_like(img); n = np.zeros(hit.shape, 'f4')
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            h = np.roll(hit, (dy, dx), (0, 1)); acc += np.roll(img, (dy, dx), (0, 1)) * h[..., None]; n += h
        new = ~hit & (n > 0); img[new] = acc[new] / n[new][:, None]; hit |= new
    return img[..., 0] if flat else img
def _hash(i, j, k, s): 
    h = (i.astype('u4') * np.uint32(374761393) + j.astype('u4') * np.uint32(668265263) + k.astype('u4') * np.uint32(2147483647 % 4294967291) + np.uint32(s * 9176 + 1)); h = (h ^ (h >> np.uint32(13))) * np.uint32(1274126177); return ((h ^ (h >> np.uint32(16))) & np.uint32(0xffff)).astype('f4') / 65535
def noise(p, scale, seed=0, octaves=1, gain=.5):
    """value noise at 3D points (…,3), about 0..1"""
    out = 0; amp = 1; tot = 0
    for o in range(octaves):
        q = p * scale * 2 ** o + 100.5 + 17 * o; i = np.floor(q).astype('i8'); f = (q - i).astype('f4'); f = f * f * (3 - 2 * f); s = seed + o * 31; v = 0
        for a in (0, 1):
            for b in (0, 1):
                for c in (0, 1): v = v + _hash(i[..., 0] + a, i[..., 1] + b, i[..., 2] + c, s) * (f[..., 0] if a else 1 - f[..., 0]) * (f[..., 1] if b else 1 - f[..., 1]) * (f[..., 2] if c else 1 - f[..., 2])
        out = out + v * amp; tot += amp; amp *= gain
    return out / tot
def step(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def near(p, c, r):
    """1 at c, 0 at distance r (r may be per axis)"""
    d = np.sqrt((((p - np.array(c)) / np.array(r)) ** 2).sum(-1)); return 1 - step(0, 1, d)
def _box(a, n, ax):
    """running mean of 2n+1 along one axis, edges held"""
    a = np.moveaxis(a, ax, 0); q = np.concatenate([np.repeat(a[:1], n + 1, 0), a, np.repeat(a[-1:], n, 0)]).astype('f8').cumsum(0); return np.moveaxis(((q[2 * n + 1:] - q[:-2 * n - 1]) / (2 * n + 1)).astype('f4'), 0, ax)
def blur(a, r):
    """close to a gaussian of radius r: three box blurs, or a small kernel when r is tiny"""
    if r < 1.2:
        k = math.exp(-.5 / (r * r)); 
        for ax in (0, 1): a = (a + k * (np.roll(a, 1, ax) + np.roll(a, -1, ax))) / (1 + 2 * k)
        return a
    n = max(1, round((math.sqrt(4 * r * r + 1) - 1) / 2))
    for _ in range(3): a = _box(_box(a, n, 0), n, 1)
    return a
def normal(h, strength):
    """height in texels -> tangent space normal map (green up)"""
    gy, gx = np.gradient(h); n = np.stack([-gx * strength, gy * strength, np.ones_like(h)], -1); return n / np.linalg.norm(n, axis=-1, keepdims=True)
def add_normals(a, b): n = np.stack([a[..., 0] + b[..., 0], a[..., 1] + b[..., 1], a[..., 2] * b[..., 2]], -1); return n / np.linalg.norm(n, axis=-1, keepdims=True)
def read(path, size=None, mode='RGB'):
    im = Image.open(path).convert(mode)
    if size: im = im.resize(size if isinstance(size, tuple) else (size, size), Image.LANCZOS)
    return np.asarray(im, 'f4') / 255
def save(a, path):
    a = np.clip(a, 0, 1); Image.fromarray((a * 255 + .5).astype('u1')).save(path)
def tiled(img, uv):
    """sample a repeating picture at (…,2) coordinates in repeats, smoothly"""
    h, w = img.shape[:2]; x = (uv[..., 0] % 1) * w - .5; y = (uv[..., 1] % 1) * h - .5; i = np.floor(x).astype(int); j = np.floor(y).astype(int); fx = (x - i)[..., None]; fy = (y - j)[..., None]
    g = lambda a, b: img[(j + b) % h, (i + a) % w]; return (g(0, 0) * (1 - fx) + g(1, 0) * fx) * (1 - fy) + (g(0, 1) * (1 - fx) + g(1, 1) * fx) * fy
