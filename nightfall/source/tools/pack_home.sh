#!/bin/bash
# Builds the hunter's flat (make_home.py), cleans its light maps (denoise.py) and packs the lot into models/home/.
# PY: a Python with bpy; GLTFPACK: the gltfpack program; PIL: a Python with numpy and Pillow; ASSETS: the folder
# with the npm package fitout-assets' .glb files. KEEP=1 only packs again; QUICK=--quick makes a rough one.
set -e
cd "$(dirname "$0")"; mkdir -p raw/home ../models/home
[ -n "$KEEP" ] || "${PY:-python3}" make_home.py --assets "$ASSETS" $QUICK > raw/home/log 2>&1 || { tail -5 raw/home/log; exit 1; }
"${GLTFPACK:-gltfpack}" -i raw/home/home.glb -o ../models/home/home.glb -cc -kn -km -kv -vtf -vpf -vc 10
cd raw/home; "${PY:-python3}" ../../denoise.py shell_0.npy a.npy shell_1.npy b.npy pieces_0.npy c.npy pieces_1.npy d.npy | grep mean
"${PIL:-python3}" - <<'P'
import glob, os
import numpy as np
from PIL import Image
O = '../../../models/home/'
for a, b in (('a', 'light_shell_0'), ('b', 'light_shell_1'), ('c', 'light_pieces_0'), ('d', 'light_pieces_1')):
    x = np.sqrt(np.clip(np.load(a + '.npy').astype('f4') / 4, 0, 1)); Image.fromarray((x * 255 + .5).astype('u1')).save(O + b + '.webp', quality=90, method=6)
for f in glob.glob('*_base.png') + glob.glob('*_orm.png') + glob.glob('*_normal.png'):
    im = Image.open(f); size = 512 if any(k in f for k in ('art.', 'plant', 'stool', 'side-low', '_orm')) else 1024; im = im.convert('RGBA' if 'plant' in f and 'base' in f else 'RGB'); im.resize((min(size, im.width), min(size, im.height)), Image.LANCZOS).save(O + f.replace('.png', '.webp'), quality=82, method=6)
P
du -sh ../../../models/home
