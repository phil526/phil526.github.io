#!/bin/bash
# Builds the hostages (make_civs.py) and packs each with gltfpack, the maps as WebP, into models/.
# Needs /tmp/bvenv (bpy), MPFB_DATA and MH_DATA (see README). KEEP=1 packs what is already built.
set -e
cd "$(dirname "$0")"; mkdir -p raw ../models
export MPFB_DATA=${MPFB_DATA:-/tmp/ext/mpfb2/src/mpfb/data} MH_DATA=${MH_DATA:-/tmp/ext2/ara3d-data/package/assets}
build() {
 local n=$1; mkdir -p raw/$n
 [ -n "$KEEP" ] || /tmp/bvenv/bin/python make_civs.py $n > raw/$n/log 2>&1 || { tail -5 raw/$n/log; return 1; }
 (cd .. && npx gltfpack -i tools/raw/$n/$n.glb -o models/$n.glb -si ${LESS:-0.62} -cc -kn -km -kv -vtf -vt 14 -af 20 -at 12 -ar 10)
 /tmp/bvenv/bin/python - $n <<'P'
import sys
from PIL import Image
n = sys.argv[1]
for k, size, q in (('base', 2048, 82), ('normal', 1024, 82), ('orm', 1024, 76)): Image.open(f'raw/{n}/body_{k}.png').convert('RGB').resize((size, size), Image.LANCZOS).save(f'../models/{n}_body_{k}.webp', quality=q, method=6)
a = Image.open(f'raw/{n}/hair_alpha.png').convert('L'); c = Image.open(f'raw/{n}/hair_base.png').convert('RGB'); c.putalpha(a); c.resize((512, 512), Image.LANCZOS).save(f'../models/{n}_hair.webp', quality=84, method=6)
P
 echo "built $n"
}
for n in ${@:-hale dana marcus ruth kenji}; do build $n; done
