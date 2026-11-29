#!/bin/bash
# Gera os mockups de layout (landing page e sistema) pelo Gemini 4 Neon, uma imagem por chamada.
# Uso: bash gerar-imagens.sh [id1,id2]   (sem argumento: gera as que faltam)
# O arquivo prompts.txt tem uma linha por imagem: id|formato|prompt
ONLY="$1"
DIR=/c/Projetos/RedePill/docs/entregas/layout
BRAIN=$HOME/.gemini/antigravity-cli/brain
STYLE="Style: high-fidelity UI design mockup for RedePill, a Brazilian telemedicine subscription. Premium, sophisticated, calm and visibly high-tech, the level of a top product design studio in 2026. Design system: background cool mist white #F4F6F9; surfaces pure white with 1 pixel hairline borders #D9E0E8 and very soft shadows; text deep ink blue-black #0B1324; secondary text slate #4A5870; one brand accent, capsule red #D6181F, used sparingly for the primary button and small highlights. Typography: one refined modern grotesque sans-serif; medium-weight headlines of moderate size, never oversized; small uppercase labels with letter spacing; tabular numerals. Signature motif: a two-tone capsule shape, half red and half white, used for the logo mark, for pill-shaped buttons and for toggles. Cards with 10 pixel radius, buttons fully rounded. Precise grid, generous whitespace, compact elements, nothing oversized, thin line icons with one consistent stroke. NOT Material Design: no floating action button, no heavy drop shadows, no filled text fields with underline, no purple, no gradient text, no glassmorphism, no beige, no gold. Flat straight-on view of the interface filling the entire frame edge to edge: no device frame, no browser chrome, no hands, no perspective, no extra artboard around it. All Portuguese text rendered exactly as written with correct accents and correct spelling; short text only; no lorem ipsum; no other words; no invented logos. Any photo inside the layout shows ordinary Brazilian people aged 35 to 55 in soft cool daylight, calm and real. No medicine bottles with labels, no syringes, no needles, no injection pens, no white coats, no shirtless bodies, no before-and-after."
while IFS='|' read -r id formato prompt; do
  [ -z "$id" ] && continue
  [ -n "$ONLY" ] && [[ ",$ONLY," != *",$id,"* ]] && continue
  [ -z "$ONLY" ] && ls "$DIR/$id".* >/dev/null 2>&1 && continue
  m=$(mktemp); name="lay_${id//-/_}"
  echo "[$(date +%H:%M:%S)] neon $id"
  ~/.gemini/bin/agy.exe --model gemini-4-neon-high --output-format text -p "Use o subagente image-generator (invoke_subagent) para criar EXATAMENTE UMA imagem, em formato $formato, na maior resolução disponível, com o prompt abaixo. Nomeie a imagem '$name'. NÃO use terminal, NÃO use o MCP flow e NÃO tente salvar, mover ou copiar arquivos. Confira as letras em português, uma a uma, contra o prompt; se houver palavra errada, texto inventado ou layout diferente do pedido, gere uma segunda versão com o nome '${name}_v2'. Depois diga em uma linha o que ficou bom e o que ficou errado. PROMPT: $prompt $STYLE" < /dev/null > "$DIR/tools/logs/neon-$id.log" 2>&1
  n=$(find "$BRAIN" -maxdepth 2 -name "${name}*" -newer "$m" -type f \( -iname '*.jpg' -o -iname '*.png' -o -iname '*.webp' \) -printf '%T@ %p\n' | sort -n | tail -1 | cut -d' ' -f2-)
  if [ -n "$n" ]; then
    cp "$n" "$DIR/$id.${n##*.}"
    printf '%s\n\n%s\n' "$prompt" "$STYLE" > "$DIR/tools/logs/$id.prompt.txt"
    echo "  ok $id"
  else
    echo "  FALHOU $id"
  fi
  rm -f "$m"
done < "$DIR/tools/prompts.txt"
echo FIM
