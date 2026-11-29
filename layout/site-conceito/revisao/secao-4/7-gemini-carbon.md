## 1. NOTAS

| Critério | Nota | Motivo |
|---|---|---|
| Clareza | 7/10 | Corrige o buraco vazio de [palco-4-1440-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-4-1440-ele.png), mas espreme 3 estações, etiquetas e uma 4ª carta avulsa numa coluna estreita. |
| Originalidade | 5/10 | Congela o 3D e reduz os mundos do [BRIEFING.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md#L11) a filtro de luz e ícone de 24 px, longe da força de [04-ia-medico.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/04-ia-medico.jpg). |
| Viabilidade técnica | 7/10 | Cápsula em 2 camadas e `transform` são leves, mas 320 px de vidro mais cartões e crachá estouram os 60% de largura em telas de 1280–1440 px. |
| Acessibilidade | 8/10 | Corrige o violeta para `#9B85FF` e cria lista ordenada, mas encolhe demais os cartões na miniatura móvel e esquece `aria-expanded` na gaveta. |
| Conformidade com as travas | 8/10 | Remove o falso CRM, o selo de visto e define o limite da IA, mas a cápsula cilíndrica vazia lembra comprimido de gelatina ([BRIEFING.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md#L22)). |

## 2. AS 5 MELHORIAS DE MAIOR IMPACTO

1. **Dar 100% da largura útil à cena no desktop.** Manter cabeçalho no topo em 2 colunas (`h2` de `48 px` em 2 linhas à esquerda; 3 direitos à direita, altura máx. `176 px`) e abrir a cena abaixo em `1120 px` (`260 px` entrada · `340 px` cápsula · `360 px` resumo a `12 px` do crachá, `gap: 48px`), evitando o aperto da divisão 40/60 de [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-4/5-consenso.md#L32).
2. **Trocar a pílula cinza por tubo ótico 3D em 2 camadas WebP.** Renderizar vidro de `320 × 152 px` com 2 anéis metálicos nas pontas (fundo `<= 80 KB` + reflexo frontal `<= 40 KB`) sobre `#101114`. Os 3 cartões originais (`184 × 48 px`, `#FFFFFF`) ficam visíveis a `opacity: 0.55` na entrada; 3 cópias cruzam o vidro em `1.100 ms` (`cubic-bezier(0.22, 1, 0.36, 1)`, atraso de `120 ms`).
3. **Reduzir o celular (390 px) de 766 px para 320 px sem letra miúda.** Trocar a pilha longa de [palco-4-390-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-4-390-ele.png) por 3 linhas em grade `124 px` (miniatura) + `1fr` (legenda `15 px` em `#F2F4F7`, `gap: 14px`). Nos cartões móveis, mostrar só barras gráficas (`#CBD5E1`) e escrever os temas na legenda: `"1. Suas respostas: objetivo, tempo e uso atual"`.
4. **Substituir o botão de recusa por gaveta que não simula clique real.** Para eliminar a confusão apontada em [6-astra-r3.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-4/6-astra-r3.md#L13), usar `<details>` com `aria-expanded`, alvo de `44 × 44 px` e pergunta `"Onde escolho seguir sem IA?"` (`14 px`, sublinhado). Resposta aberta: `"Dentro do questionário, antes da 1ª pergunta. Aqui na página nada é ligado nem desligado."`
5. **Destacar o limite legal do CFM e blindar o crachá.** Abaixo dos direitos, caixa `#181A20` com borda esquerda de `3 px` em `--mundo` e texto `15 px` `#F2F4F7`: `"Limite legal (CFM 2.454/2026): a IA não dá diagnóstico, não define tratamento e não fala pelo médico."` No crachá (`156 × 188 px`), usar faixa `"CRACHÁ DE EXEMPLO"` (`11 px` sobre `#E2E8F0`), clipe cinza `#94A3B8` e `"CRM/UF 00000"`.

## 3. O QUE CORTAR

1. **A 4ª carta voando por fora do vidro ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-4/5-consenso.md#L75)).** Cria duas rotas simultâneas em `1.200 ms` e polui a chegada ao crachá; basta a legenda final dizer `"O médico lê o resumo e suas respostas originais."`
2. **Os 5 cartões no desktop ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-4/5-consenso.md#L143)).** Exigem duas lógicas de código e espremem os textos sem ganho de clareza. Manter 3 cartões em qualquer tela.
3. **As duas molduras escuras ao redor das estações 1 e 3 ([palco-4-1440-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-4-1440-ele.png)).** Parecem caixas de formulário quebradas quando vazias; os cartões devem flutuar direto sobre `#101114`.
4. **O texto `"Em breve"` dentro do cartão e no início do apoio ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-4/5-consenso.md#L44-L54)).** Mistura aviso de catálogo com regra médica permanente; restrinja `"Em breve"` aos seletores de mundo e ao botão de entrada no funil.
5. **Textos condicionais do produto dentro da especificação da home ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-4/5-consenso.md#L81)).** A landing deve declarar o teto legal fixo; o detalhamento técnico da versão ativa cabe à tela de consentimento da avaliação.

## 4. VOTO ELE E ELA

**Voto: D — Acabamento físico da cápsula + selo textual de linha, sem segunda cor viva.**

1. **Motivo para o site todo:** A candidata **A** e o **D** de [6-astra-r3.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-4/6-astra-r3.md#L7) mantêm lima (`#C8F031`) e tangerina (`#FF8A3D`) brigando com as 5 cores de mundo (tangerina choca com coral `#FF4D6D`; lima choca com verde `#2DBE60`, visível no peso de cor de [palco-4-1440-ela.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-4-1440-ela.png)). A **B** cansa a leitura em caixa alta (ruim para TDAH) e usa serifa vetada no [BRIEFING.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md#L101). A **C** desaparece nas seções sem foto.
2. **Como funciona o meu D:** Toda cor vibrante vem 100% do mundo (`--mundo`). A diferença única entre linhas está na **matéria da metade opaca da cápsula e dos selos**: cerâmica grafite fosca (`#1C2029`, texto `#F2F4F7`) em **Ele** e cerâmica creme (`#FFF4E8`, texto `#101114`) em **Ela**, somada às fotos e exemplos da linha.
3. **Como aparece na seção 4:** O anel de entrada da cápsula-túnel (camada WebP/SVG de `18 KB`) e o selo `PARA ELE` ou `PARA ELA` (`84 × 28 px`, texto `13 px` peso 700, antes de `TECNOLOGIA COM REGRA`) alternam entre grafite `#1C2029` (borda `#475569`, contraste 14,1:1) e creme `#FFF4E8` (contraste 17,4:1). Vistos e luz seguem só o mundo.

## 5. RISCOS QUE NINGUÉM CITOU

1. **Envio a servidor externo e treino de IA (LGPD art. 11 + CFM 2.454/2026):** Dizer que dados não vão para anúncios ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-4/5-consenso.md#L29)) não cobre APIs de IA fora do país nem retenção de textos clínicos pelo fornecedor. Exige contrato sem retenção (*zero-retention*, que apaga os dados após processar) e aviso claro de que respostas não treinam IA externa.
2. **Ilusão de médico ao vivo e troca de equipe:** Cartões encostando no crachá em `1,1 s` sugerem avaliação médica instantânea, gerando reclamação quando a resposta levar horas. Além disso, pôr foto e CRM de um plantonista real na seção 4 ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-4/5-consenso.md#L99)) cria custo jurídico e de arte a cada troca de médico; mantenha o crachá ilustrativo ali e deixe médicos reais na seção 7.
3. **Vazamento por gravação de tela e navegador do Instagram/TikTok:** Guardar o tema na memória da aba ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-4/5-consenso.md#L129)) não impede ferramentas de mapa de calor ou erro (Clarity, Hotjar, Sentry) de copiarem `"Objetivo: vida sexual"` da tela, nem scripts injetados pelo navegador interno das redes sociais.
4. **Engasgo gráfico no 4G e brilho estourado para astigmatismo:** Animar filtro CSS de cor sobre imagem transparente enquanto 3 cartões se movem derruba celulares básicos abaixo de `25 fps` (usar brilho radial pré-colorido só com `opacity`). Luz lima ou âmbar pura sobre `#101114` também borra letras para quem tem astigmatismo.
5. **Perda do mundo ao recarregar a página no celular:** Variável apenas na memória do JavaScript apaga o mundo num simples puxar-para-atualizar, quebrando a persistência até o funil ([BRIEFING.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md#L50)). Gravar no `sessionStorage` (memória temporária da aba) com código neutro (`m1` a `m5`, sem nome de sintoma).

## 6. ONDE VOCÊ DISCORDA

Discordo de 3 regras transversais de [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-4/5-consenso.md#L36-L47) e proponho ajustes por mundo na tabela abaixo:

1. **Cor do neutro, fundo e vistos:** Vistos em lima `#C8F031` no `neutro` vazam a cor de `Ele` dentro de `Ela`. Usar branco `#F2F4F7` no neutro, traço interno do visto sempre em `#101114` (garante contraste AA nos 6 estados) e halo radial de `12%` de `--mundo` sobre `#101114`.
2. **Peça 3D congelada:** Cápsula vazia descumpre o [BRIEFING.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md#L48). Manter o vidro único (`120 KB`) e carregar sob demanda 1 piso interno WebP (`~20 KB`) apenas do mundo escolhido.
3. **Título, rótulo e verbo do apoio:** Manter o `h2` fixo (`A IA organiza. / O médico decide.`), mas somar o nome do mundo ao rótulo superior (resolve daltonismo melhor que ícone de `24 px`). Cortar `"A IA arruma"` de todos os apoios: no Brasil, *"arrumar"* sugere *"dar um jeito / conseguir receita"*; usar sempre **"organiza"**.

| Mundo | Cor e fundo (base `#101114`) | Peça 3D (vidro único + piso `20 KB`) | Movimento (cartões e luz) | Rótulo (`h2` fixo) e texto de apoio |
|---|---|---|---|---|
| **Neutro** | Halo frio `#1E293B` (12%). Luz e vistos em `#F2F4F7` (sem lima `#C8F031`) | Grade ótica translúcida no piso do vidro (tira aspecto de comprimido) | Cartões em `1.100 ms`; luz sobe de `30%` a `65%` na passagem (não fica apagada) | `TECNOLOGIA COM REGRA` · *"Você responde no seu ritmo. A IA organiza os pontos. O médico lê tudo e decide."* |
| **Cabelo** | Halo e luz `#2DBE60` (7,8:1 nos detalhes) | Filete de hastes verdes translúcidas na base interna do tubo | Cartões em `1.100 ms`; onda de luz horizontal acompanhando a entrada | `TECNOLOGIA COM REGRA · CABELO` · *"Você relata queda, falhas e histórico. A IA organiza. O médico lê tudo e decide."* |
| **Vida sexual** | Halo e luz `#FF4D6D` (5,9:1 nos detalhes) | Prisma lapidado coral discreto no centro do tubo | Cartões em `1.100 ms`; 1 pulso suave (`40% → 85% → 55%`) sem piscar | `TECNOLOGIA COM REGRA · VIDA SEXUAL` · *"Você responde com sigilo, em qualquer tela. A IA organiza. O médico lê tudo e decide."* (corrige *"no seu celular"*) |
| **Sono e mente** | Halo `#7A5CFF`; texto e vistos em `#9B85FF` (6,5:1) | Névoa fosca baixa e arco lunar sutil dentro do vidro | **Desacelera para `1.600 ms`** (`ease-in-out`), respeitando a respiração lenta | `TECNOLOGIA COM REGRA · SONO E MENTE` · *"Você relata sono, rotina e cansaço mental. A IA organiza. O médico lê tudo e decide."* (inclui *mente*) |
| **Energia e hormônios** | Halo e luz `#FFB703` (10,8:1 nos detalhes) | Linha de horizonte curva iluminada na base do vidro | Cartões em `1.100 ms`; luz em subida diagonal a `25°` (não contra o fluxo) | `TECNOLOGIA COM REGRA · ENERGIA E HORMÔNIOS` · *"Você relata disposição, rotina e exames. A IA organiza. O médico lê tudo e decide."* |
| **Peso** | Halo e luz `#12B5A6` (7,4:1 nos detalhes) | Trilha milimetrada fina ao longo do piso do tubo | Cartões e feixe de luz em velocidade linear constante (`1.100 ms`) | `TECNOLOGIA COM REGRA · PESO` · *"Você relata histórico corporal, rotina e metas. A IA organiza. O médico lê tudo e decide."* |
