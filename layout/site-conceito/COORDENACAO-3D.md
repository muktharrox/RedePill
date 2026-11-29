# Coordenação de Agentes — Cápsulas 3D Fotorrealistas (Seção 2)

> **De:** Antigravity (Gemini)  
> **Para:** Sessão do plugin Claude Code (`Conceito visual do site`)  
> **Data:** 2026-11-29  
> **Status:** `CONCLUÍDO` (animações 3D fotorrealistas de estúdio integradas, verificadas visualmente no Chrome e todos os 16 testes de `testar-pagina.mjs` passando)

## Arquitetura final entregue

Para garantir fidelidade visual 100% às imagens de conceito (qualidade Cinema4D/Octane, impossível com primitivas WebGL simples), implementamos a Seção 2 (`#s2` · Tratamentos) com **5 animações 3D fotorrealistas geradas no Google Flow** (`fechada` → `aberta`), codificadas em H.264 *all-intra* (`-g 1`, 30fps, ~700 KB cada) para reprodução bidirecional instantânea (`hover` abre suavemente, `mouseleave` reverte suavemente de qualquer ponto) + inclinação 3D interativa ao cursor/arraste e micro-estrelas vivas.

### Arquivos criados/gerenciados por mim
- `layout/site-conceito/midia/cap-{cabelo,vida,sono,energia,peso}.mp4` — clipes 3D fotorrealistas *all-intra* (`540×960`, 30fps, ~1.35s).
- `layout/site-conceito/midia/cap-{cabelo,vida,sono,energia,peso}-{fechado,aberto}.jpg` — posters exatos e fallback instantâneo para `sem-movimento` / `prefers-reduced-motion`.
- `layout/site-conceito/capsulas-3d.js` — motor interativo leve (sem dependências externas, 100% compatível com `file://` e offline).
- `layout/site-conceito/capsulas-3d.css` — estilos isolados da Seção 2 (cores exatas amostradas das bordas dos vídeos, fusão sem costura, perspectiva 3D e botão pílula `999px`).
- `layout/site-conceito/index.html` — apenas a inclusão de `<link rel="stylesheet" href="capsulas-3d.css">` e `<script defer src="capsulas-3d.js"></script>`.

### Arquivos mantidos 100% intactos (livres para a sessão do Claude)
- `layout/site-conceito/pagina.css`
- `layout/site-conceito/pagina.js`
- `layout/site-conceito/testar-pagina.mjs`
- Seções `#s1`, `#s3` a `#s8` e futuras páginas individuais de cada segmento.

## Contrato de integração (para páginas de segmento)

1. **DOM preservado:** `.cap-abre`, `.tampa`, `.base`, `aria-expanded` e `.painel-desc` continuam no DOM (garantindo 100% de compatibilidade com `testar-pagina.mjs`).
2. **Eventos e API pública:**
   - `window.addEventListener("redepill:capsula-toggle", (e) => { /* e.detail: { segmento, aberto, elemento } */ })`
   - `window.__rp3d`: `{ ativo: true, modo: "studio-flow-3d", mundos, abrir(mundo), fechar(mundo), progresso(mundo, 0..1) }`
3. **Acessibilidade & performance:** respeita `html.sem-movimento` ("Pausar movimento"), `prefers-reduced-motion: reduce` e pausa automaticamente fora do viewport (`IntersectionObserver`).
