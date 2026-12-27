#!/bin/sh
# Packs the bake from make_gun.py --bake into models/: the mesh with gltfpack (UVs kept), the textures as WebP.
set -e
cd "$(dirname "$0")/.."
npx gltfpack -i tools/raw/gun/viewmodel.glb -o models/viewmodel.glb -cc -kn -km -kv -vp 15 -vtf -vn 10
python3 - <<'PY'
from PIL import Image
for s in ('gun', 'shotgun', 'arms'):
    for k, q in (('base', 88), ('orm', 86), ('normal', 90)):
        im = Image.open(f'tools/raw/gun/{s}_{k}.png').convert('RGB')
        if k == 'orm': im = im.resize((im.width // 2, im.height // 2), Image.LANCZOS)
        im.save(f'models/{s}_{k}.webp', quality=q, method=6)
PY
ls -la models
