#!/bin/bash
# Captura páginas de uma edição como PNG para revisão. Uso: bash ver.sh ceo 1 2 3
ED="$1"; shift
DIR=/c/Projetos/RedePill/docs/entregas
CHROME="/c/Program Files/Google/Chrome/Application/chrome.exe"
PERFIL="$TEMP/redepill-ver-$ED"
mkdir -p "$DIR/tools/logs/ver"
for n in "$@"; do
  out="$DIR/tools/logs/ver/$ED-$(printf %02d "$n").png"
  "$CHROME" --headless=new --disable-gpu --no-first-run --hide-scrollbars --user-data-dir="$(cygpath -w "$PERFIL")" --window-size=794,1123 --force-device-scale-factor=1.6 --virtual-time-budget=12000 --screenshot="$(cygpath -w "$out")" "file:///C:/Projetos/RedePill/docs/entregas/$ED.html?pg=$n&revisar=1" > /dev/null 2>&1
  echo "$out"
done
