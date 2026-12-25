#!/bin/bash
# Builds the hunter of the opening film (make_hero.py) and packs the model with gltfpack and his maps as WebP.
# PY: a Python with bpy; GLTFPACK: the gltfpack program; PIL: a Python with Pillow. KEEP=1 only packs again.
set -e
cd "$(dirname "$0")"; mkdir -p raw/hero ../models/hero
[ -n "$KEEP" ] || "${PY:-python3}" make_hero.py > raw/hero/log 2>&1 || { tail -5 raw/hero/log; exit 1; }
"${GLTFPACK:-gltfpack}" -i raw/hero/hero.glb -o ../models/hero/hunter.glb -cc -kn -km -kv -vtf -vt 14 -af 24 -at 13 -ar 11
"${PIL:-python3}" - <<'P'
from PIL import Image
R, O = 'raw/hero/', '../models/hero/'
def put(name, out, size, q): Image.open(R + name).convert('RGB').resize((size, size), Image.LANCZOS).save(O + out, quality=q, method=6)
for a in ((2048, 'cloth_base', 84), (2048, 'cloth_normal', 82), (1024, 'cloth_orm', 78), (2048, 'skin_base', 86), (2048, 'skin_normal', 82), (1024, 'skin_rough', 76), (1024, 'metal_base', 82), (1024, 'metal_normal', 82), (1024, 'metal_orm', 78)): put(a[1] + '.png', 'hunter_' + a[1] + '.webp', a[0], a[2])
a = Image.open(R + 'hair_alpha.png').convert('L'); c = Image.open(R + 'hair_base.png').convert('RGB'); c.putalpha(a); c.resize((1024, 1024), Image.LANCZOS).save(O + 'hunter_hair.webp', quality=84, method=6)
for n, s in (('eyes_grey', 512), ('eyebrows_eyebrow012', 512), ('eyelashes_eyelashes01', 512)): Image.open(R + n + '.png').convert('RGBA').resize((s, s), Image.LANCZOS).save(O + 'hunter_' + n.split('_')[0] + '.webp', quality=84, method=6)
P
