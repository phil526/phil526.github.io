#!/bin/bash
# Builds each trooper on its own (two at a time), packs the model with gltfpack and the paint as WebP.
# PY: a Python with bpy; GLTFPACK: the gltfpack program; PIL: a Python with Pillow.
set -e
cd "$(dirname "$0")"; mkdir -p raw/troops ../models/troops
who=${*:-rifleman heavy scout officer android mercenary owner chemist analyst}
one() {
  case "$1" in mercenary|owner|chemist|analyst) maker=make_elite.py;; *) maker=make_troops.py;; esac
  "${PY:-python3}" $maker --only "$1" > "raw/troops/$1.log" 2>&1 || { tail -5 "raw/troops/$1.log"; exit 1; }
  "${GLTFPACK:-gltfpack}" -i "raw/troops/$1.glb" -o "../models/troops/$1.glb" -cc -kn -km -kv -vtf -vt 14 -af 20 -at 12 -ar 10
  "${PIL:-python3}" - "$1" <<'P'
import sys
from PIL import Image
n = sys.argv[1]
Image.open(f'raw/troops/{n}_base.png').convert('RGB').save(f'../models/troops/{n}_base.webp', quality=84, method=6)
Image.open(f'raw/troops/{n}_normal.png').convert('RGB').save(f'../models/troops/{n}_normal.webp', quality=80, method=6)
P
}
export -f one
echo $who | tr ' ' '\n' | xargs -P 3 -I{} bash -c 'one {}'
