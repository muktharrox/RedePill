#!/bin/bash
# Gera os 10 conceitos de site pelo Codex ou pelo Neon, uma imagem por chamada.
# Uso: bash gen.sh codex [id1,id2]   |   bash gen.sh neon [id1,id2]
ENGINE="$1"; ONLY="$2"
DIR=/c/Projetos/RedePill/layout/conceitos-v2
CODEX=$(ls -d /c/Users/user/.vscode/extensions/openai.chatgpt-*-win32-x64 | sort | tail -1)/bin/windows-x86_64/codex.exe
GEN=$HOME/.codex/generated_images
BRAIN=$HOME/.gemini/antigravity-cli/brain
STYLE="Style: modern, relaxed and premium wellness website, intuitive UI/UX with clear hierarchy and generous whitespace, refined typography, soft natural light, real Brazilian people aged 35 to 55 looking healthy, happy and at ease. About life improvement and well-being. Not a gym-bro look, not a cold hospital, no stock-photo doctors. Desktop homepage, landscape 16:9, full browser viewport, flat straight-on, no device, no hands. All Portuguese text rendered exactly as written with correct accents, short text only, no lorem ipsum, no other words, no invented logos. No labels or brand names on any bottle, no syringes, no needles, no injection pens. No shirtless bodies, no before-and-after."
while IFS=$'\t' read -r id prompt; do
  [ -z "$id" ] && continue
  [ -n "$ONLY" ] && [[ ",$ONLY," != *",$id,"* ]] && continue
  m=$(mktemp)
  echo "[$(date +%H:%M:%S)] $ENGINE $id"
  if [ "$ENGINE" = codex ]; then
    [ -z "$ONLY" ] && [ -f "$DIR/codex/$id.png" ] && { rm -f "$m"; continue; }
    "$CODEX" exec -c model_reasoning_effort=medium -C /c/Projetos/RedePill --skip-git-repo-check -s workspace-write --add-dir "$GEN" \
      "Use your image generation tool to create exactly ONE landscape image at 1536x1024. Do not write code. After generating, copy the PNG to layout/conceitos-v2/codex/$id.png. Image prompt: $prompt $STYLE" < /dev/null > "$DIR/logs/codex-$id.log" 2>&1
    if [ ! -f "$DIR/codex/$id.png" ] || [ "$DIR/codex/$id.png" -ot "$m" ]; then
      n=$(find "$GEN" -name '*.png' -newer "$m" -printf '%T@ %p\n' 2>/dev/null | sort -n | tail -1 | cut -d' ' -f2-)
      [ -n "$n" ] && cp "$n" "$DIR/codex/$id.png"
    fi
    [ -f "$DIR/codex/$id.png" ] && [ "$DIR/codex/$id.png" -nt "$m" ] && echo "  ok" || echo "  FALHOU"
  else
    [ -z "$ONLY" ] && ls "$DIR/neon/$id".* >/dev/null 2>&1 && { rm -f "$m"; continue; }
    name="c${id//-/_}"
    ~/.gemini/bin/agy.exe --model gemini-4-neon-high --output-format text -p "Use o subagente image-generator (invoke_subagent) para criar EXATAMENTE UMA imagem, em formato paisagem 16:9, com o prompt abaixo. Nomeie a imagem '$name'. NÃO use terminal, NÃO use o MCP flow e NÃO tente salvar, mover ou copiar arquivos. Confira as letras em português; se houver erro grave, gere uma segunda versão com o nome '${name}_v2'. Depois diga em uma linha o que ficou bom e o que ficou errado. PROMPT: $prompt $STYLE" < /dev/null > "$DIR/logs/neon-$id.log" 2>&1
    n=$(find "$BRAIN" -maxdepth 2 -name "${name}*" -newer "$m" -type f \( -iname '*.jpg' -o -iname '*.png' \) -printf '%T@ %p\n' | sort -n | tail -1 | cut -d' ' -f2-)
    [ -n "$n" ] && { cp "$n" "$DIR/neon/$id.${n##*.}"; echo "  ok"; } || echo "  FALHOU"
  fi
  rm -f "$m"
done < "$DIR/prompts.tsv"
echo FIM
