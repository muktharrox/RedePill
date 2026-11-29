#!/bin/bash
# Lista as páginas com conteúdo cortado. Uso: bash conferir.sh ceo|cto   (saída vazia entre aspas = nenhuma)
ED="$1"
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --no-first-run --user-data-dir="$(cygpath -w "$TEMP/redepill-dom-$ED")" --virtual-time-budget=12000 --dump-dom "file:///C:/Projetos/RedePill/docs/entregas/$ED.html?revisar=1" 2>/dev/null | grep -o 'data-cortadas="[^"]*"'
