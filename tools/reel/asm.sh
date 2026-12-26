#!/bin/bash
# usage: asm.sh workdir OUTPATH(no ext) "seg1 seg2 .." "telop:start:end .."  -> OUTPATH_nomusic.mp4 (telops + end.png 3.2s)
set -e
D=$1; OUT=$2; SEGS="$3"; TT="$4"
cd $D; rm -f list.txt; for s in $SEGS; do echo "file '$D/$s.mp4'" >> list.txt; done
ffmpeg -nostdin -loglevel error -y -f concat -safe 0 -i list.txt -c:v copy -c:a aac body.mp4
B=$(ffprobe -v error -show_entries format=duration -of csv=p=0 body.mp4)
IN=""; FC="[0:v]setsar=1[x0];"; i=1; prev=x0
for t in $TT; do f=${t%%:*}; r=${t#*:}; st=${r%%:*}; en=${r#*:}; IN="$IN -loop 1 -t $B -i $f.png"; FC="$FC[$i:v]format=rgba,fade=t=in:st=$st:d=0.3:alpha=1,fade=t=out:st=$en:d=0.3:alpha=1[o$i];[$prev][o$i]overlay[x$i];"; prev=x$i; i=$((i+1)); done
FC="$FC[$prev]format=yuv420p,trim=0:$B,setpts=PTS-STARTPTS[m];[$i:v]scale=1080:1920,fps=30,format=yuv420p,setsar=1,fade=t=in:d=0.3[e];[0:a]atrim=0:$B,asetpts=N/SR/TB[ba];[$((i+1)):a]aformat=channel_layouts=stereo,aresample=44100[ea];[m][ba][e][ea]concat=n=2:v=1:a=1[v][a]"
ffmpeg -nostdin -v error -y -i body.mp4 $IN -loop 1 -t 3.2 -i end.png -f lavfi -t 3.2 -i anullsrc=r=44100:cl=stereo -filter_complex "$FC" -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -b:v 2500k -maxrate 3000k -bufsize 5000k -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart ${OUT}_nomusic.mp4
echo "$OUT $(ffprobe -v error -show_entries format=duration -of csv=p=0 ${OUT}_nomusic.mp4)"
