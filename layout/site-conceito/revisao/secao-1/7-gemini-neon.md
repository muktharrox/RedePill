## 1. Notas

Avaliação da proposta em [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-1/5-consenso.md) à luz de [BRIEFING.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md), [6-astra-r3.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-1/6-astra-r3.md), [01-topo.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/01-topo.jpg) e das capturas ao vivo.

| Critério | Nota | Motivo |
|---|---:|---|
| Clareza | 6/10 | Cria dois estados paralelos ("mundo exibido" e "objetivo") e deixa 5 divergências abertas, inclusive a cor do botão principal. |
| Originalidade | 6/10 | Recupera a cápsula grande do conceito, mas a cápsula neutra com 3 objetos vira colagem confusa e Ele/Ela ficou tímido demais. |
| Viabilidade técnica | 5/10 | Pede 5 vídeos transparentes de até 150 KB (exigem 2 codecs) e recorte de vidro sem prever halo colorido nos reflexos. |
| Acessibilidade | 7/10 | Acerta contraste dos fundos e leitor de tela, mas esquece daltonismo verde-vermelho, `forced-colors` e quebra de texto em `390 px`. |
| Conformidade com as travas | 8/10 | Respeita Anvisa e CFM nos títulos em pergunta, mas falta aviso de não-emergência em Sono e mente e clareza de que a avaliação é paga. |

## 2. As 5 melhorias de maior impacto

1. **Acabar com a contradição de "Em breve" (trocar "espiada" por estado próprio):** Mostrar a cápsula de Peso com o botão "Começar avaliação de cabelo" induz erro. Tire os 2 "Em breve" dos botões principais (liste numa linha discreta abaixo: `Em breve: Energia e hormônios · Peso`) ou, ao clicar, troque título, fundo para `#F2F4F7` e desative o botão principal (`Em breve`).
2. **Garantir a cápsula visível na primeira dobra em `390 px`:** Em [palco-1-390-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-1-390-ele.png), o cartão branco cobre a base da cápsula; na proposta, nomes longos + etiquetas + ações empurram a cápsula de `240 px` para baixo da dobra (~`700 px`), ocultando a resposta visual do toque. Suba a cápsula para **antes dos atalhos** com `200 px` de altura e organize os 3 mundos ativos em grade compacta (`gap: 8 px`, altura mínima `44 px`).
3. **Fechar a paleta do botão principal e voltar aos hexes oficiais do briefing:** A proposta não definiu a cor do botão em Neutro, Vida sexual e Sono e mente, e alterou as cores da marca para bater com fotos antigas mesmo pedindo recorte transparente. Com peças recortadas, use os hexes oficiais (`#2DBE60`, `#FF4D6D`, `#49329A`, `#FFB703`, `#12B5A6`) e só 2 pares de botão: fundo `#FFFFFF` + texto `#101114` nos fundos escuros (`#2340FF`, `#49329A`); fundo `#101114` + texto `#FFFFFF` nos demais.
4. **Trocar os 5 vídeos transparentes (`150 KB` cada) por camadas CSS/SVG sobre AVIF estático (`≤ 70 KB`):** Vídeo com transparência exige 2 arquivos por mundo (WebM VP9 e MOV HEVC) e pisca na troca de imagem para vídeo. Faça os gestos (`180 ms` a `400 ms`, só `transform` e `opacity`) com sobreposição leve em CSS/SVG (`< 3 KB`), sem atraso e com respeito nativo a movimento reduzido.
5. **Travar a altura do título e limitar a largura da fonte em `390 px`:** Alternar `Archivo` de `wdth 75` para `110` alarga o texto em ~46%, causa pulo de layout (CLS) e pode estourar 4 linhas no celular. Limite `wdth` a `105` no desktop e `100` no celular (`clamp(32px, 8vw, 60px)`), reservando `min-height` fixo de 3 linhas (`132 px` no celular, `216 px` no desktop).

## 3. O que cortar

1. **Estados separados ("mundo exibido" vs "objetivo") e botão "Fechar prévia":** Complexidade extra só para sustentar a prévia confusa de "Em breve".
2. **Os 5 vídeos de gesto de `600 ms` (`150 KB` cada):** Dobram produção (10 arquivos para Safari + Chrome) por efeitos que CSS/SVG resolve com `< 3 KB`.
3. **A cápsula neutra com 3 objetos misturados (capim + coração + lua):** Polui o vidro, quebra a limpeza de [01-topo.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/01-topo.jpg) e fica obsoleta assim que Energia ou Peso abrir.
4. **A expansão radial de cor em `400 ms` (divergência 3):** Atrasa a resposta em celular simples; trocar o fundo na hora com `180 ms` na imagem já comunica.
5. **A flutuação contínua de `10 px` em `7 s` no neutro e o violeta provisório `#7758F3`:** Movimento infinito distrai quem escolhe nos atalhos, e `#7758F3` (`4,69:1`) fica no limite mínimo de contraste.

## 4. Voto na candidata Ele e Ela

**Voto: B (Tipografia), restaurando a força que o consenso cortou.**

- **Motivo:** Como os 5 mundos já ocupam o espectro de cores, a candidata A gera choque visual (lima no verde, tangerina no coral, ameixa no violeta) e dobra o custo das peças 3D. A candidata C some nas seções sem foto. Porém, a versão reduzida de B no consenso (só `Archivo` largura `75` vs `110`) é sutil demais para ser "uma única diferença marcante".
- **Como aparece no Topo:**
  1. **Ele:** `Archivo` estreita (`wdth 75`, peso `800`) em **caixa alta** no título (até 36 letras), no rótulo e no item `ELE` do alternador.
  2. **Ela:** `Archivo` aberta (`wdth 105` no desktop, `100` no celular, peso `700`) em **caixa normal**, com **1 palavra-chave em itálico serifado** (subset `≤ 15 KB`, ex.: *médico*, *cabelo*, *noites*). A trava proíbe "serifa editorial como base", não um acento de 1 palavra.
  3. Trocar `Ele | Ela` muda só a letra e preserva o mundo, mantendo as cores intactas (diferente de [palco-1-1440-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-1-1440-ele.png) e [palco-1-1440-ela.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-1-1440-ela.png), onde hoje troca a paleta inteira).

## 5. Riscos que ninguém citou

1. **Privacidade (LGPD Art. 11, gravação de tela e cache de disco):** Ferramentas de mapa de calor (Clarity/Hotjar) e erro (Sentry) gravam `html[data-mundo="vida"]` e cliques antes do aceite de cookies. Mesmo apagando `sessionStorage` ao fechar a aba, o **cache HTTP** do aparelho compartilhado retém o arquivo de imagem daquele mundo.
2. **Regulação (CFM 2.314/2022 e CDC Art. 31):** "Sono e mente" recebe pessoas em sofrimento emocional e precisa avisar que a telemedicina agendada não atende urgências. Sem indicar "Avaliação a partir de R$ 79" perto do botão, o usuário pode achar que a avaliação é grátis até o pagamento.
3. **Acessibilidade (daltonismo verde-vermelho e `forced-colors`):** Para ~8% dos homens (público central de Ele), verde (`#32B162`) e coral (`#FE6365`) colapsam em tons parecidos de ocre; os ícones de `20 px` precisam ser obrigatórios desde o início. Em modo de alto contraste do Windows (`forced-colors: active`), todas as trocas de fundo somem e o foco precisa de borda sólida (`outline: 3px solid`).
4. **Produção (halo colorido no recorte de vidro):** Recortar as 5 imagens atuais não limpa os reflexos do fundo antigo no vidro e na cerâmica (como o amarelo refletido na cápsula de [palco-1-1440-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-1-1440-ele.png)), criando borda suja sobre outra cor. Exige novo render sobre fundo neutro.
5. **Desempenho (CLS na troca Ele/Ela e codec duplo de vídeo alfa):** Trocar `wdth 75` para `110` desloca a página verticalmente; e vídeo transparente exige manter `VP9` + `HEVC`, com risco de quadro preto em Android intermediário.

## 6. Onde você discorda de como a seção fica em cada mundo

| Mundo | Cor e fundo | Peça 3D | Movimento | Título e texto de apoio |
|---|---|---|---|---|
| **Neutro** | Concordo com `#2340FF` nas duas linhas. Acrescentar botão `#FFFFFF` com texto `#101114`. | **Discordo** dos 3 objetos no mesmo vidro. Usar cápsula de vidro limpo com luz interna e 3 esferas pequenas em volta (como em [01-topo.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/01-topo.jpg)). | **Discordo** de flutuar `10 px` em `7 s`. Manter parada (como Astra pediu). | Concordo com Astra: *"Converse com um médico online"* e *"Avaliação online e receita digital quando o médico indicar."* + *"Avaliação a partir de R$ 79"* ao lado de "Ver preços". |
| **Cabelo** | **Discordo** de `#32B162`; usar `#2DBE60` oficial com texto `#101114` e botão `#101114` (texto `#FFFFFF`). | Concordo (capim + pente), renderizada em fundo neutro sem reflexo verde na borda. | **Discordo** de vídeo alfa; usar varredura de luz em CSS (`400 ms`, 1 vez). | Concordo com o título. Trocar o apoio vago por: *"Conte ao médico há quanto tempo nota queda ou afinamento e o que já tentou."* |
| **Vida sexual** | **Discordo** de `#FE6365`; usar `#FF4D6D` oficial com texto e botão `#101114` (texto `#FFFFFF`). | Concordo com coração de vidro, renderizado sem halo rosado nas bordas. | Concordo com 1 pulso suave de luz, feito só em CSS (`opacity`/`scale`), sem vídeo. | Concordo com o título. Trocar o apoio genérico por: *"Converse com o médico em sigilo sobre desejo, ereção ou desconforto, sem exposição."* |
| **Sono e mente** | Concordo com `#49329A` e texto `#FFFFFF`; **definir** botão `#FFFFFF` (texto `#101114`) e descartar o provisório `#7758F3`. | Concordo com lua crescente e nuvens. | Concordo com nuvem deslizando `6 px`, em camada CSS/SVG (sem vídeo). | Concordo com o título. Ajustar apoio para: *"Conte ao médico como dorme e como anda sua rotina. Atendimento agendado, não substitui emergência."* |
| **Energia e hormônios** | **Discordo** da espiada sobre outro mundo. No estado Em breve: fundo `#F2F4F7`, destaque `#FFB703` e botão desativado. Ao abrir: `#FFB703` + `#101114`. | Concordo com sol entre morros, sem reflexo amarelo vazando no recorte. | Concordo com luz subindo `6 px` em CSS (sem vídeo). | **Discordo** de manter o título anterior. Usar *"Energia e hormônios · Em breve"* e *"Atendimento ainda não aberto. Escolha um dos 3 tratamentos disponíveis."* |
| **Peso** | Mesma correção de Energia: Em breve em `#F2F4F7` com detalhe `#12B5A6` e botão desativado. Ao abrir: `#12B5A6` + `#101114`. | Concordo em refazer com fita métrica em destaque, sem repetir as colinas de Energia. | Concordo com luz percorrendo a curva em SVG/CSS (sem vídeo). | **Discordo** de manter o título anterior. Usar *"Peso · Em breve"* e *"Atendimento ainda não aberto. Escolha um dos 3 tratamentos disponíveis."* |

**O que não verifiquei:** código-fonte (`index.html`, `pagina.css`, `pagina.js`), documentos de negócio (`plano-final.md`, `compilado-negocio.md`), teste em aparelho real, rede 4G e leitor de tela.
