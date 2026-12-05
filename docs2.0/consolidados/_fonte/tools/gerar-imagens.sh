#!/bin/bash
# Gera as imagens que faltam (ou as pedidas), 5 chamadas do Codex por vez, uma imagem por chamada.
# Uso: bash gerar-imagens.sh            (todas as que ainda não existem em img/bruta)
#      bash gerar-imagens.sh v-01,m-03  (refaz só essas)
T=/c/Projetos/RedePill/docs2.0/consolidados/_fonte/tools
B=/c/Projetos/RedePill/docs2.0/consolidados/_fonte/img/bruta
if [ -n "$1" ]; then IDS=$(echo "$1" | tr ',' '\n'); else IDS=$(cut -f1 "$T/prompts.tsv" | while read -r id; do [ -f "$B/$id.png" ] || echo "$id"; done); fi
[ -z "$IDS" ] && { echo "nada a gerar"; exit 0; }
echo "$IDS" | xargs -P 5 -I{} bash "$T/img1.sh" {}
echo "FIM: $(ls "$B"/*.png 2>/dev/null | wc -l) imagens em img/bruta"
