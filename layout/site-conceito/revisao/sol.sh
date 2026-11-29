#!/bin/bash
# Gera UMA imagem de avaliação pelo Codex, modelo GPT-6.2-Sol (ferramenta de imagem embutida).
# Uso (da raiz do repositório): bash layout/site-conceito/revisao/sol.sh <secao 1-8> <A|B> [tentativa]
# Entrada: secao-N/img-<A|B>.prompt.txt
#   linha 1: tamanho (1536x1024 = paisagem, 1024x1536 = retrato). O máximo do gerador é 1536 px.
#   linha 2: imagens de referência, separadas por | (caminhos a partir da raiz do repositório)
#   linha 3 em diante: o pedido detalhado
# O bloco comum de estilo vem de estilo-avaliacao.txt.
# Saída: secao-N/img-<A|B>-<tentativa>.png, mais .txt (resposta do Sol) e .log (registro).
N="$1"; L="$2"; T="${3:-t1}"
cd /c/Projetos/RedePill || exit 1
R=layout/site-conceito/revisao
P="$R/secao-$N/img-$L.prompt.txt"
[ -f "$P" ] || { echo "ERRO: não existe $P"; exit 1; }
CX=$(ls -d /c/Users/user/.vscode/extensions/openai.chatgpt-*-win32-x64 2>/dev/null | sort | tail -1)/bin/windows-x86_64/codex.exe
[ -x "$CX" ] || { echo "ERRO: codex.exe não encontrado"; exit 1; }
TAM=$(sed -n 1p "$P" | tr -d '\r')
REFS=$(sed -n 2p "$P" | tr -d '\r')
ORI="landscape 3:2"; [ "$TAM" = "1024x1536" ] && ORI="portrait 2:3"
OUT="$R/secao-$N/img-$L-$T.png"
OUTWIN="C:\\Projetos\\RedePill\\layout\\site-conceito\\revisao\\secao-$N\\img-$L-$T.png"
IMGS=()
IFS='|' read -ra AR <<< "$REFS"
for i in "${AR[@]}"; do
  [ -z "$i" ] && continue
  [ -f "$i" ] || { echo "ERRO: referência não existe: $i"; exit 1; }
  IMGS+=(-i "$i")
done
TMP=$(mktemp)
{
  echo "Use your image generation tool to generate exactly ONE image, $ORI at $TAM pixels, following the BRIEF and the STYLE below exactly. Do not shorten, summarise or reinterpret them."
  echo "The attached images are references: they show the look of the capsule terrarium object and of the existing concept. Keep that 3D look and quality, but follow the NEW layout, colours and texts described in the BRIEF."
  echo "After generating, copy the resulting PNG to this exact path: $OUTWIN"
  echo "Do not create, edit or delete any other file. Do not run git commands. Generate only one image."
  echo "Then reply in Portuguese with two lines: what came out right, and what came out wrong (wrong letters, missing texts, layout differences)."
  echo
  echo "BRIEF:"
  tail -n +3 "$P" | tr -d '\r'
  echo
  echo "STYLE:"
  tr -d '\r' < "$R/estilo-avaliacao.txt"
} > "$TMP"
rm -f "$OUT"
m=$(mktemp)
echo "[$(date +%H:%M:%S)] sol secao-$N img-$L $T"
"$CX" exec -C /c/Projetos/RedePill --skip-git-repo-check -m gpt-6.2-sol -s workspace-write \
  --add-dir "$HOME/.codex/generated_images" "${IMGS[@]}" -o "${OUT%.png}.txt" - < "$TMP" > "${OUT%.png}.log" 2>&1
rc=$?
if [ ! -f "$OUT" ]; then
  SID=$(grep -m1 -i '^session id:' "${OUT%.png}.log" | awk '{print $3}')
  f=""
  [ -n "$SID" ] && [ -d "$HOME/.codex/generated_images/$SID" ] && f=$(ls -t "$HOME/.codex/generated_images/$SID"/*.png 2>/dev/null | head -1)
  [ -n "$f" ] && cp "$f" "$OUT" && echo "  (copiada da sessão do Codex)"
fi
rm -f "$TMP" "$m"
if [ -f "$OUT" ]; then
  python -c "from PIL import Image; import sys; im=Image.open(sys.argv[1]); print('  ok', sys.argv[1], str(im.size[0])+'x'+str(im.size[1]))" "$OUT"
  echo "[$(date +%H:%M:%S)] fim secao-$N img-$L (exit $rc)"
else
  echo "  FALHOU secao-$N img-$L $T (exit $rc; veja ${OUT%.png}.log)"; tail -5 "${OUT%.png}.log"
  exit 2
fi
