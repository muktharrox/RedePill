#!/bin/bash
# Gera UMA imagem de conceito do site pelo Gemini 4 Neon (high).
# Uso: bash gerar.sh <id> [tentativa]      ex.: bash gerar.sh 01-topo t2
# Entrada: prompts/<id>.txt (linha 1: formato, ex. "paisagem 16:9"; resto: prompt) e estilo.txt (bloco comum).
# Para usar outro bloco de estilo, a linha 1 vira "formato|arquivo", ex. "retrato 3:4|estilo-recurso.txt".
# Saída: raw/<id>-<tentativa>.<ext>, logs/<id>-<tentativa>.log e logs/<id>-<tentativa>.prompt.txt
# O gerador do Neon só aceita proporção (1:1, 2:3, 3:2, 3:4, 4:3, 9:16, 16:9) e entrega 1376x768 em 16:9.
# Não existe opção de resolução: o 4K sai do ampliar.py, como imagem ampliada.
ID="$1"; T="${2:-t1}"
DIR=/c/Projetos/RedePill/layout/site-conceito
BRAIN=$HOME/.gemini/antigravity-cli/brain
[ -f "$DIR/prompts/$ID.txt" ] || { echo "ERRO: não existe prompts/$ID.txt"; exit 1; }
mkdir -p "$DIR/raw" "$DIR/logs" "$DIR/escolhidas" "$DIR/4k"
L1=$(head -1 "$DIR/prompts/$ID.txt" | tr -d '\r')
FORMATO="${L1%%|*}"
EST="estilo.txt"; [[ "$L1" == *"|"* ]] && EST="${L1#*|}"
[ -f "$DIR/$EST" ] || { echo "ERRO: não existe $EST"; exit 1; }
PROMPT=$(tail -n +2 "$DIR/prompts/$ID.txt" | tr -d '\r' | tr '\n' ' ')
ESTILO=$(tr -d '\r' < "$DIR/$EST" | tr '\n' ' ')
name="sc_${ID//-/_}_$T"
m=$(mktemp)
echo "[$(date +%H:%M:%S)] neon $ID $T"
MSYS_NO_PATHCONV=1 "$HOME/.gemini/bin/agy.exe" --model gemini-4-neon-high --output-format text --print-timeout 900s \
  -p "Use o subagente image-generator (invoke_subagent) para criar EXATAMENTE UMA imagem, em formato $FORMATO. Nomeie a imagem '$name'. NÃO use terminal, NÃO use o MCP flow e NÃO tente salvar, mover ou copiar arquivos. Confira as letras em português, uma a uma, contra o prompt; se houver palavra errada, texto inventado ou layout diferente do pedido, gere uma segunda versão com o nome '${name}_v2'. Depois diga em uma linha o que ficou bom e o que ficou errado. PROMPT: $PROMPT $ESTILO" \
  < /dev/null > "$DIR/logs/$ID-$T.log" 2>&1
n=$(find "$BRAIN" -maxdepth 2 -name "${name}*" -newer "$m" -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' -o -iname '*.webp' \) -printf '%T@ %p\n' 2>/dev/null | sort -n | tail -1 | cut -d' ' -f2-)
rm -f "$m"
if [ -n "$n" ]; then
  out="$DIR/raw/$ID-$T.${n##*.}"
  cp "$n" "$out"
  printf '%s\n\n%s\n\n%s\n' "$FORMATO" "$PROMPT" "$ESTILO" > "$DIR/logs/$ID-$T.prompt.txt"
  python -c "from PIL import Image; import sys; im=Image.open(sys.argv[1]); print('  ok', sys.argv[1], str(im.size[0])+'x'+str(im.size[1]))" "$out"
else
  echo "  FALHOU $ID $T (veja logs/$ID-$T.log)"
  exit 2
fi
