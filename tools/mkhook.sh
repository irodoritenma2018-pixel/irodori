#!/bin/bash
# usage: mkhook.sh OVERLAYDIR OUTFILE < segments(clip start dur overlay|-) ; end card = overlay "end" 2.5s
S=/tmp/claude-0/-home-user-irodori/cf376474-e9db-50b0-9ac0-46f06f13145e/scratchpad; R=/home/user/irodori/clients/birdie-house/assets/raw
OV=$1; OUT=$2; O=$(mktemp -d -p $S hookseg.XXXX)
VF="scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,curves=master='0/0 0.15/0.20 0.5/0.58 0.85/0.90 1/1',eq=saturation=1.3:contrast=1.06:gamma=1.08:brightness=0.02,colorbalance=rs=0.05:gs=0.01:bs=-0.05:rm=0.04:bm=-0.04:rh=0.02:bh=-0.03,unsharp=5:5:0.7"
[ -n "$VFX" ] && VF="$VFX"
i=0
while read c s d ov; do [ -z "$c" ] && continue; i=$((i+1)); n=$(printf %02d $i)
 if [ "$ov" = "-" ]; then OVP=$S/blank.png; else OVP=$OV/$ov.png; fi
 ffmpeg -nostdin -v error -y -ss $s -t $d -i $R/IMG_$c.mov -i $OVP -f lavfi -t $d -i anullsrc=r=44100:cl=stereo -filter_complex "[0:v]$VF[v];[v][1:v]overlay=0:0,format=yuv420p[o];[0:a]aresample=44100,aformat=channel_layouts=stereo,afade=t=in:d=0.08,afade=t=out:st=$(python3 -c "print(max(0,$d-0.12))"):d=0.12[ka]" -map "[o]" $( [ "$KEEPA" = "1" ] && echo '-map [ka]' || echo '-map 2:a' ) -t $d -c:v libx264 -preset veryfast -crf 19 -c:a aac -b:a 128k $O/$n.mp4
 echo "file '$O/$n.mp4'" >> $O/list.txt
done
ffmpeg -nostdin -v error -y -loop 1 -t 2.5 -i $OV/end.png -f lavfi -t 2.5 -i anullsrc=r=44100:cl=stereo -vf "scale=1080:1920,fps=30,format=yuv420p" -c:v libx264 -preset veryfast -crf 19 -c:a aac -b:a 128k -shortest $O/99.mp4
echo "file '$O/99.mp4'" >> $O/list.txt
ffmpeg -nostdin -v error -y -f concat -safe 0 -i $O/list.txt -c:v libx264 -preset veryfast -crf 20 -maxrate 10M -bufsize 20M -c:a aac -b:a 128k -movflags +faststart $OUT
