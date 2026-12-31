#!/bin/bash
# 使い方: b5.sh おみくじ.png 新年会.png 作業フォルダ(@fontsource入りnode_modules) 出力先
set -e; D=$(cd "$(dirname "$0")";pwd)
python3 "$D/b5_cut.py" "$1" "$2" "$3"
python3 - "$D/../reel/logo_full.png" "$3/logo.png" <<'P'
import sys,numpy as np
from PIL import Image
v=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float)
v=np.clip(v/(np.median(v[:20].reshape(-1,3),axis=0)*.93),0,1)
al=np.clip((1-v.min(2)-.04)/.96,0,1);m=np.maximum(al,1e-3)[...,None]
Image.fromarray((np.dstack([((v-(1-al[...,None]))/m).clip(0,1),al])*255).astype('uint8'),'RGBA').save(sys.argv[2])
P
mkdir -p "$4"; node "$D/b5.js" "$3" "$3/node_modules" "$4"
for f in "$4"/B5_*.pdf; do pdftoppm -r 350 -png -singlefile "$f" "${f%.pdf}"; pdfinfo "$f" | grep -E 'Pages|Page size'; done
