#!/bin/bash
# Gera UM recurso de imagem pelo Gemini 4 Neon (high), no CLI do Antigravity.
# Uso (da raiz do repositório): bash layout/site-conceito/revisao/recurso-neon.sh <pedido.txt> <saida.jpg>
# O arquivo do pedido:
#   linha 1: formato, com a proporção. Valores aceitos pelo gerador: "quadrado 1:1", "paisagem 3:2",
#            "paisagem 4:3", "paisagem 16:9", "retrato 2:3", "retrato 3:4", "retrato 9:16".
#            Não existe opção de tamanho em pixels: 16:9 sai em 1376x768 e 3:4 em 896x1200.
#   linha 2: deixe vazia (o Neon não recebe imagem de referência por este script).
#   linha 3 em diante: o pedido, em inglês, com o estilo incluído. Evite aspas duplas.
# Saída: a imagem (a extensão real pode ser .jpg ou .png: o script grava com a extensão que o Neon entregar
#        e imprime o caminho final), mais <saida>.log.
P="$1"; OUT="$2"
cd /c/Projetos/RedePill || exit 1
[ -f "$P" ] || { echo "ERRO: não existe $P"; exit 1; }
[ -n "$OUT" ] || { echo "ERRO: informe o arquivo de saída"; exit 1; }
case "$OUT" in layout/site-conceito/*) ;; *) echo "ERRO: a saída precisa ficar em layout/site-conceito/"; exit 1 ;; esac
mkdir -p "$(dirname "$OUT")"
BRAIN=$HOME/.gemini/antigravity-cli/brain
FORMATO=$(sed -n 1p "$P" | tr -d '\r')
PROMPT=$(tail -n +3 "$P" | tr -d '\r' | tr '\n' ' ' | tr '"' "'")
BASE="${OUT%.*}"
name="rp_$(basename "$BASE" | tr -c 'A-Za-z0-9\n' '_')_$(date +%s)_$RANDOM"
m=$(mktemp)
echo "[$(date +%H:%M:%S)] neon $OUT ($FORMATO)"
MSYS_NO_PATHCONV=1 "$HOME/.gemini/bin/agy.exe" --model gemini-4-neon-high --output-format text --print-timeout 900s \
  -p "Use o subagente image-generator (invoke_subagent) para criar EXATAMENTE UMA imagem, em formato $FORMATO. Nomeie a imagem '$name'. NÃO use terminal, NÃO use o MCP flow e NÃO tente salvar, mover ou copiar arquivos. Depois diga em uma linha o que ficou bom e o que ficou errado. PROMPT: $PROMPT" \
  < /dev/null > "$BASE.log" 2>&1
n=$(find "$BRAIN" -maxdepth 2 -name "${name}*" -newer "$m" -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' -o -iname '*.webp' \) -printf '%T@ %p\n' 2>/dev/null | sort -n | tail -1 | cut -d' ' -f2-)
rm -f "$m"
if [ -n "$n" ]; then
  FIM="$BASE.${n##*.}"
  cp "$n" "$FIM"
  python -c "from PIL import Image; import sys; im=Image.open(sys.argv[1]); print('  ok', sys.argv[1], str(im.size[0])+'x'+str(im.size[1]), im.mode)" "$FIM"
  echo "[$(date +%H:%M:%S)] fim"
else
  echo "  FALHOU (veja $BASE.log)"; tail -5 "$BASE.log"
  exit 2
fi
