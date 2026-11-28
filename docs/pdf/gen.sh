#!/bin/bash
CODEX=$(ls -d /c/Users/user/.vscode/extensions/openai.chatgpt-*-win32-x64 | sort | tail -1)/bin/windows-x86_64/codex.exe
OUT=/c/Projetos/RedePill/docs/pdf/img
GEN=$HOME/.codex/generated_images
ONLY="$1"
while IFS=$'\t' read -r id prompt; do
  [ -n "$ONLY" ] && [[ ",$ONLY," != *",$id,"* ]] && continue
  [ -z "$ONLY" ] && [ -f "$OUT/$id.png" ] && continue
  echo "[$(date +%H:%M:%S)] gerando $id"
  marker=$(mktemp); 
  "$CODEX" exec -C /c/Projetos/RedePill --skip-git-repo-check -s workspace-write --add-dir "$GEN" \
    "Use your image generation tool to create exactly ONE image. Do not write code. After generating, copy the PNG to docs/pdf/img/$id.png. Image prompt: $prompt" < /dev/null > "$OUT/$id.log" 2>&1
  if [ ! -f "$OUT/$id.png" ] || [ "$OUT/$id.png" -ot "$marker" ]; then
    newest=$(find "$GEN" -name '*.png' -newer "$marker" -printf '%T@ %p\n' 2>/dev/null | sort -n | tail -1 | cut -d' ' -f2-)
    [ -n "$newest" ] && cp "$newest" "$OUT/$id.png"
  fi
  [ -f "$OUT/$id.png" ] && echo "  ok $id" || echo "  FALHOU $id"
  rm -f "$marker"
done < /c/Projetos/RedePill/docs/pdf/prompts.tsv
echo FIM
