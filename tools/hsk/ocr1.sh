#!/bin/bash
# OCR một trang: $1=pdf $2=outdir $3=page
f=$(printf "%s/%03d" "$2" $3)
[ -s "$f.txt" ] && exit 0
pdftoppm -r 300 -gray -f $3 -l $3 -png "$1" "$f.tmp"
img=$(ls "$f".tmp*.png | head -1)
OMP_THREAD_LIMIT=1 tesseract "$img" "$f" -l chi_sim+eng --psm 4 >/dev/null 2>&1
rm -f "$f".tmp*.png
