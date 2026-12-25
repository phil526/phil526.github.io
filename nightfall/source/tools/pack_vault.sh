#!/bin/bash
# Builds the top floor's machinery (make_vault.py) and the microchip's picture (make_chip.py) and packs both.
# PY: a Python with bpy; GLTFPACK: the gltfpack program; PIL: a Python with numpy, scipy and Pillow.
set -e
cd "$(dirname "$0")"; mkdir -p raw/vault
[ -n "$KEEP" ] || "${PY:-python3}" make_vault.py > raw/vault/log 2>&1 || { tail -5 raw/vault/log; exit 1; }
"${GLTFPACK:-gltfpack}" -i raw/vault/vault.glb -o ../models/vault.glb -cc -kn -km -kv -vtf -vpf -vc 10
"${PIL:-python3}" make_chip.py
