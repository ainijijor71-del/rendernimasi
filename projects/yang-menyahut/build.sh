#!/bin/bash
# build.sh [output.mp4] [scene ...]  Renders missing scenes (named scenes are forced), makes the sound, joins everything.
set -e; cd "$(dirname "$0")"; OUT=${1:-film.mp4}; shift || true
PY="${SILUET_PYTHON:-python3}"
if [ -z "${SILUET_PYTHON:-}" ] && [ -x "$HOME/workspace/custom-skills/siluet-horor/.venv/bin/python" ]; then PY="$HOME/workspace/custom-skills/siluet-horor/.venv/bin/python"; fi
for s in "$@"; do rm -f seg/*_"$s".mp4; done
"$PY" render.py 0 2 & A=$!; "$PY" render.py 1 2 & B=$!; wait $A; wait $B
"$PY" audio.py >/dev/null
"$PY" - <<'P'
import json,os
ev=json.load(open('ev.json'));f=[f"seg/{i:02d}_{s['name']}.mp4" for i,s in enumerate(ev)]
miss=[x for x in f if not os.path.exists(x)]
if miss:raise SystemExit('missing: '+' '.join(miss))
open('list.txt','w').write(''.join(f"file '{x}'\n" for x in f))
P
ffmpeg -v error -y -f concat -i list.txt -i ${NARRATION_MIX:-a.wav} -map 0:v -map 1:a -c:v libx264 -preset veryfast -crf 21 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT"
ffprobe -v error -show_entries stream=codec_name,duration -show_entries format=size -of default=nw=1 "$OUT"
