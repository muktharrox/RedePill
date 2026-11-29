#!/bin/bash
# Gera as telas de site 3D pelo Codex (uma por chamada) e amplia para 4K.
# Uso: bash layout/site-3d/gen.sh            (gera as que faltam)
#      bash layout/site-3d/gen.sh 03-hero-ela,07-preco   (refaz só essas)
CODEX=$(ls -d /c/Users/user/.vscode/extensions/openai.chatgpt-*-win32-x64 | sort | tail -1)/bin/windows-x86_64/codex.exe
DIR=/c/Projetos/RedePill/layout/site-3d
GEN=$HOME/.codex/generated_images
ONLY="$1"
STYLE="Style: disruptive, award-winning website design with high-end 3D rendering: glossy clay-like 3D objects with soft global illumination, depth, floating elements and soft shadows, mixed with flat UI text. Bold, colourful, friendly Brazilian fitness-feed brand, popular and accessible, clearly NOT luxury, not a spa. Pixel-sharp UI, all Portuguese text rendered exactly as written with correct accents, short text only, no lorem ipsum, no other words, no invented logos. No pills, capsules, tablets, syringes, injection pens, vials or medicine boxes. No shirtless bodies, no flexed muscles, no before-and-after. No doctor faces."
while IFS=$'\t' read -r id prompt; do
  [ -z "$id" ] && continue
  [ -n "$ONLY" ] && [[ ",$ONLY," != *",$id,"* ]] && continue
  [ -z "$ONLY" ] && [ -f "$DIR/raw/$id.png" ] && continue
  echo "[$(date +%H:%M:%S)] gerando $id"
  marker=$(mktemp)
  "$CODEX" exec -c model_reasoning_effort=medium -C /c/Projetos/RedePill --skip-git-repo-check -s workspace-write --add-dir "$GEN" \
    "Use your image generation tool to create exactly ONE landscape image at 1536x1024. Do not write code. After generating, copy the PNG to layout/site-3d/raw/$id.png. Image prompt: $prompt $STYLE" < /dev/null > "$DIR/logs/$id.log" 2>&1
  if [ ! -f "$DIR/raw/$id.png" ] || [ "$DIR/raw/$id.png" -ot "$marker" ]; then
    newest=$(find "$GEN" -name '*.png' -newer "$marker" -printf '%T@ %p\n' 2>/dev/null | sort -n | tail -1 | cut -d' ' -f2-)
    [ -n "$newest" ] && cp "$newest" "$DIR/raw/$id.png"
  fi
  rm -f "$marker"
  if [ -f "$DIR/raw/$id.png" ]; then
    python "$DIR/upscale.py" "$DIR/raw/$id.png" "$DIR/$id-4k.png" && echo "  ok $id"
  else
    echo "  FALHOU $id"
  fi
done < "$DIR/prompts.tsv"
echo FIM
