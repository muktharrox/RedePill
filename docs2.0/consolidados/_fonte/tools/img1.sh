#!/bin/bash
# Gera UMA imagem pelo Codex (ferramenta de imagem embutida, modelo gpt-6.2-sol). Uso: bash img1.sh <id>
# Lê a linha do id em prompts.tsv (id, formato, brilho, cena) e o estilo comum em estilo-imagem.txt.
# Saída: img/bruta/<id>.png, <id>.log, <id>.txt (resposta do Codex) e <id>.prompt.json (registro do pedido).
ID="$1"
cd /c/Projetos/RedePill || exit 1
F=docs2.0/consolidados/_fonte
LINHA=$(grep -P "^$ID\t" "$F/tools/prompts.tsv") || { echo "ERRO: id $ID não está em prompts.tsv"; exit 1; }
FORMATO=$(echo "$LINHA" | cut -f2); BRILHO=$(echo "$LINHA" | cut -f3); CENA=$(echo "$LINHA" | cut -f4)
CX=$(ls -d /c/Users/user/.vscode/extensions/openai.chatgpt-*-win32-x64 2>/dev/null | sort | tail -1)/bin/windows-x86_64/codex.exe
[ -x "$CX" ] || { echo "ERRO: codex.exe não encontrado"; exit 1; }
REF=layout/site-conceito/escolhidas/r-capsula-escuro.jpg
if [ "$FORMATO" = retrato ]; then
  TAM=1024x1536; ORI="portrait 2:3"
  COMP="COMPOSITION: portrait 2:3. The capsules stand in the LOWER 55 percent of the frame, fully visible, with empty margin at the left, right and bottom. The UPPER 45 percent of the frame is completely empty dark background, reserved for a title. Nothing is cropped."
else
  TAM=1536x1024; ORI="landscape 3:2"
  COMP="COMPOSITION: landscape 3:2. The capsule (or capsules) stand perfectly upright, centred, fully visible, with wide empty dark margin on all four sides. The capsule height is about 78 percent of the image height. Nothing is cropped."
fi
OUT="$F/img/bruta/$ID.png"
OUTWIN="C:\\Projetos\\RedePill\\docs2.0\\consolidados\\_fonte\\img\\bruta\\$ID.png"
TMP=$(mktemp)
{
  echo "Use your image generation tool to generate exactly ONE image, $ORI at $TAM pixels, following the SCENE, COMPOSITION and STYLE below exactly. Do not shorten, summarise or reinterpret them."
  echo "The attached image is a reference for the look of the capsule terrarium object and for the dark background. Keep that exact 3D look and quality."
  echo "After generating, copy the resulting PNG to this exact path: $OUTWIN"
  echo "Do not create, edit or delete any other file. Do not run git commands. Generate only one image."
  echo "Then reply in Portuguese with two lines: what came out right, and what came out wrong."
  echo
  echo "SCENE (the miniature world inside the glass dome): $CENA"
  echo
  echo "$COMP"
  echo
  sed "s/__GLOW__/$BRILHO/" "$F/tools/estilo-imagem.txt"
} > "$TMP"
rm -f "$OUT"
echo "[$(date +%H:%M:%S)] inicio $ID"
"$CX" exec -C /c/Projetos/RedePill --skip-git-repo-check -m gpt-6.2-sol -s workspace-write \
  --add-dir "$HOME/.codex/generated_images" -i "$REF" -o "${OUT%.png}.txt" - < "$TMP" > "${OUT%.png}.log" 2>&1
rc=$?
if [ ! -f "$OUT" ]; then
  SID=$(grep -m1 -i '^session id:' "${OUT%.png}.log" | awk '{print $3}')
  f=""
  [ -n "$SID" ] && [ -d "$HOME/.codex/generated_images/$SID" ] && f=$(ls -t "$HOME/.codex/generated_images/$SID"/*.png 2>/dev/null | head -1)
  [ -n "$f" ] && cp "$f" "$OUT" && echo "  (copiada da sessão do Codex)"
fi
if [ -f "$OUT" ]; then
  python -X utf8 -c "
import json,sys
from PIL import Image
im=Image.open(sys.argv[1]); p=open(sys.argv[2],encoding='utf-8').read()
json.dump({'modelo':'gpt-6.2-sol (Codex, ferramenta de imagem)','tamanho':f'{im.size[0]}x{im.size[1]}','referencia':sys.argv[3],'pedido':p}, open(sys.argv[1][:-4]+'.prompt.json','w',encoding='utf-8'), ensure_ascii=False, indent=1)
print('  ok', sys.argv[1], f'{im.size[0]}x{im.size[1]}')" "$OUT" "$TMP" "$REF"
  echo "[$(date +%H:%M:%S)] fim $ID (exit $rc)"
else
  echo "  FALHOU $ID (exit $rc)"; tail -4 "${OUT%.png}.log"
fi
rm -f "$TMP"
