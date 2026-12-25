#!/bin/sh
# Packs what tools/make_viewmodel.py --bake wrote to tools/raw/viewmodel into models/.
# GLTFPACK: the meshoptimizer gltfpack binary. PYTHON: any Python with Pillow.
set -e
cd "$(dirname "$0")/.."
R=tools/raw/viewmodel
# With the word smg it packs only the submachine gun (make_viewmodel.py --smg --bake).
for n in ${1:-viewmodel}; do "${GLTFPACK:-gltfpack}" -i $R/$n.glb -o models/$n.glb -cc -kn -km -kv -vp 15 -vtf -vn 10; done
"${PYTHON:-python3}" - "$1" <<'P'
import sys
from PIL import Image
R='tools/raw/viewmodel/'
for g in ('smg',) if sys.argv[1]=='smg' else ('gun','pistol','arms'):
    for k,q in (('base',88),('orm',86),('normal',90)):
        im=Image.open(f'{R}{g}_{k}.png').convert('RGB')
        if k=='orm': im=im.resize((im.width//2,)*2,Image.LANCZOS)
        im.save(f'models/{g}_{k}.webp',quality=q,method=4)
P
