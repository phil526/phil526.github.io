"""Reader for the CC0 MakeHuman character data (photographic skins, hair, eyes, clothes and face shapes) in the form the
npm package ara3d-data carries it: https://registry.npmjs.org/ara3d-data/-/ara3d-data-1.4.0.tgz, unpacked anywhere.
Set MH_DATA to its assets folder. Vertex numbers are the same as in mpfb2's base.obj, which make_people.py uses."""
import os, gzip, json, struct
import numpy as np

DATA = os.environ.get('MH_DATA', '/tmp/ext2/ara3d-data/package/assets')
TYPES = {'Uint32Array': 'u4', 'Float32Array': 'f4', 'Uint8Array': 'u1', 'Uint16Array': 'u2', 'Int16Array': 'i2'}
def pack(name):
    b = gzip.decompress(open(os.path.join(DATA, name), 'rb').read()); n = struct.unpack('<I', b[4:8])[0]; h = json.loads(b[8:8 + n].decode()); at = 8 + n
    return h['meta'], {a['name']: np.frombuffer(b, '<' + TYPES[a['type']], a['length'], at + a['offset']) for a in h['arrays']}
def texture(name): return os.path.join(DATA, 'textures', name)

_t = None
def target(name):
    """vertex numbers and moves (decimetres, y up) of one shape target"""
    global _t
    if _t is None: _t = pack('targets.pack')
    meta, a = _t; o, n, k = meta['targets'][name]; s = slice(o, o + n)
    d = np.stack([(a[c + 'lo'][s].astype('u2') | (a[c + 'hi'][s].astype('u2') << 8)).view('i2') for c in 'xyz'], 1).astype(int).cumsum(0) * float(k)            # numbers and moves are stored as steps from the one before
    return a['idx'][s].astype(int).cumsum(), d
def shape(vs, weights):
    """vs: (n,3) in decimetres, y up. A name with l- applies to both sides"""
    for name, w in weights.items():
        for nm in ([name, name.replace('/l-', '/r-')] if '/l-' in name else [name]): i, d = target(nm); np.add.at(vs, i, d * w)
    return vs

class Proxy:
    """something worn: every point hangs from three points of the body"""
    def __init__(self, name):
        self.meta, a = pack('proxies/%s.pack' % name); self.refs = a['refs'].reshape(-1, 3).astype(int); self.w = a['weights'].reshape(-1, 3); self.off = a['offsets'].reshape(-1, 3); self.uv = a['uvs'].reshape(-1, 2)
        self.faces, self.fuv, k = [], [], 0
        for n in a['faceSizes'].tolist(): self.faces.append(a['faceVerts'][k:k + n].tolist()); self.fuv.append(a['faceUVs'][k:k + n].tolist()); k += n
        self.delete = set(a['deleteVerts'].tolist())
    def fit(self, vs):
        s = [abs(vs[a][i] - vs[b][i]) / d for i, (a, b, d) in enumerate(self.meta['scale'])]
        return np.einsum('ni,nij->nj', self.w, vs[self.refs]) + self.off * np.array(s)

def base():
    meta, a = pack('base.pack'); return meta, a['positions'].reshape(-1, 3).astype(float), a['faceVerts'].reshape(-1, 4).astype(int), a['faceUVs'].reshape(-1, 4).astype(int), a['uvs'].reshape(-1, 2)
