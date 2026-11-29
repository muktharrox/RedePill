#!/bin/bash
# Chama o Gemini 4 Carbon (high) ou o Gemini 4 Neon (high) pelo CLI do Antigravity, em modo plan (só leitura).
# Uso (da raiz do repositório): bash layout/site-conceito/revisao/gemini.sh <carbon|neon> <arquivo-prompt> <arquivo-saida.md>
# Regras do prompt: listar o caminho de cada arquivo a ler, proibir terminal e listagem de pastas,
# proibir criar ou editar arquivos, e não usar aspas duplas.
# A resposta é gravada aos poucos: só leia o arquivo de saída depois que este script terminar.
M="$1"; P="$2"; O="$3"
case "$M" in
  carbon) MODEL=gemini-4-carbon-high ;;
  neon)   MODEL=gemini-4-neon-high ;;
  *) echo "ERRO: modelo deve ser carbon ou neon"; exit 1 ;;
esac
cd /c/Projetos/RedePill || exit 1
[ -f "$P" ] || { echo "ERRO: prompt não existe: $P"; exit 1; }
rm -f "$O"
MSYS_NO_PATHCONV=1 /c/Users/user/.gemini/bin/agy.exe --model "$MODEL" --mode plan --print-timeout 1800s \
  -p "$(cat "$P")" < /dev/null > "$O" 2> "${O%.md}.err"
rc=$?
n=0; [ -f "$O" ] && n=$(wc -c < "$O")
echo "gemini $M exit=$rc bytes=$n saida=$O"
if [ "$n" -lt 400 ]; then
  echo "FALHOU (saída vazia ou curta): veja ${O%.md}.err"; tail -8 "${O%.md}.err"
  exit 2
fi
