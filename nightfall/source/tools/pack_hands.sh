#!/bin/sh
# Packs what tools/make_hands.py --bake wrote to tools/raw/hands into models/.
# GLTFPACK: the meshoptimizer gltfpack binary. PYTHON: any Python with Pillow.
set -e
cd "$(dirname "$0")/.."
R=tools/raw/hands
"${GLTFPACK:-gltfpack}" -i $R/hands.glb -o models/hands.glb -cc -kn -km -kv -vp 15 -vtf -vn 10 -si 0.55
"${PYTHON:-python3}" - <<'P'
from PIL import Image
R='tools/raw/hands/hands_'
for k,q in (('base',88),('orm',86),('normal',90)):
    im=Image.open(f'{R}{k}.png').convert('RGB')
    if k=='orm': im=im.resize((im.width//2,)*2,Image.LANCZOS)
    im.save(f'models/hands_{k}.webp',quality=q,method=4)
P
