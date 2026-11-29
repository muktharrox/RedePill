## 1. Notas

| Critério | Nota | Motivo |
|---|---|---|
| Clareza | 7,5/10 | A sanfona e o rodapé ficaram diretos, mas 6 botões abaixo da faixa e 4 blocos acima do CTA poluem o fechamento. |
| Originalidade | 6,0/10 | Resgata cápsulas inteiras, mas reduz os 3 mundos ativos à mesma inclinação tímida de 2° e apaga o ritmo próprio de cada mundo. |
| Viabilidade técnica | 8,5/10 | Cortar vídeo e usar recortes WebP leves é realista, mas falta prever pré-carga na troca de mundo em 4G e peso do canal alfa. |
| Acessibilidade | 8,0/10 | Mediu contraste AA de texto e corrigiu a sanfona, mas não validou contraste 3:1 entre a cápsula e o fundo da mesma cor (não verifiquei o código atual). |
| Conformidade com as travas | 9,0/10 | Cumpriu bem CFM e Anvisa nos textos e no rodapé, mas deixou passar o ícone de comprimido no rodapé atual e a dúvida sobre cobrança sem receita. |

## 2. As 5 melhorias de maior impacto

1. **Trocar o seletor de 6 botões abaixo da faixa por um atalho compacto acima do título.** Use uma pílula de 40 px de altura (`[ícone] Cabelo · Trocar`) que abre um menu leve sob demanda, sem competir com o botão final.
2. **Separar o vidro da cápsula do fundo da mesma cor.** Em Cabelo (`#2DBE60`), Vida sexual (`#FF4D6D`) e Peso (`#12B5A6`), aplique halo radial claro (`rgba(255,255,255,0.28)`) atrás da peça; em Âmbar (`#FFB703`), use sombra difusa (`rgba(16,17,20,0.14)`).
3. **Recriar a composição em arco do quadro de conceito no neutro, sem órbita.** Monte os 5 recortes WebP em arco ascendente (130 a 220 px, inclinações fixas entre -14° e +16° e sombra na base), removendo a órbita de 48 s e o botão de pausa.
4. **Ancorar preço e fluxo junto ao botão final sem prometer 3 minutos.** Botão de 52 px (`Começar avaliação`, `#101114` nos fundos claros ou `#FFFFFF` em `#5035C6`) com linha de apoio em 14 px logo abaixo: `Questionário inicial + consulta online com médico · Avaliação R$ 79`.
5. **Dar uma 2ª linha clara à 1ª dúvida sobre cobrança sem receita.** Acrescente: `A taxa de R$ 79 remunera a avaliação médica, com ou sem indicação de receita`, sujeito à revisão da advogada e do diretor técnico.

## 3. O que cortar

1. **Seletor fixo de 6 botões abaixo da faixa final:** cria um mini-catálogo no último metro do funil e soma 2 linhas de 48 px no celular de 390 px.
2. **Órbita de 48 s no neutro e botão "Pausar animação":** rotação quase invisível que adiciona controle extra no teclado sem ganho visual real.
3. **Vídeo de abertura da cápsula (automático ou botão "Ver animação"):** a seção 2 já cumpre esse papel; repetir na seção 8 distrai do CTA e pesa no 4G.
4. **Inclinação genérica de 2° repetida em 3 mundos:** imperceptível e igual para todos; ou ganha assinatura curta por mundo no desktop, ou fica parada.
5. **Assinatura "RedePill Ele / Ela" em 28 px (24 px no celular):** compete com o `h2` e empurra o botão principal para baixo em telas de 390 px.

## 4. Voto para Ele e Ela

**Voto: Candidata B** (tipografia: Ele em Archivo estreita, caixa alta, peso 800; Ela em Archivo larga, peso 700, com uma palavra-chave em itálico serifado).

- **Motivo:** entrega uma única diferença visual marcante em toda a página sem dobrar a produção 3D (problema da A, que exige cerâmica tinta/creme) e sem criar choque de cores com os 5 mundos. Mantém a fonte sem serifa como base, respeitando a trava visual.
- **Como aparece na seção 8:** no título `Dúvidas` (56 px), no título da chamada final (Ele: `COMECE PELA AVALIAÇÃO.` condensada; Ela: `Comece pela *avaliação*.` larga com itálico só na última palavra) e numa microetiqueta discreta de 14 px (`Linha Ele` ou `Linha Ela`) acima do título para confirmação explícita.
- **Sobre a divergência dos revisores:** discordo das duas pontas. Só a assinatura escrita (Astra) é tímida demais para o que o Helio pediu; já pintar botões com a cor da linha (Fable) cria combinações pesadas (ameixa `#4B1D6B` com tangerina `#FF8A3D` sobre coral `#FF4D6D` ou verde `#2DBE60`). Com a B, os botões ficam neutros (como defende o Astra: `#101114` nos 4 fundos claros e `#FFFFFF` em Sono `#5035C6`) e a identidade vem da voz tipográfica.

## 5. Riscos que ninguém citou

1. **Regulação e CDC (frustração na avaliação sem receita):** dizer só "só receita se houver indicação" junto ao preço de R$ 79 sem esclarecer que a taxa paga o ato médico pode gerar chargeback, reclamação no Procon e ruído ético no CFM.
2. **Anvisa e marca (ícone de pílula no rodapé atual):** nas capturas `palco-8-1440-ele.png`, `palco-8-1440-ela.png` e `palco-8-390-ele.png`, o ícone ao lado de "RedePill" é um comprimido bicolor, colado ao texto "Remédio não incluído". Precisa ser trocado pelo contorno da cápsula-terrário ou só texto.
3. **Privacidade física e reação do usuário (tela em público):** no celular em transporte ou trabalho, uma faixa coral enorme com "Vida sexual também é assunto de médico" e um coração de 160–300 px pode constranger e provocar fechamento imediato da aba.
4. **Acessibilidade de objetos gráficos (WCAG 1.4.11):** ninguém mediu o contraste figura-fundo (mínimo 3:1) do vidro colorido contra a faixa da mesma cor nem validou o ícone no daltonismo vermelho-verde. Não verifiquei o contraste real das peças renderizadas.
5. **Desempenho no 4G (WebP com transparência alfa na troca em 180 ms):** recortes de 640 px com vidro translúcido e sombra pesam bem mais que fotos opacas; sem pré-carregar ao abrir o atalho "Trocar", a transição de 180 ms vai piscar vazia em conexão lenta.

## 6. Onde você discorda de como a seção fica em cada mundo

| Mundo | O que mudaria (cor, 3D, movimento, título e apoio) |
|---|---|
| Neutro | Cortar órbita de 48 s e botão de pausa; usar composição fixa em arco do quadro `08-fechamento.jpg` com entrada única de 400 ms (sobe 12 px). Apoio: `Questionário inicial + consulta online com médico · Avaliação R$ 79`. |
| Cabelo | Fundo com degradê suave `#25A854`→`#2DBE60` e halo branco `28%` atrás da cápsula. Trocar 2° por balanço único de 4° com retorno macio (1,4 s, só desktop). Título: `Cuidar do cabelo começa na avaliação.` · `Conte no questionário há quanto tempo notou a queda.` |
| Vida sexual | Adicionar halo claro `28%` atrás do vidro coral sobre `#FF4D6D`. Movimento: 1 pulso suave só no halo (escala 1→1,06→1 em 1,2 s, só desktop). Apoio sem repetir "médico": `Questionário discreto e consulta online com médico.` |
| Sono e mente | Trocar 2° por flutuação vertical única e lenta (sobe 8 px e pousa em 1,8 s, só desktop). Título cobrindo mente sem promessa: `Como anda seu sono e sua rotina?` · `Conte no questionário como estão suas noites e seu dia.` |
| Energia e hormônios | Fundo `#F5A600`→`#FFB703` com halo escuro suave (`14%`) para destacar o vidro âmbar. Selo pílula `Em breve` acima e título limpo: `Energia e hormônios chega em breve.` · `Hoje a avaliação está aberta para Cabelo, Vida sexual e Sono e mente.` |
| Peso | Halo branco `28%` atrás do vidro turquesa sobre `#12B5A6`. Selo pílula `Em breve` acima e título: `Cuidado com peso chega em breve.` · `Hoje a avaliação está aberta para Cabelo, Vida sexual e Sono e mente.` |
