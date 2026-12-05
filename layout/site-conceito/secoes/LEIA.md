# Como trabalhar na sua seção

As regras estão em `revisao/CONTRATO-APLICACAO.md`. Aqui, só o passo a passo (N = sua seção).
## Seus arquivos
- `secoes/sN.html`: o bloco `<section class="prancha" id="sN">` inteiro.
- `secoes/sN.css`: o estilo do palco. Comece todo seletor por `#sN`.
- `secoes/sN.js`: a interação. `testes/sN.mjs`: os testes.
- Não edite `pagina.css`, `pagina.js`, `base/` nem `index.html`.

## Página de teste
`python montar.py --so N` gera `teste-sN.html` (moldura + só a sua seção). Abra direto no navegador.

## Notas da prancha (em `sN.html`)
- `data-funcao` e `data-instrucao` na `<section>`: a frase de função e o que fazer no palco.
- No bloco `.prancha-notas`, preencha as listas `data-notas="mudou"` e `data-notas="nao-verificado"`.

## Registrar a seção (em `sN.js`)
```js
RP.secao(N, (raiz) => { /* raiz é #sN. Roda uma vez, com a página pronta. */ });
```
Úteis: `RP.mundo()`, `RP.linha()`, `RP.escolherMundo(id, "sN")`, `RP.MUNDOS[id]`, `RP.semMov()`,
`RP.aoVer(el, fn, { uma: true })`, `RP.abrirTroca(botao)`, `RP.laco(el, fn)` (laço que para fora da tela e sem movimento),
`RP.aoMedir(fn)` (roda de novo depois de redimensionar ou trocar tema), `RP.avisar("texto")`.
Eventos em `window`: `redepill:mundo`, `redepill:linha`, `redepill:movimento`.
Ele e Ela: a diferença é só a letra dos títulos (`.tit`, `.tit-caixa`), decidido em 29/11/2026. Cores, botões e cápsulas são iguais nas duas linhas. O modo "Tinta e papel" (`data-marca`) foi removido.

## Peças prontas da moldura
- `<button class="pilula-mundo"></button>`: a moldura escreve o símbolo, o nome e "Trocar", e abre a lista.
- `<span class="etiqueta-linha"></span>`: a moldura escreve "RedePill · Ele" ou "· Ela".
- Botão com `data-linha-btn="ele"` ou `"ela"`: troca a linha. Com `data-exemplo`: mostra o aviso de botão de exemplo.
- Ícones: `<svg class="ic"><use href="#i-m1"/></svg>` (m0 todos, m1 cabelo, m2 vida, m3 sono, m4 energia, m5 peso).
- Tokens e classes: `--mundo*`, `--linha-*`, `.tit`, `.tit-caixa`, `.papel-*`, `.btn .btn-mundo`, `.btn .btn-linha`, `.selo-breve`.

## Mundos "Em breve" (Energia e hormônios, Peso). Regra em `revisao/MUNDOS-ENERGIA-PESO.md`
- `data-cta="avaliar"` no botão principal: com mundo "Em breve", a moldura troca o texto para "Ver cuidados disponíveis" e o clique abre a lista de troca (sem aviso de exemplo, sem seguir link). Ícone fica; para escolher o texto trocado, use `<span data-cta-texto>`.
- `RP.disponivel()`: `true` no neutro e nos mundos abertos, `false` nos "Em breve". Nunca teste `energia` ou `peso` pelo nome.
- `html[data-disponivel="sim" | "nao"]`: use no CSS para mostrar o `.selo-breve` e o aviso da seção.
- `RP.atualizarCta(raiz)`: chame depois de desenhar botões novos (botões inseridos no DOM já são ajustados sozinhos; chamar de novo não faz mal).
- O bloco `LEGADO` de `pagina.css` (`--marca`, `--acento`, `.btn-acento`, `.cracha`...) vai sumir. Se precisar de algo dele, copie para o seu `sN.css`.

## Testes e capturas
`node testar-pagina.mjs --secao N` roda `testes/sN.mjs` na porta 9350+N, com perfil próprio do Chrome.
No teste, `t` traz: `t.js(expr)`, `t.cliqueEm(sel)`, `t.tecla("Enter")`, `t.mostrar(sel)`, `t.estado({ linha, mundo, pausa })`,
`t.cargaSecao(N)` (1440 e 390: erro, imagem e rolagem horizontal) e `t.ok(nome, passou, detalhe)`.
Captura: `await t.capturar(N, { largura: 390, linha: "ela", mundo: "sono" })`
grava `logs/ver/palco-N-390-ela-sono.png`.
Olhe as capturas com a ferramenta de leitura e compare com `revisao/secao-N/avaliacao-A.png` e `-B.png`.
