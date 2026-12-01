#!/bin/bash
# dev_build.sh OUT [ASSET_DIR]  - assemble the page from source/ plus the three .b64 assets
S=/mnt/user-data/outputs/source
A=${2:-/tmp/claude-0/-home-claude/96ddca0a-33c1-5488-89c0-e470791e6f8c/scratchpad/w}
cd "$A" && cp $S/head.html $S/app.js $S/extras.js $S/fonts.json $S/fontcat.txt . && python3 $S/build.py "$1" >/dev/null && echo "built $1"
