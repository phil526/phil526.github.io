#!/bin/bash
# Builds Kurogane (make_boss.py) and packs the model with gltfpack and his maps as WebP.
# PY: a Python with bpy; GLTFPACK: the gltfpack program; PIL: a Python with Pillow.
set -e
cd "$(dirname "$0")"; mkdir -p raw/boss ../models/troops
[ -n "$KEEP" ] || "${PY:-python3}" make_boss.py > raw/boss/log 2>&1 || { tail -5 raw/boss/log; exit 1; }
"${GLTFPACK:-gltfpack}" -i raw/boss/kurogane.glb -o ../models/troops/kurogane.glb -cc -kn -km -kv -vtf -vt 14 -af 20 -at 12 -ar 10
"${PIL:-python3}" - <<'P'
from PIL import Image
for part in ('body', 'gear'):
    size = 2048
    for k, q in (('base', 82), ('normal', 80), ('orm', 76)): Image.open(f'raw/boss/{part}_{k}.png').convert('RGB').resize((size, size) if k != 'orm' else (1024, 1024), Image.LANCZOS).save(f'../models/troops/kurogane_{part}_{k}.webp', quality=q, method=6)
a = Image.open('raw/boss/hair_alpha.png').convert('L'); c = Image.open('raw/boss/hair_base.png').convert('RGB'); c.putalpha(a); c.resize((512, 512), Image.LANCZOS).save('../models/troops/kurogane_hair.webp', quality=84, method=6)
P
