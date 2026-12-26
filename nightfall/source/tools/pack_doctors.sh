#!/bin/bash
# Builds the doctors (make_doctors.py) and packs each with gltfpack, her or his maps as WebP.
# PY: a Python with bpy; GLTFPACK: the gltfpack program; PIL: a Python with Pillow. KEEP=1 packs what is there.
set -e
cd "$(dirname "$0")"; mkdir -p raw ../models/troops
build() {
 local n=$1; mkdir -p raw/$n
 [ -n "$KEEP" ] || "${PY:-python3}" make_doctors.py $n > raw/$n/log 2>&1 || { tail -5 raw/$n/log; return 1; }
 "${GLTFPACK:-gltfpack}" -i raw/$n/$n.glb -o ../models/troops/$n.glb -si ${LESS:-0.62} -cc -kn -km -kv -vtf -vt 14 -af 20 -at 12 -ar 10
 "${PIL:-python3}" - $n <<'P'
import sys
from PIL import Image
n = sys.argv[1]
for k, size, q in (('base', 2048, 82), ('normal', 1024, 82), ('orm', 1024, 76)): Image.open(f'raw/{n}/body_{k}.png').convert('RGB').resize((size, size), Image.LANCZOS).save(f'../models/troops/{n}_body_{k}.webp', quality=q, method=6)
a = Image.open(f'raw/{n}/hair_alpha.png').convert('L'); c = Image.open(f'raw/{n}/hair_base.png').convert('RGB'); c.putalpha(a); c.resize((512, 512), Image.LANCZOS).save(f'../models/troops/{n}_hair.webp', quality=84, method=6)
P
}
for n in ${@:-mori ishii voss tanaka okoro}; do build $n & done; wait
