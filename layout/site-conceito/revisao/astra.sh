#!/bin/bash
# Chama o GPT-6.2-Astra (esforço high) pelo Codex, em modo só leitura.
# Uso (da raiz do repositório): bash layout/site-conceito/revisao/astra.sh <arquivo-prompt> <arquivo-saida.md> [imagem ...]
# O prompt vai pelo stdin (obrigatório quando há imagem). A resposta final fica no arquivo de saída.
# O registro completo fica ao lado, com a extensão .log.
P="$1"; O="$2"; shift 2
cd /c/Projetos/RedePill || exit 1
CX=$(ls -d /c/Users/user/.vscode/extensions/openai.chatgpt-*-win32-x64 2>/dev/null | sort | tail -1)/bin/windows-x86_64/codex.exe
[ -x "$CX" ] || { echo "ERRO: codex.exe não encontrado"; exit 1; }
[ -f "$P" ] || { echo "ERRO: prompt não existe: $P"; exit 1; }
IMGS=()
for i in "$@"; do
  [ -f "$i" ] || { echo "ERRO: imagem não existe: $i"; exit 1; }
  IMGS+=(-i "$i")
done
rm -f "$O"
"$CX" exec -C /c/Projetos/RedePill -m gpt-6.2-astra -c 'model_reasoning_effort="high"' -s read-only --ephemeral "${IMGS[@]}" -o "$O" - < "$P" > "${O%.md}.log" 2>&1
rc=$?
n=0; [ -f "$O" ] && n=$(wc -c < "$O")
echo "astra exit=$rc bytes=$n saida=$O"
if [ "$rc" -ne 0 ] || [ "$n" -lt 400 ]; then
  echo "FALHOU: veja ${O%.md}.log"; tail -8 "${O%.md}.log"
  exit 2
fi
