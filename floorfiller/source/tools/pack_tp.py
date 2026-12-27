# Pack free Tripo crowd bodies (made by tripo_clubber.py into /tmp/ffc/tp) into public/crowd/tp.bin + tp.json,
# with each body's texture as a JPEG in public/crowd/tp/.
# Run: python3 tools/pack_tp.py ff_dancer1 [ff_dancer2 ...]
import sys, os, json
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SRC = '/tmp/ffc/tp'; OUT = os.path.join(ROOT, 'public', 'crowd')
os.makedirs(os.path.join(OUT, 'tp'), exist_ok=True)
base = json.load(open(os.path.join(OUT, 'crowd.json')))
blob = bytearray(); bodies = []
for nm in sys.argv[1:]:
    ent = json.load(open(os.path.join(SRC, nm + '.json')))
    b = open(os.path.join(SRC, nm + '.bin'), 'rb').read()
    off = len(blob); blob.extend(b)
    while len(blob) % 4: blob.append(0)
    def shift(v): return [v[0] + off, v[1]]
    for k in ('pos', 'nrm', 'col', 'si', 'sw', 'uv', 'skin', 'idx'):
        if k in ent: ent[k] = shift(ent[k])
    ent['clips'] = {c: shift(v) for c, v in ent['clips'].items()}
    png = os.path.join(SRC, nm + '.png')
    if os.path.exists(png):
        Image.open(png).convert('RGB').save(os.path.join(OUT, 'tp', nm + '.jpg'), quality=86)
    bodies.append(ent)
    print(nm, ent['verts'], 'verts', ent['tris'], 'tris')
open(os.path.join(OUT, 'tp.bin'), 'wb').write(blob)
json.dump(dict(frames=base['frames'], bones=base['bones'], clips=base['clips'], bodies=bodies), open(os.path.join(OUT, 'tp.json'), 'w'))
print('wrote tp.bin', len(blob), 'bytes,', len(bodies), 'bodies')
