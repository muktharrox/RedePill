#!/bin/bash
# Gera o PDF de uma edição a partir do HTML. Uso: bash gerar-pdf.sh ceo|cto [revisar]
ED="$1"; REV="$2"
DIR=/c/Projetos/RedePill/docs/entregas
CHROME="/c/Program Files/Google/Chrome/Application/chrome.exe"
PERFIL="$TEMP/redepill-pdf-$ED"
case "$ED" in ceo) NOME=RedePill-Check-up-CEO ;; cto) NOME=RedePill-Check-up-CTO ;; *) echo "use ceo ou cto"; exit 1 ;; esac
URL="file:///C:/Projetos/RedePill/docs/entregas/$ED.html"; SAIDA="$DIR/$NOME.pdf"
[ "$REV" = revisar ] && { URL="$URL?revisar=1"; SAIDA="$DIR/tools/logs/$NOME-revisao.pdf"; }
"$CHROME" --headless=new --disable-gpu --no-first-run --user-data-dir="$(cygpath -w "$PERFIL")" --no-pdf-header-footer --virtual-time-budget=15000 --print-to-pdf="$(cygpath -w "$SAIDA")" "$URL" > "$DIR/tools/logs/pdf-$ED.log" 2>&1
ls -la "$SAIDA" | awk '{print $5, $NF}'
