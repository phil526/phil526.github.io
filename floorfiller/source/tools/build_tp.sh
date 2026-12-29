#!/bin/sh
# Rig every downloaded free Tripo dancer listed in tripo_cast.json and pack them into public/crowd/tp.*
# GLBs are expected at /tmp/ffc/dl/<name>/<name>.glb (unzipped from the PC's upload).
cd "$(dirname "$0")/.."
names=""
for n in $(python3 -c "import json;print(' '.join(k for k in json.load(open('tools/tripo_cast.json')) if not k.startswith('_')))"); do
  g=/tmp/ffc/dl/$n/$n.glb
  [ -f "$g" ] || { echo "skip $n (no glb)"; continue; }
  names="$names $n"
  # ONLY_NEW=1 keeps bodies already rigged into /tmp/ffc/tp
  [ -n "$ONLY_NEW" ] && [ -f /tmp/ffc/tp/$n.bin ] && { echo "$n: already rigged"; continue; }
  args=$(python3 -c "import json;c=json.load(open('tools/tripo_cast.json'))['$n'];print('--gender %s --ethnic %s --height %s --like %s%s' % (c['gender'],c['ethnic'],c['height'],c['like'],' --rebake' if c.get('src')=='higgsfield' else ' --rebake --fsimp' if c.get('src')=='opengame' else ''))")
  /tmp/bvenv/bin/python tools/tripo_clubber.py "$g" $n $args --tris ${TRIS:-4000} ${RENDER:+--render} 2>&1 | grep -E "arm tip|arm not|skin verts|rebaked|wrote|Error|rror" | sed "s/^/$n: /"
done
python3 tools/pack_tp.py $names
