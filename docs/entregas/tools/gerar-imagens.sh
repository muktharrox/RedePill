#!/bin/bash
# Gera as imagens dos PDFs pelo Gemini 4 Neon (subagente image-generator do Antigravity).
# Uso: bash gerar-imagens.sh [id1,id2]   (sem argumento: gera as que faltam)
ONLY="$1"
DIR=/c/Projetos/RedePill/docs/entregas
BRAIN=$HOME/.gemini/antigravity-cli/brain
STYLE="Style: premium editorial still-life photography, 2026 art direction, medium format camera, razor-sharp macro detail, hard directional light with long crisp shadows, cool pale blue-gray seamless background, saturated medicine-box red as the only strong color unless stated otherwise, deep blue-black shadows, minimal composition, generous clean negative space. No text, no letters, no numbers, no logos, no brand names, no labels, no people, no hands, no syringes, no needles, no injection pens."
while IFS=$'\t' read -r id formato prompt; do
  [ -z "$id" ] && continue
  [ -n "$ONLY" ] && [[ ",$ONLY," != *",$id,"* ]] && continue
  [ -z "$ONLY" ] && ls "$DIR/assets/img/$id".* >/dev/null 2>&1 && continue
  m=$(mktemp); name="rp_${id//-/_}"
  echo "[$(date +%H:%M:%S)] neon $id"
  ~/.gemini/bin/agy.exe --model gemini-4-neon-high --output-format text -p "Use o subagente image-generator (invoke_subagent) para criar EXATAMENTE UMA imagem, em formato $formato, na maior resolução disponível, com o prompt abaixo. Nomeie a imagem '$name'. NÃO use terminal, NÃO use o MCP flow e NÃO tente salvar, mover ou copiar arquivos. Confira se a imagem saiu sem nenhum texto, letra ou logotipo e com a contagem de objetos pedida; se houver erro grave, gere uma segunda versão com o nome '${name}_v2'. Depois diga em uma linha o que ficou bom e o que ficou errado. PROMPT: $prompt $STYLE" < /dev/null > "$DIR/tools/logs/neon-$id.log" 2>&1
  n=$(find "$BRAIN" -maxdepth 2 -name "${name}*" -newer "$m" -type f \( -iname '*.jpg' -o -iname '*.png' -o -iname '*.webp' \) -printf '%T@ %p\n' | sort -n | tail -1 | cut -d' ' -f2-)
  if [ -n "$n" ]; then cp "$n" "$DIR/assets/img/$id.${n##*.}"; printf '{"modelo":"gemini-4-neon-high (subagente image-generator)","formato":"%s","prompt":"%s"}\n' "$formato" "${prompt//\"/\\\"} $STYLE" > "$DIR/assets/img/$id.prompt.json"; echo "  ok $id"; else echo "  FALHOU $id"; fi
  rm -f "$m"
done < "$DIR/tools/prompts.tsv"
echo FIM
