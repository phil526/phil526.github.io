#!/bin/bash
# Builds the owner of Sanei (make_owner.py) and packs the model with gltfpack and his maps as WebP.
# PY: a Python with bpy; GLTFPACK: the gltfpack program; PIL: a Python with Pillow.
set -e
cd "$(dirname "$0")"; mkdir -p raw/owner ../models/troops
[ -n "$KEEP" ] || "${PY:-python3}" make_owner.py > raw/owner/log 2>&1 || { tail -5 raw/owner/log; exit 1; }
"${GLTFPACK:-gltfpack}" -i raw/owner/owner.glb -o ../models/troops/owner.glb -cc -kn -km -kv -vtf -vt 14 -af 20 -at 12 -ar 10
"${PIL:-python3}" - <<'P'
from PIL import Image
for part in ('body', 'gear'):
    size = 2048
    for k, q in (('base', 82), ('normal', 80), ('orm', 76)): Image.open(f'raw/owner/{part}_{k}.png').convert('RGB').resize((size, size) if k != 'orm' else (1024, 1024), Image.LANCZOS).save(f'../models/troops/owner_{part}_{k}.webp', quality=q, method=6)
a = Image.open('raw/owner/hair_alpha.png').convert('L'); c = Image.open('raw/owner/hair_base.png').convert('RGB'); c.putalpha(a); c.resize((512, 512), Image.LANCZOS).save('../models/troops/owner_hair.webp', quality=84, method=6)
P
