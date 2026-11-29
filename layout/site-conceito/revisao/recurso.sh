#!/bin/bash
# Gera UM recurso de imagem pelo Codex, modelo GPT-6.2-Sol (ferramenta de imagem embutida).
# Uso (da raiz do repositório): bash layout/site-conceito/revisao/recurso.sh <pedido.txt> <saida.png>
# O arquivo do pedido:
#   linha 1: tamanho (1024x1024, 1536x1024 ou 1024x1536). O máximo do gerador é 1536 px.
#   linha 2: imagens de referência separadas por | (caminhos a partir da raiz do repositório). Pode ficar vazia.
#   linha 3 em diante: o pedido, em inglês, com o estilo incluído.
# Saída: a imagem PNG, mais <saida>.txt (resposta do Sol) e <saida>.log (registro).
P="$1"; OUT="$2"
cd /c/Projetos/RedePill || exit 1
[ -f "$P" ] || { echo "ERRO: não existe $P"; exit 1; }
[ -n "$OUT" ] || { echo "ERRO: informe o arquivo de saída"; exit 1; }
case "$OUT" in layout/site-conceito/*) ;; *) echo "ERRO: a saída precisa ficar em layout/site-conceito/"; exit 1 ;; esac
mkdir -p "$(dirname "$OUT")"
CX=$(ls -d /c/Users/user/.vscode/extensions/openai.chatgpt-*-win32-x64 2>/dev/null | sort | tail -1)/bin/windows-x86_64/codex.exe
[ -x "$CX" ] || { echo "ERRO: codex.exe não encontrado"; exit 1; }
TAM=$(sed -n 1p "$P" | tr -d '\r')
REFS=$(sed -n 2p "$P" | tr -d '\r')
case "$TAM" in
  1536x1024) ORI="landscape 3:2" ;;
  1024x1536) ORI="portrait 2:3" ;;
  1024x1024) ORI="square 1:1" ;;
  *) echo "ERRO: tamanho inválido na linha 1: $TAM"; exit 1 ;;
esac
OUTWIN="C:\\Projetos\\RedePill\\$(echo "$OUT" | sed 's#/#\\#g')"
IMGS=()
IFS='|' read -ra AR <<< "$REFS"
for i in "${AR[@]}"; do
  [ -z "$i" ] && continue
  [ -f "$i" ] || { echo "ERRO: referência não existe: $i"; exit 1; }
  IMGS+=(-i "$i")
done
TMP=$(mktemp)
{
  echo "Use your image generation tool to generate exactly ONE image, $ORI at $TAM pixels, following the BRIEF below exactly. Do not shorten, summarise or reinterpret it."
  [ ${#IMGS[@]} -gt 0 ] && echo "The attached images are references for the look of the objects. Keep that 3D look and quality, and follow the BRIEF for everything else."
  echo "After generating, copy the resulting PNG to this exact path: $OUTWIN"
  echo "Do not create, edit or delete any other file. Do not run git commands. Generate only one image."
  echo "Then reply in Portuguese with two lines: what came out right, and what came out wrong."
  echo
  echo "BRIEF:"
  tail -n +3 "$P" | tr -d '\r'
} > "$TMP"
rm -f "$OUT"
BASE="${OUT%.*}"
echo "[$(date +%H:%M:%S)] recurso $OUT"
if [ ${#IMGS[@]} -gt 0 ]; then
  "$CX" exec -C /c/Projetos/RedePill --skip-git-repo-check -m gpt-6.2-sol -s workspace-write \
    --add-dir "$HOME/.codex/generated_images" "${IMGS[@]}" -o "$BASE.txt" - < "$TMP" > "$BASE.log" 2>&1
else
  "$CX" exec -C /c/Projetos/RedePill --skip-git-repo-check -m gpt-6.2-sol -s workspace-write \
    --add-dir "$HOME/.codex/generated_images" -o "$BASE.txt" - < "$TMP" > "$BASE.log" 2>&1
fi
rc=$?
if [ ! -f "$OUT" ]; then
  SID=$(grep -m1 -i '^session id:' "$BASE.log" | awk '{print $3}')
  f=""
  [ -n "$SID" ] && [ -d "$HOME/.codex/generated_images/$SID" ] && f=$(ls -t "$HOME/.codex/generated_images/$SID"/*.png 2>/dev/null | head -1)
  [ -n "$f" ] && cp "$f" "$OUT" && echo "  (copiada da sessão do Codex)"
fi
rm -f "$TMP"
if [ -f "$OUT" ]; then
  python -c "from PIL import Image; import sys; im=Image.open(sys.argv[1]); print('  ok', sys.argv[1], str(im.size[0])+'x'+str(im.size[1]), im.mode)" "$OUT"
  echo "[$(date +%H:%M:%S)] fim (exit $rc)"
else
  echo "  FALHOU (exit $rc; veja $BASE.log)"; tail -5 "$BASE.log"
  exit 2
fi
