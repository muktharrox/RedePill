O [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-3/5-consenso.md) acerta ao tirar o controle deslizante, manter o texto em 100% e corrigir a ordem dos passos, mas subestima contraste gráfico, tela de 390 px e produção 3D.

## 1. Notas

| Critério | Nota | Motivo |
|---|---|---|
| Clareza | 7/10 | Alinha os passos ao plano, mas o passo 4 ainda soa como entrega de receita e títulos longos quebram o ritmo. |
| Originalidade | 5/10 | Pastéis lavados e enfeites pendurados no trilho apagam a força de estúdio de [03-como-funciona.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/03-como-funciona.jpg). |
| Viabilidade técnica | 4/10 | Vidro 3D transparente a 40 KB gera halo sobre 6 fundos e a faixa dupla comprime o texto em [palco-3-390-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-3-390-ele.png). |
| Acessibilidade | 5/10 | Corrige opacidade e pausa, mas falha no contraste de trilhos (< 2,4:1) e não testa 200% de zoom em 390 px. |
| Conformidade com as travas | 7/10 | Tira a cápsula deitada e prazos sem prova, mas fecha com redoma de receita + QR code e flerta com serifa editorial. |

## 2. As 5 melhorias de maior impacto

1. **Corrigir contraste gráfico de trilhos e contornos (mínimo 3:1):** os pares propostos falham no critério de elementos não textuais (`#2DBE60` em `#9BE8B4` dá 1,7:1; `#FF4D6D` em `#FFB3C0` dá 1,9:1; `#7A5CFF` em `#C4B5FF` dá 2,4:1; branco em `#F2F4F7` dá 1,1:1). Trocar o fundo do palco para `#E3E8F0` (neutro), `#D8F5E3` (cabelo), `#FFE4E9` (vida) e `#E9E4FF` (sono), usando trilho e contorno de `3 px` em `#146B34`, `#B81D3A` e `#4A2FD6` (todos > 5,3:1) e cartões `#FFFFFF` sob os textos.
2. **Arrumar o celular de 390 px sem faixa dupla:** faixa de `64 px` + redoma + margens deixa ~`166 px` para textos longos, quebrando em 4 linhas e colapsando a 200% de zoom. Abaixo de `768 px`, remover a cápsula viajante do trilho, usar redoma de `72 × 72 px` à esquerda com espaço de `16 px` e margem lateral de `20 px` (`262 px` livres para leitura) e exibir a cápsula do mundo uma vez no topo da seção (`88 × 112 px`, entrada em `220 ms`).
3. **Separar objeto 3D do vidro da cúpula:** WebP transparente de vidro com sombra a `40 KB` fica com borda suja e refração falsa ao trocar de fundo. Renderizar só o pedestal `#FFFFFF` + objeto 3D sem cúpula (`128 × 128 px`, WebP ≤ `30 KB`) e montar o vidro em CSS (`border: 1px solid rgba(255,255,255,0.75)` e brilho radial), para reagir de verdade a qualquer cor de fundo.
4. **Tirar o peso visual de "compra de receita" no passo 4:** mudar o título para **"Plano de cuidado"** e a legenda para *"Orientação médica e receita digital só se houver indicação."* Trocar o documento com QR code por um guia clínico simples, manter o trecho 3→4 tracejado (`6 px` traço / `6 px` vão, espessura `3 px`) e pôr etiqueta **"Se indicado"** (`12 px`, `#101114` em `#FFFFFF`, enchimento `4 × 10 px`).
5. **Trocar a cápsula presa à rolagem rápida por destaque limpo por passo:** em ~`450 px` de rolagem vertical no desktop, a cápsula dispara do passo 1 ao 4 antes de o leitor terminar o passo 1. Acionar o destaque de cada estação ao entrar na tela (`240 ms`, curva `ease-out`, subida de `4 px`, `0 ms` em movimento reduzido), mantendo o botão "Começar avaliação" com altura de `52 px` sempre visível.

## 3. O que cortar

1. **Os 3 enfeites 3D de trilho e as 3 texturas de luz:** pente-ponte, arco e lua somam 6 arquivos extras, brigam visualmente com as redomas e não explicam nada.
2. **A cápsula viajante no celular (e a ideia de prendê-la a 55% da tela):** uma paisagem 3D num topo de vidro de `32 px` vira borrão e rouba largura do texto.
3. **A redoma exclusiva de receita com QR code:** mesmo escrita "Exemplo", um QR code gigante remete a receituário garantido e aumenta o risco junto ao CFM.
4. **A segunda fonte em itálico serifado (candidata B):** pesa `25–40 KB` a mais no 4G, encosta na serifa editorial vedada pelo [BRIEFING.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md) e some aos olhos do público comum.
5. **Os 2 quadros de conceito 16:9 novos:** o palco ao vivo já existe; desenhar duas pranchas estáticas novas só atrasa testar o protótipo real no celular de `390 px`.

## 4. Voto Ele e Ela

**Voto: D — Pele da interface (tinta e papel de apoio), sem mexer nas cápsulas 3D nem nas cores dos mundos.**

- **Como funciona:** Ele usa tinta grafite `#101114` + papel gelo `#F2F4F7` nos títulos, botões, contornos e blocos de confiança. Ela usa tinta ameixa `#3B1554` + papel creme `#FFF4E8` nesses mesmos lugares.
- **Por que bate B:** `font-stretch: 75%` contra itálico serifado não é uma diferença marcante no celular, cai em clichê de gênero e carrega fonte extra. A troca `#101114` ↔ `#3B1554` se sente na página inteira em menos de um segundo.
- **Por que bate A:** elimina lima e tangerina (que brigam com os 5 mundos) e evita renderizar todas as cápsulas 3D em duplicidade.
- **Na seção 3:** muda a cor do título, do botão "Começar avaliação" (`#101114` vs `#3B1554`, texto `#FFFFFF`, contraste > 14:1) e dos cartões de apoio; o seletor no topo mantém o texto "Ele" e "Ela" explícito para daltônicos.

## 5. Riscos que ninguém citou

1. **Anúncio sem vazar o segmento (contradição técnica):** o consenso diz que o anúncio cai em `/ele` ou `/ela`, mas não explica como o site ativa o mundo sem parâmetro na URL. Se usarem `?utm_campaign=cabelo`, pixels e servidores registram o sintoma. É preciso código opaco (`?c=a4f`) limpo da URL antes de carregar qualquer rastreador.
2. **Passo 2 ("A IA organiza") sob LGPD e Anvisa:** saúde é dado sensível (LGPD Art. 11 e 20). Destacar IA na vitrine sem explicar o limite técnico pode afastar pacientes de temas íntimos e gerar cobrança de enquadramento como software de saúde (RDC Anvisa 657/2022).
3. **Privacidade em tela compartilhada:** deixar a página inteira pintada de "Vida sexual" em `sessionStorage` expõe quem divide celular ou computador. Falta um botão discreto "Ver todos" (`44 × 44 px`) no topo da seção para limpar o mundo em um toque.
4. **Refração falsa de vidro transparente:** cúpulas de vidro pré-renderizadas carregam reflexos fixos; sobre fundos coloridos diferentes, parecem colagem barata e pioram a percepção de confiança.
5. **Contraste de foco e daltonismo no traço 3→4:** os dois revisores focaram só em contraste de texto e ignoraram WCAG 1.4.11 (`3:1` em linhas, bordas e anel de foco do teclado em `#101114` ou `#3B1554`).

## 6. Onde você discorda de como a seção fica em cada mundo

| Mundo | O que está errado no consenso | O que faria no lugar |
|---|---|---|
| Neutro | Divide-se entre `#C8F031` (cor de Ele) e `#F2F4F7` (onde cerâmica branca some a 1,1:1). Tentar pôr 5 motivos numa cápsula de `64 px` vira ruído. | Fundo `#E3E8F0` para destacar cerâmica branca; cápsula neutra com prisma de vidro limpo e anel suave das 5 cores, sem miniaturas ilegíveis. |
| Cabelo | `#2DBE60` sobre `#9BE8B4` falha em contraste (1,7:1); pente-ponte no trilho parece adesivo; legenda só cita "queda" e exclui afinamento. | Fundo `#D8F5E3` com trilho `#146B34` (5,7:1), sem pente no trilho. Legenda 1: *"Você conta como está seu cabelo e o que quer cuidar."* |
| Vida sexual | Rosa claro `#FFB3C0` com `#FF4D6D` dá 1,9:1 e infantiliza o tema; arco de vidro é genérico; "em sigilo" só aqui cria estigma. | Fundo `#FFE4E9` com trilho `#B81D3A` (5,3:1), sem arco. Sigilo como aviso global e legenda 1: *"Você conta o que quer melhorar na sua vida sexual, no seu ritmo."* |
| Sono e mente | `#7A5CFF` sobre `#C4B5FF` dá 2,4:1; lua no trilho sobra; legenda *"como costuma dormir"* apaga a parte de "mente". | Fundo `#E9E4FF` com trilho `#4A2FD6` (6,4:1), sem lua no trilho. Legenda 1: *"Você conta como estão seu sono e sua rotina mental."* |
| Energia e hormônios | Travar a seção muda a lógica sem explicar ao usuário; quando abrir, `#FFB703` sobre `#FFD75E` dá 1,3:1 e mata o contraste. | Se clicado enquanto "Em breve", mostrar faixa clara de prévia sem botão de avaliação; quando abrir, usar `#FFF1C7` com trilho `#9A6300` (4,5:1). |
| Peso | Usar "faixas de estrada" no trilho quando abrir destrói o sentido legal do trecho tracejado entre médico e receita. | Proibir tracejado decorativo no trilho: usar linha contínua `#0B6E65` sobre `#D9F5F2` (5,3:1) e deixar a fita-estrada só dentro da cápsula. |
