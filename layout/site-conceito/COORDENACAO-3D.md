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

## Alterações do Claude em 29/11/2026

Aplicação da proposta `revisao/secao-2/PROPOSTA.md`. O texto acima, do Antigravity, continua valendo como histórico.

**Carga e vídeo**
- Na carga, só imagens: `.tampa` (fechada) e `.base` (aberta), já no HTML de `secoes/s2.html`. Nenhum `<video>` na carga. As imagens `escolhidas/r-*.jpg` (2,07 MB) saíram da seção.
- Vídeo só para Cabelo, Vida sexual e Sono, só no computador (`min-width: 901px`, `hover: hover`, `pointer: fine`), com movimento ligado e sem economia de dados, quando o palco chega a 600 px da tela.
- Clipes novos, recodificados dos seus (sem gerar nada novo): `midia/s2-m1-abre.mp4`, `s2-m2-abre.mp4`, `s2-m3-abre.mp4`, 432×768, 24 fps, todos os quadros completos (`-g 1`), 0,86 MB juntos (antes 3,66 MB nos 5). O nome usa código neutro.
- Energia e Peso nunca têm vídeo: só a imagem fechada. Energia ganhou imagem nova, apoiada no chão: `midia/s2-m4-fechada.jpg`.
- Os `cap-*.mp4` antigos e `cap-energia-fechado.jpg` ficam na pasta, mas a página não os usa.

**Contrato atualizado**
- `.cap-abre`, `.tampa`, `.base` e `.painel-desc` continuam. `.tampa` agora é a imagem fechada e `.base` a aberta.
- Aberta = espiar (cursor, ou foco de teclado visível) **ou** escolhida. A escolha agora é `aria-pressed="true"` no painel (posto por `secoes/s2.js` quando `RP.escolherMundo` muda o mundo). `aria-expanded` ficou só nos painéis "Em breve", e lá abre o aviso, não a cápsula.
- Classes no painel: `.aberta-3d` (aberta), `.tem-video` (vídeo pronto, cobre as imagens), `.inclinando` (cursor em cima).
- `redepill:capsula-toggle` continua, disparado quando a escolha muda (`detail: { segmento, aberto, elemento }`). Não ligar a ferramenta de medição: leva o nome do cuidado.
- `window.__rp3d`: `ativo`, `modo` ("s2-imagem-e-video"), `mundos` (só os 3 disponíveis), `abrir(m)`, `fechar(m)`, `progresso(m, p)`, e novos `videos()`, `pedidos()` e `estado()`, usados por `testes/s2.mjs`.
- Saíram: o arraste que inclinava 15° e podia cancelar o clique, as micro-estrelas e o brilho que seguia o cursor. Ficou a inclinação leve ao cursor (6° e 4°).
- Foco por clique de mouse não deixa mais a cápsula presa aberta (só foco de teclado visível abre).
- Todo o CSS de `capsulas-3d.css` começa por `#s2`. A cor de cada painel saiu daqui e foi para `secoes/s2.css`.

**Energia e Peso escolhíveis (29/11/2026, tarde)**
- Os 5 painéis são `data-mundo-id` e se escolhem do mesmo jeito; `data-breve`, o aviso e `aria-expanded` saíram. "Em breve" vem de `RP.MUNDOS[id].disponivel` (classe `.s2-breve` posta por `secoes/s2.js`), nunca do nome.
- Vídeos novos, mesma receita: `midia/s2-m4-abre.mp4` (energia) e `s2-m5-abre.mp4` (peso), de `cap-energia.mp4` e `cap-peso.mp4`. Os 5 juntos: 1,43 MB, só no computador, perto da tela, com movimento ligado. `__rp3d.mundos` agora lista os 5.
- Imagem aberta: `cap-energia-aberto.jpg` e `cap-peso-aberto.jpg`. Fechada: `s2-m4-fechada.jpg` e `cap-peso-fechado.jpg`. O botão do quadro usa `data-cta="avaliar"` (a fundação troca o texto).
- Passe final (29/11/2026, noite): Peso ganhou a abertura nova do Flow, com estrada lisa e sem fita métrica (`midia/s2-m5-abre.mp4`, de `RedePill-Mundos-Vivos\scene-06.mp4` sem os 20 primeiros quadros parados; imagens `s2-m5-fechada.jpg` e `s2-m5-aberta.jpg`). O painel de Peso passou para `#14B4A7`, a cor medida no vídeo novo.
- Qualidade alta: as 5 aberturas foram refeitas dos originais em 720×1280, 24 qps (72 quadros; Peso 52), H.264 CRF 20, preset slow, quadro-chave a cada 2 quadros (voltar continua suave), sem áudio, faststart: 1,37 / 1,24 / 1,27 / 1,14 / 0,85 MB (antes 432×768, 33 quadros, 0,27 a 0,31 MB, com blocos e faixas). As imagens fechada e aberta (`s2-mN-fechada.jpg` e `s2-mN-aberta.jpg`, 720×1280, qualidade 90) são o primeiro e o último quadro do mesmo original. Cada vídeo só é pedido quando o seu painel recebe cursor, foco ou escolha (antes os 5 vinham juntos perto da seção). Energia: a imagem "apoiada no chão" saiu porque não casava com o vídeo.
