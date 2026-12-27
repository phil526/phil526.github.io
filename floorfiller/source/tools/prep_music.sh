#!/bin/bash
# FLOORFILLER • turn a ChatGPT-made track (320 kbps MP3) into the game's copy in public/music/:
# levels matched (about -10 LUFS integrated, peaks held under -0.6 dBFS) and 192 kbps to keep downloads small.
# usage: tools/prep_music.sh in.mp3 out_name.mp3
set -e
in="$1"; out="public/music/$2"
I=$(ffmpeg -hide_banner -i "$in" -af ebur128 -f null - 2>&1 | awk '/^ *I:/{v=$2} END{print v}')
gain=$(python3 -c "print(round(-10.0 - ($I), 2))")
ffmpeg -loglevel error -y -i "$in" -af "volume=${gain}dB,alimiter=limit=0.93:attack=2:release=60:level=disabled:latency=1" -c:a libmp3lame -b:a 192k -ar 44100 "$out"
echo "$2: was $I LUFS, gain $gain dB -> $(ffmpeg -hide_banner -i "$out" -af ebur128 -f null - 2>&1 | awk '/^ *I:/{v=$2} END{print v}') LUFS"
