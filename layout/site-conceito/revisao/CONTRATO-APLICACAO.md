# Contrato de aplicação · site temático por segmento

Para os agentes que aplicam as propostas na página de conceito `layout/site-conceito/`.
O Helio aprovou a proposta ([PROPOSTA-SITE-TEMATICO.md](PROPOSTA-SITE-TEMATICO.md)) e as imagens ([IMAGENS.md](IMAGENS.md)) e mandou aplicar.

## 1. O que vamos entregar

A página de aprovação continua existindo (cabeçalho, 8 pranchas, resumo). O que muda:
- Cada palco "Ao vivo" passa a funcionar como a proposta da sua seção descreve.
- A página ganha o **sistema de temas**: escolher um mundo muda as 8 seções.
- Em cada prancha, o quadro de conceito antigo dá lugar às 2 imagens novas (`revisao/secao-N/avaliacao-A.png` e `avaliacao-B.png`).

A referência visual de cada seção são as suas 2 imagens de avaliação. A referência de comportamento é a `revisao/secao-N/PROPOSTA.md`. Onde as duas divergem da Parte A do documento geral, vale a Parte A.

## 2. Decisões já tomadas (não reabrir)

| Tema | Decisão |
|---|---|
| Mundos que tematizam | Só `cabelo`, `vida`, `sono`. Mais o estado `neutro`. Energia e hormônios e Peso são "Em breve": aparecem fechados na seção 2 e nunca viram mundo |
| Abertura | A página abre em `neutro`. Ninguém vem pré-escolhido |
| Ele e Ela | A página oferece as **duas finalistas** num controle do cabeçalho, para o Helio decidir vendo: `letra` (padrão) e `tinta`. As seções usam só os tokens e as classes do item 5, e os dois modos funcionam sozinhos |
| Cor sem mundo | Cores da marca (azul `#2340FF`, lima `#C8F031`), iguais nas duas linhas |
| Chegada por anúncio | Sempre neutro. Nada de mundo no endereço |
| Preços | Duas etapas (R$ 79, depois R$ 150 por mês), sem Anual. Valores provisórios |
| Seção 5 | Vira a porta do site: Ele e Ela visíveis juntos, sempre neutra |
| Movimento | Um gesto curto por mundo, que toca uma vez. Vídeo só na seção 2 |
| Guardar a escolha | `sessionStorage`, com chave e código neutros |

## 3. Arquivos e donos

Só um dono escreve em cada arquivo. Isso evita que dois agentes se atropelem.

| Arquivo | Dono | Conteúdo |
|---|---|---|
| `base/index.base.html` | Fundação | Página sem as seções: `head`, cabeçalho, abertura, resumo, visualizador. Tem um marcador `<!-- SECAO:N -->` para cada prancha |
| `secoes/sN.html` | Agente da seção N | O bloco `<section class="prancha" id="sN" data-secao="N">` inteiro |
| `secoes/sN.css` | Agente da seção N | Todo o estilo do palco N. Seletores sempre começando por `#sN` |
| `secoes/sN.js` | Agente da seção N | Toda a interação do palco N, registrada com `RP.secao(N, fn)` |
| `testes/sN.mjs` | Agente da seção N | Testes da seção N |
| `pagina.css`, `pagina.js` | Fundação | Moldura da página de aprovação e sistema de temas. Agentes de seção **não editam** |
| `capsulas-3d.css`, `capsulas-3d.js`, `midia/cap-*` | Agente da seção 2 | Vídeos 3D da seção 2 (feitos pelo Antigravity). Manter o contrato de `COORDENACAO-3D.md`: classes `.cap-abre`, `.tampa`, `.base`, `aria-expanded`, `.painel-desc`, evento `redepill:capsula-toggle` e `window.__rp3d` |
| `midia/sN-*` | Agente da seção N | Recursos novos da seção N |
| `montar.py` | Fundação | Monta as páginas |
| `index.html` | Gerado | **Ninguém edita à mão.** Sai de `python montar.py` |
| `_antes-da-aplicacao/` | Ninguém | Cópia de segurança. Não mexer |
| `revisao/` | Ninguém nesta etapa | Só leitura (propostas e imagens) |

`python montar.py` gera `index.html` com as 8 seções.
`python montar.py --so N` gera `teste-sN.html` com a moldura e só a seção N. **Cada agente de seção trabalha e testa na sua `teste-sN.html`**, para não depender do que os outros estão fazendo.

Ordem de carga na página: fonte, `pagina.css`, `secoes/s1.css` a `s8.css`, `capsulas-3d.css`. Depois `pagina.js` (cria `window.RP`), `secoes/s1.js` a `s8.js`, `capsulas-3d.js`. Tudo abre por `file://`, sem servidor e sem dependência instalada.

## 4. Estado e API (`window.RP`)

Estado no elemento `<html>`:

| Atributo | Valores | Quem muda |
|---|---|---|
| `data-linha` | `ele`, `ela` | `RP.escolherLinha` |
| `data-mundo` | `neutro`, `cabelo`, `vida`, `sono` | `RP.escolherMundo` |
| `data-marca` | `letra`, `tinta` | Controle do cabeçalho (só existe na página de aprovação) |
| classe `sem-movimento` | presente ou não | Botão "Pausar movimento" |

Funções:

| Função | O que faz |
|---|---|
| `RP.secao(n, fn)` | Registra a seção. `fn(raiz)` roda uma vez quando a página está pronta, se `#sN` existir |
| `RP.mundo()` e `RP.linha()` | Devolvem o estado atual |
| `RP.escolherMundo(id, origem)` | Aceita `neutro`, `cabelo`, `vida`, `sono`. Para `energia` e `peso` devolve `false` e não muda nada. Atualiza `data-mundo`, guarda na aba, anuncia uma vez para leitor de tela ("Página atualizada para Cabelo.") e dispara `redepill:mundo` |
| `RP.escolherLinha(id)` | Troca a linha, **preserva o mundo**, dispara `redepill:linha` |
| `RP.MUNDOS` | Ficha de cada mundo: `id`, `codigo` (`m0` a `m5`), `nome`, `nomeCurto`, `icone` (id do símbolo SVG), `disponivel`, cores |
| `RP.semMov()` | `true` se o movimento está pausado ou o sistema pede movimento reduzido |
| `RP.aoVer(el, fn, opcoes)` | Chama `fn` quando o elemento entra na tela (`opcoes.uma` para uma vez só) |
| `RP.abrirTroca(ancora)` | Abre a lista de mundos (3 disponíveis, 2 "Em breve" inativos, "Ver todos") |

Eventos em `window`: `redepill:mundo` (`detail: { mundo, anterior, origem }`), `redepill:linha` (`detail: { linha }`), `redepill:movimento` (`detail: { pausado }`).

Regras de comportamento:
1. **Explorar não é escolher.** Cursor e foco só destacam. Clique, toque, Enter ou Espaço escolhem.
2. Escolher um mundo não rola a página e não tira o foco do lugar.
3. Com `RP.semMov()` verdadeiro, toda troca é imediata e nenhum gesto toca.
4. Sem JavaScript, o conteúdo continua legível.

## 5. Tokens e classes

Tokens do mundo, definidos em `html[data-mundo=...]`:

| Token | Uso | neutro | cabelo | vida | sono |
|---|---|---|---|---|---|
| `--mundo` | Cor cheia (fundo de seção de desejo) | `#2340FF` | `#2DBE60` | `#FF4D6D` | `#5035C6` |
| `--mundo-sobre` | Texto sobre a cor cheia | `#FFFFFF` | `#101114` | `#101114` | `#FFFFFF` |
| `--mundo-clara` | Fundo de seção de explicação | `#F2F4F7` | `#9BE8B4` | `#FFB3C0` | `#C4B5FF` |
| `--mundo-escura` | Traço e ícone sobre branco | `#2340FF` | `#157A3C` | `#C4223F` | `#5B3FD6` |
| `--mundo-luz` | Brilho e luz | `#F2F4F7` | `#2DBE60` | `#FF4D6D` | `#7A5CFF` |
| `--mundo-botao` e `--mundo-botao-texto` | Botão principal sobre a cor cheia | `#FFFFFF` e `#101114` | `#101114` e `#FFFFFF` | `#101114` e `#FFFFFF` | `#FFFFFF` e `#101114` |

Texto corrido nunca fica em cor de mundo sobre cor de mundo. Sobre branco, texto é sempre tinta `#101114`.

Tokens da linha (mudam com `data-linha` **e** `data-marca`):

| Token | `letra` (as duas linhas) | `tinta`, Ele | `tinta`, Ela |
|---|---|---|---|
| `--linha-tinta` (superfície escura, botões neutros) | `#101114` | `#101114` | `#4B1D6B` |
| `--linha-papel` (superfície clara) | `#F2F4F7` | `#F2F4F7` | `#FFF4E8` |
| `--linha-destaque` (só sobre a superfície escura) | `#FFFFFF` | `#C8F031` | `#FF8A3D` |

Classes comuns, fornecidas pela fundação:

| Classe | O que é |
|---|---|
| `.tit` | Título. No modo `letra`: Ele em Archivo largura 75, peso 800. Ela em largura 105, peso 700. No modo `tinta`: igual nas duas linhas (largura 100, peso 800) |
| `.tit-caixa` | Junto de `.tit`, em título curto: caixa alta em Ele no modo `letra`. O texto no HTML fica em caixa normal |
| `.papel-desejo`, `.papel-explicacao`, `.papel-bastidor`, `.papel-confianca`, `.papel-porta` | Fundo e cor de texto do palco, conforme o papel da seção |
| `.btn`, `.btn-mundo`, `.btn-linha` | Botão em pílula. `btn-mundo` usa os tokens do botão do mundo. `btn-linha` usa `--linha-tinta` |
| `.pilula-mundo` | O controle "símbolo + nome · Trocar". Mesmo desenho em todas as seções |
| `.selo-breve` | Selo "Em breve" |
| `.etiqueta-linha` | Etiqueta "RedePill · Ele" ou "RedePill · Ela" |
| Símbolos SVG `#i-m1` a `#i-m5` | Ícones dos mundos: capim, coração, lua, sol, estrada |

Papel de cada seção: 1 desejo · 2 desejo · 3 explicação · 4 bastidor (sempre tinta) · 5 porta (sempre neutra) · 6 confiança (branco) · 7 confiança (branco) · 8 dúvidas e rodapé em confiança, faixa final em desejo.

Texto base: 18 px no computador e 17 px no celular, igual nas duas linhas. Mínimo de 16 px para qualquer texto de conteúdo. Alvos de toque com 44 px ou mais.

## 6. Travas (valem para texto e imagem)

- Sem nome, caixa, frasco, caneta ou seringa de remédio. Sem corpo sem camisa, músculo, antes e depois.
- Sem promessa de resultado, sem "consulta grátis", sem prometer vídeo ou chat. Usar "consulta online com médico".
- Rosto de médico só como silhueta cinza. Crachá sempre marcado "Exemplo".
- Saem da página: "Cancele em 1 clique", "Leva 3 minutos", "3 minutos", "todo mês", "Fale com um médico", "Sem pique", "É o seu corpo mudando".
- A cápsula fica sempre em pé, nunca dentro de tubo fechado, nunca pequena a ponto de parecer comprimido. Metade de cerâmica sempre branca.
- "Vida sexual" nunca em título grande.
- Arquivo novo usa código neutro no nome (`m0` neutro, `m1` cabelo, `m2` vida, `m3` sono, `m4` energia, `m5` peso). Nada de mundo no endereço nem no título da aba.

## 7. Recursos de imagem

Use primeiro o que já existe: `escolhidas/r-*.jpg` (cápsulas com fundo de cor), `midia/cap-*-fechado.jpg` e `-aberto.jpg`, `midia/cap-*.mp4`, e CSS ou SVG.

Se a seção precisar de uma imagem que não existe (redoma, cápsula-túnel, objeto em pedestal, cápsula em outro fundo), gere pelo Codex com o modelo Sol:

```
bash layout/site-conceito/revisao/recurso.sh <arquivo-do-pedido.txt> <saida.png>
```

- O arquivo do pedido: linha 1 é o tamanho (`1024x1024`, `1536x1024` ou `1024x1536`), linha 2 são as imagens de referência separadas por `|` (pode ficar vazia), o resto é o pedido em inglês.
- Guarde o pedido ao lado da imagem (`midia/sN-nome.pedido.txt`).
- **No máximo 5 imagens por seção.** Cada uma leva perto de 2 minutos e meio. Uma por vez em cada pedido.
- Para fundir com a página, peça fundo liso e uniforme na cor exata do recipiente, ou peça PNG com fundo transparente e confira o canal alfa com o Pillow.
- Confira cada imagem com a ferramenta de leitura: nada de texto inventado, cápsula em pé, nada que pareça remédio.
- Converta para WebP ou JPG leve com o Pillow (meta: até 120 KB por imagem de palco).
- Não use Higgsfield, Kling nem o Gemini.

## 8. Testes

`node testar-pagina.mjs` roda tudo sobre `index.html`.
`node testar-pagina.mjs --secao N` roda só os testes da seção N sobre `teste-sN.html`, em porta e perfil próprios (9350 + N). Rode sempre assim durante o trabalho.

Cada `testes/sN.mjs` cobre, no mínimo:
1. Carga em 1440 e em 390 sem erro de JavaScript, sem imagem quebrada e sem rolagem horizontal.
2. A interação principal da seção.
3. `RP.escolherMundo` com `cabelo`, `vida`, `sono` e `neutro`: a seção reage como a proposta descreve.
4. `RP.escolherLinha` e os dois valores de `data-marca`: nada quebra e o contraste do texto continua legível.
5. Com "Pausar movimento" ligado, nada se move.

Tire capturas da sua seção em `logs/ver/` (`palco-N-1440-<linha>-<mundo>.png` e `palco-N-390-...`) e **olhe para elas** com a ferramenta de leitura, comparando com as suas duas imagens de avaliação.

## 9. Regras de trabalho

- Escreva só nos arquivos de que você é dono (item 3).
- Não faça commit. Não apague nada fora dos seus arquivos.
- Não abra arquivos de credencial em `~/.codex` ou `~/.gemini`.
- Texto da página em português do Brasil, frases curtas, sem jargão.
- Ao terminar, diga o que foi feito, o que ficou diferente da proposta e o que não foi verificado. Se um teste falha, diga que falha.
