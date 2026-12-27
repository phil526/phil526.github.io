#!/bin/bash
# Rigs the four specialists (make_foes.py) and packs the models with gltfpack and their maps as WebP.
# WORK: a folder with NAME.blend, NAME_base.png, NAME_normal.png and NAME_ao.png (baked from the full models).
# PY: a Python with bpy; GLTFPACK: the gltfpack program; PIL: a Python with Pillow.
set -e
cd "$(dirname "$0")"
for n in ${*:-sniper breaker blade husk}; do
  [ -n "$SKIP_RIG" ] || "${PY:-python3}" make_foes.py "$n" "$WORK/$n.blend" "$WORK/$n.glb" > "$WORK/$n.log" 2>&1 || { tail -5 "$WORK/$n.log"; exit 1; }
  "${GLTFPACK:-gltfpack}" -i "$WORK/$n.glb" -o "../models/troops/$n.glb" -cc -kn -km -kv -vtf -vt 14 -af 20 -at 12 -ar 10
  "${PIL:-python3}" - "$n" "$WORK" <<'P'
import sys
from PIL import Image
n, w = sys.argv[1:]
base = Image.open(f'{w}/{n}_base.png').convert('RGB')
base.resize((1536, 1536), Image.LANCZOS).save(f'../models/troops/{n}_base.webp', quality=84, method=6)
Image.open(f'{w}/{n}_normal.png').convert('RGB').resize((1024, 1024), Image.LANCZOS).save(f'../models/troops/{n}_normal.webp', quality=84, method=6)
Image.open(f'{w}/{n}_ao.png').convert('RGB').resize((512, 512), Image.LANCZOS).save(f'../models/troops/{n}_ao.webp', quality=80, method=6)
P
done
