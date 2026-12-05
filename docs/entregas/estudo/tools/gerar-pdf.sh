#!/bin/bash
# Gera docs/entregas/RedePill-Estudo-de-Referencias.pdf a partir dos capítulos em Markdown.
# Uso (de qualquer pasta): bash docs/entregas/estudo/tools/gerar-pdf.sh
# Passos: 1) monta o HTML com "00" no lugar dos números de página, imprime e lê no PDF em que página
#            caiu cada id com link (os destinos nomeados que o Chrome grava: #cap1, #c1-i01, #fontes...);
#         2) monta de novo com os números reais (sumário, índices, atalhos), imprime e confere que nada mudou de lugar;
#         3) grava os metadados (título, autor, assunto) e confere o arquivo.
# A impressão usa o Chrome sem interface pelo protocolo DevTools (tools/imprimir.mjs: Page.printToPDF,
# preferCSSPageSize, printBackground), com perfil temporário próprio, esperando document.fonts.ready e todas as imagens.
set -e
EST=/c/Projetos/RedePill/docs/entregas/estudo
T=$EST/tools
LOG=$EST/logs
FINAL=/c/Projetos/RedePill/docs/entregas/RedePill-Estudo-de-Referencias.pdf
mkdir -p "$LOG"
W() { cygpath -w "$1"; }

rm -f "$T/paginas.json"
echo "1/3 medindo páginas"
python "$T/montar.py"
node "$T/imprimir.mjs" "$(W "$LOG/passo1.pdf")" > "$LOG/imprimir-1.json"
python "$T/pdf.py" destinos "$(W "$LOG/passo1.pdf")" "$(W "$T/paginas.json")"

for volta in 1 2; do
  echo "2/3 com os números preenchidos (volta $volta)"
  python "$T/montar.py"
  node "$T/imprimir.mjs" "$(W "$LOG/passo2.pdf")" > "$LOG/imprimir-2.json"
  python "$T/pdf.py" destinos "$(W "$LOG/passo2.pdf")" "$(W "$LOG/paginas-2.json")"
  if python -c "import json,sys; a=json.load(open(sys.argv[1],encoding='utf-8')); b=json.load(open(sys.argv[2],encoding='utf-8')); sys.exit(0 if a==b else 1)" "$(W "$T/paginas.json")" "$(W "$LOG/paginas-2.json")"; then
    echo "páginas estáveis"; break
  fi
  echo "AVISO: as páginas mudaram; nova volta com a segunda medição"
  cp "$LOG/paginas-2.json" "$T/paginas.json"
done

echo "3/3 metadados e conferência"
python "$T/pdf.py" meta "$(W "$LOG/passo2.pdf")" "$(W "$FINAL")"
python "$T/pdf.py" conferir "$(W "$FINAL")"
