#!/bin/bash
# Packs the score: both versions of a piece the same length and on the same beat, calm ones quieter than the fights.
# In: raw/music/nf-<piece>[-calm|-fight].mp3 as made, exactly as many bars long as score.js says.
set -e
cd "$(dirname "$0")"; out=../public/audio
for f in raw/music/nf-*.mp3; do
 n=$(basename "$f" .mp3); want=-13.5; turn=0
 case $n in *-calm) want=-19;; nf-breakout-fight) turn=1676;; esac   # its beat fell 38 ms late: turned round by that many samples
 i=$(ffmpeg -hide_banner -nostats -i "$f" -af ebur128 -f null - 2>&1 | awk '/Summary/{s=1} s&&/ I:/{print $2;exit}'); g=$(awk -v i="$i" -v w="$want" 'BEGIN{print w-i}')
 ffmpeg -y -v error -i "$f" -filter_complex "[0]aresample=44100,volume=${g}dB,alimiter=limit=0.89:level=0,asplit[a][b];[a]atrim=start_sample=$turn,asetpts=N/SR/TB[x];[b]atrim=end_sample=$((turn>0?turn:1)),asetpts=N/SR/TB[y];[x][y]concat=n=2:v=0:a=1" -b:a 112k "$out/$n.mp3" &
done; wait
