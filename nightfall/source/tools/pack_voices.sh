#!/bin/bash
# Packs the recorded lines: silence off both ends, long pauses cut to a quarter of a second, one loudness, the radio treatment for the radio, a loudspeaker's for
# the owner while he talks through his tower's speakers, then writes spoken.json with the seconds each one lasts.
# In: raw/voices/nv-<who>-<number>.mp3 as recorded
set -e
cd "$(dirname "$0")"; out=../public/audio; from=raw/voices
# Said too slowly for the scene they stand in.
quick=' nv-hunter-01 nv-hunter-02 nv-mikage-02 nv-mikage-03 nv-mikage-04 nv-mikage-18 nv-mikage-20 nv-mikage-21 nv-mikage-22 nv-mikage-25 nv-mikage-27 '
# Two passes: measure, then a plain gain, so nothing pumps. The limiter only catches the peaks.
loud(){ ffmpeg -hide_banner -nostats -i "$1" -af "$2,ebur128" -f null - 2>&1 | awk '/Summary/{s=1} s&&/ I:/{print $2;exit}'; }
for f in $from/nv-*.mp3; do
 n=$(basename "$f" .mp3); k=1.04; [[ $quick == *" $n "* ]] && k=1.12; chain="silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.16,areverse,silenceremove=stop_periods=-1:stop_duration=0.26:stop_threshold=-40dB:stop_silence=0.26,atempo=$k"
 case $n in
  nv-radio-*) chain="$chain,highpass=f=380,highpass=f=380,lowpass=f=3100,lowpass=f=3100,acompressor=threshold=.08:ratio=5:attack=4:release=90,volume=9dB,asoftclip=type=tanh:threshold=.6,lowpass=f=4200";;
  nv-mikage-0[89]|nv-mikage-1[0-7]) chain="$chain,highpass=f=220,lowpass=f=5200,equalizer=f=1700:t=q:w=1:g=4,apad=pad_dur=0.5,aecho=.85:.7:46|97|171|290:.3|.22|.15|.09";;
  nv-system-*) chain="$chain,highpass=f=180,aecho=.9:.8:9|38:.35|.15";;
 esac
 i=$(loud "$f" "aformat=channel_layouts=mono:sample_rates=44100,$chain"); g=$(awk -v i="$i" 'BEGIN{g=-18-i;print (g>24?24:g)}')
 ffmpeg -y -v error -i "$f" -af "aformat=channel_layouts=mono:sample_rates=44100,$chain,volume=${g}dB,alimiter=limit=.8:level=0" -ac 1 -b:a 64k "$out/$n.mp3"
done
for f in $out/nv-*.mp3; do printf '%s %s\n' "$(basename "$f" .mp3)" "$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")"; done | awk '{printf "%s\"%s\":%.2f",(NR>1?",\n ":"{\n "),$1,$2} END{print "\n}"}' > ../spoken.json
