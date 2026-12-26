#!/bin/bash
# usage: addcover.sh cover.png in.mp4 out.mp4 [dur=0.1]  (SDR; cover at head)
C=$1; IN=$2; OUT=$3; T=${4:-0.1}
ffmpeg -nostdin -v error -y -loop 1 -t $T -framerate 30 -i "$C" -f lavfi -t $T -i anullsrc=r=44100:cl=stereo -i "$IN" -filter_complex "[0:v]scale=1080:1920,format=yuv420p,setsar=1,fps=30[c];[2:v]scale=1080:1920,setsar=1,fps=30,format=yuv420p[v2];[2:a]aresample=44100,aformat=channel_layouts=stereo[a2];[1:a]aformat=channel_layouts=stereo[a1];[c][a1][v2][a2]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -b:v 2500k -maxrate 3000k -bufsize 5000k -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "$OUT"
