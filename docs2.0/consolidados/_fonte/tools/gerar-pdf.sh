#!/bin/bash
# Gera o PDF de um consolidado. Uso: bash gerar-pdf.sh <vendas|marketing|produto|_teste>
# 1) monta o HTML com "00" no lugar dos números de página, imprime e lê no PDF em que página caiu cada destino;
# 2) monta de novo com os números reais, imprime e confere que nada mudou de lugar (repete uma vez se mudou);
# 3) grava os metadados e confere o arquivo final.
set -e
DOC="$1"
F=/c/Projetos/RedePill/docs2.0/consolidados/_fonte
T=$F/tools; LOG=$F/logs
case "$DOC" in vendas) NOME=RedePill-Consolidado-Vendas ;; marketing) NOME=RedePill-Consolidado-Marketing ;; produto) NOME=RedePill-Consolidado-Produto ;; _teste) NOME=_teste ;; *) echo "use vendas, marketing ou produto"; exit 1 ;; esac
FINAL=/c/Projetos/RedePill/docs2.0/consolidados/$NOME.pdf
[ "$DOC" = _teste ] && FINAL=$LOG/_teste.pdf
export NODE_PATH="$(npm root -g)"
W() { cygpath -w "$1"; }
mkdir -p "$LOG"
python -X utf8 "$T/ferramentas.py" imagens
rm -f "$T/paginas-$DOC.json"
echo "1/3 medindo páginas"
python -X utf8 "$T/montar.py" "$DOC" || true
node "$T/imprimir.js" "$(W "$F/$DOC.html")" "$(W "$LOG/$DOC-1.pdf")" > "$LOG/$DOC-imprimir-1.json"
python -X utf8 "$T/ferramentas.py" destinos "$(W "$LOG/$DOC-1.pdf")" "$(W "$T/paginas-$DOC.json")"
for volta in 1 2; do
  echo "2/3 com os números de página (volta $volta)"
  python -X utf8 "$T/montar.py" "$DOC" || true
  node "$T/imprimir.js" "$(W "$F/$DOC.html")" "$(W "$LOG/$DOC-2.pdf")" > "$LOG/$DOC-imprimir-2.json"
  python -X utf8 "$T/ferramentas.py" destinos "$(W "$LOG/$DOC-2.pdf")" "$(W "$LOG/paginas-$DOC-2.json")"
  if cmp -s "$T/paginas-$DOC.json" "$LOG/paginas-$DOC-2.json"; then echo "páginas estáveis"; break; fi
  echo "AVISO: as páginas mudaram; nova volta"
  cp "$LOG/paginas-$DOC-2.json" "$T/paginas-$DOC.json"
done
echo "3/3 metadados e conferência"
python -X utf8 "$T/ferramentas.py" meta "$(W "$LOG/$DOC-2.pdf")" "$(W "$FINAL")" "$DOC"
python -X utf8 "$T/ferramentas.py" conferir "$(W "$FINAL")"
python -X utf8 -c "
import json,sys
d=json.load(open(sys.argv[1],encoding='utf-8'))
print('  termos:',d.get('termos'),'· por capítulo:',d.get('termosPorCapitulo'),'· Archivo:',d.get('archivo'),'· imagens:',d.get('imagens'))
for k in ('semDefinicao','quebradas','largos','transborda','culpados','erros'):
    if d.get(k): print('  AVISO',k+':',d[k])
" "$(W "$LOG/$DOC-imprimir-2.json")"
