## 1. NOTAS

| Critério | Nota | Motivo |
|---|---:|---|
| Clareza | 8,0 | Separar Avaliação e Acompanhamento resolve o erro principal, mas cartões selecionáveis antes da anamnese ainda confundem sobre o que é cobrado hoje. |
| Originalidade | 6,5 | O recorte do terrário preserva o conceito sem poluir o preço, porém a seção fica bem próxima de uma tabela comum de assinatura. |
| Viabilidade técnica | 8,5 | Recortes WebP e configuração única cabem no MVP de 10 dias; sobra retrabalho nos degraus CSS de 40/88 px e nos 5 micro-movimentos. |
| Acessibilidade | 6,0 | Acerta em manter texto em `#101114` sobre `#FFFFFF`, mas viola WCAG 1.4.11 (ícones/bordas em 3 cores abaixo de 3:1) e varia o corpo entre 16 e 18 px. |
| Conformidade legal | 6,5 | Cumpre Anvisa 96/2008 e separa o remédio, mas ignora o risco de o abatimento dos R$ 79 violar CFM 2.336/2023 e o CDC. |

## 2. AS 5 MELHORIAS DE MAIOR IMPACTO

1. **Criar tokens escurecidos para ícones, filete e borda (WCAG 1.4.11 ≥ 3:1).** Sobre `#FFFFFF`, substituir `#2DBE60` (2,43:1), `#12B5A6` (2,57:1) e `#FFB703` (1,75:1) em vistos, filete de `3 px` e bordas por `#16793B`, `#0B7A70` e `#9A6300` (ou fixar vistos em `#0A7F55` e bordas em `#101114`). Por quê: a proposta checou só texto e deixou elementos gráficos funcionais reprovando em contraste.
2. **Remover os degraus de 40 e 88 px e alinhar as duas etapas no mesmo plano.** Colocar Etapa 1 e Etapa 2 na mesma linha (`gap: 24 px` desktop, `16 px` no celular de 390 px), cartões `#FFFFFF` com borda `1 px solid #D9DFE7`, selos `"1 · Agora"` e `"2 · Se o médico indicar"` e uma seta entre eles. Por quê: blocos CSS chapados (como em [palco-6-1440-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-6-1440-ele.png)) parecem gráfico de preço crescente e quebram o eixo de leitura.
3. **Trocar os cartões selecionáveis (radio) por exibição informativa + CTA explícito.** Tirar a escolha Mensal/Anual e o recálculo dinâmico de `"A conta"` da landing. Escrever acima do botão: `"Hoje você paga só a avaliação: R$ 79. A assinatura só começa se o médico indicar e você confirmar."` e usar botão `"Começar minha avaliação — R$ 79"`. Por quê: evita que o usuário ache que vai comprometer R$ 1.440 no primeiro clique.
4. **Fixar a cápsula no cabeçalho nas duas larguras, com selo de mundo e saída.** Posicionar o recorte parado (`96 × 162 px` desktop; `64 × 110 px` celular) à direita do título, sem base de acrílico, junto da faixa `[Ícone 20 px] Cuidado: Cabelo · Trocar`. Por quê: encerra a disputa de [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-6/5-consenso.md) e [6-astra-r3.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-6/6-astra-r3.md), vinculando o mundo à oferta toda.
5. **Nomear os cuidados abertos nos mundos "Em breve" e diferenciar o botão.** Em Energia e Peso, usar faixa `#FFF8E6` com borda `#9A6300` e texto: `"Energia e hormônios ainda não abriu. Estes preços valem para Cabelo, Vida sexual e Sono e mente."` Trocar o botão para contorno `2 px solid #101114`: `"Escolher um cuidado disponível"`. Por quê: impede pagamento indevido por cuidado indisponível.

## 3. O QUE CORTAR

1. **Degraus de 40 e 88 px e base de acrílico de 8 px no celular.** Não reproduzem o vidro 3D de [06-precos.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/06-precos.jpg) em CSS puro e aumentam a altura vertical no celular sem informar nada.
2. **Os cinco micro-movimentos de 600 ms na cápsula.** O consenso pede recortes WebP parados ("nenhum vídeo novo"), mas a tabela de mundos lista capim ondulando, nuvem deslizando e reflexo na curva. Em Preços, a cápsula deve ficar imóvel (apenas `opacity` de `200 ms` na troca de mundo).
3. **Cartões "de marcar" para Mensal e Anual na landing.** A escolha da periodicidade pertence ao pós-avaliação ou ao pagamento; na página inicial, se o Anual entrar em teste, deve aparecer apenas como comparação estática.
4. **Corpo de texto diferente entre linhas (`16 px` em Ele vs `18 px` em Ela).** Quebra a paridade de altura dos cartões e penaliza a leitura em Ele; padronizar `16 px` mínimo (`17 px` ideal) nas duas linhas.
5. **Cores exclusivas da linha no estado neutro.** Manter ameixa/tangerina ou azul/lima só no neutro contraria a escolha da candidata B e duplica a lógica visual.

## 4. VOTO ELE E ELA

- **Escolha: Candidata B (tipografia dos títulos)**, com os ajustes de corpo uniforme e neutro sem cor de linha.
- **Motivo:** É a única que não gera choque cromático com os cinco mundos saturados (A colide feio em âmbar `#FFB703` + lima `#C8F031` e coral `#FF4D6D` + tangerina `#FF8A3D`, além de ameaçar dobrar o 3D; C descumpre o pedido do Helio no [BRIEFING.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md)).
- **Nesta seção:** Muda só o título `<h2>`: em Ele, `"PREÇO CLARO, SEM SURPRESA"` (`Archivo`, largura 75, peso `800`, caixa alta); em Ela, `"Preço claro, sem *surpresa*"` (`Archivo`, largura 100, peso `700`, `"surpresa"` em `Fraunces` itálico). Cifras (`tabular-nums`), rótulo "Inclui / Fica fora", cor do mundo, cápsula e botão ficam iguais.

## 5. RISCOS QUE NINGUÉM CITOU

1. **Regulação (CFM 2.336/2023) e CDC no abatimento dos R$ 79:** Vincular o valor da consulta a desconto na 1ª mensalidade pode ser interpretado como promoção de ato médico ou venda casada (CDC art. 39, I). A revisão jurídica precisa avaliar o abatimento, não só a devolução.
2. **CDC art. 49 (arrependimento em 7 dias) e multa do Anual:** Anunciar `"R$ 360 a menos"` sem cravar como funciona a saída no meio do ano — nem o arrependimento de 7 dias após consulta já feita — gera disputa e estorno no Asaas.
3. **Privacidade em logs de imagem e CDN:** Mesmo fora da URL da página, carregar `capsula-vida-sexual.webp` expõe o sintoma em logs de CDN/Vercel, operadora e monitor de erros. Nomear arquivos com códigos neutros (`m1.webp` a `m5.webp`).
4. **Desempenho no 4G com a fonte extra de Ela:** Carregar `Archivo` variável + `Fraunces` itálico atrasa o LCP se não houver subconjunto latino e carregamento condicional de `Fraunces` só em `/ela`. O peso real no 4G em [index.html](file:///C:/Projetos/RedePill/layout/site-conceito/index.html) eu não verifiquei.
5. **Produção e leitura no celular (`56 × 96 px`):** Descontando vidro e cerâmica, a cena interna fica em cerca de `44 × 44 px`, onde pente e fita-estrada viram borrão; subir para `64 × 110 px` ou simplificar a silhueta. A nitidez real dos recortes em 390 px eu não verifiquei.

## 6. ONDE VOCÊ DISCORDA DE COMO A SEÇÃO FICA EM CADA MUNDO

| Mundo | Posição e mudanças propostas |
|---|---|
| Neutro | **Discordo (cor e 3D):** usar o mesmo detalhe neutro em Ele e Ela (`#101114` e vistos `#0A7F55`). Trocar a paisagem de "chão e horizonte" (parece Energia/Peso em tamanho pequeno) por cápsula translúcida limpa com luz suave, sem cenário. |
| Cabelo | **Discordo (cor, movimento e texto):** trocar `#2DBE60` nos vistos/filete por `#16793B`. Cortar a ondulação do capim (WebP parado). Retirar `"cobre os demais cuidados"` até definição comercial; usar `"Você pode começar por Cabelo. A avaliação custa R$ 79 e o acompanhamento tem preço único."` |
| Vida sexual | **Discordo (movimento):** `#FF4D6D` passa em 3:1 para ícones (`3,21:1`), mas cortaria o pulso de luz para manter coerência com o recorte estático. Peça 3D e texto: concordo. |
| Sono e mente | **Discordo (movimento):** `#7A5CFF` passa em 3:1 (`4,37:1`), mas cortaria o deslize de 4 px da nuvem (pede camadas extras sem ganho em Preços). Peça 3D e texto: concordo. |
| Energia e hormônios | **Discordo (cor, movimento e texto):** trocar `#FFB703` nos detalhes por `#9A6300` e usar faixa `#FFF8E6` no aviso. Cortar a subida de luz. Nomear explicitamente `Cabelo, Vida sexual e Sono e mente` e mudar o botão para `"Escolher um cuidado disponível"`. |
| Peso | **Discordo (cor, movimento, 3D e texto):** trocar `#12B5A6` nos detalhes por `#0B7A70`. Cortar o reflexo na curva. Simplificar o traço da fita-estrada para leitura no celular e aplicar o mesmo texto/botão explícito de Energia. |
