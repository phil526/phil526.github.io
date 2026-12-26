#!/bin/sh
# Packs what tools/make_leg.py --bake wrote to tools/raw/leg into models/.
# GLTFPACK: the meshoptimizer gltfpack binary. PYTHON: any Python with Pillow.
set -e
cd "$(dirname "$0")/.."
R=tools/raw/leg
"${GLTFPACK:-gltfpack}" -i $R/leg.glb -o models/leg.glb -cc -kn -km -kv -vp 14 -vtf -vn 10 -si 0.34
"${PYTHON:-python3}" - <<'P'
from PIL import Image
R='tools/raw/leg/leg_'
for k,q in (('base',88),('orm',86),('normal',90)):
    im=Image.open(f'{R}{k}.png').convert('RGB')
    if k=='orm': im=im.resize((im.width//2,)*2,Image.LANCZOS)
    im.save(f'models/leg_{k}.webp',quality=q,method=4)
P
