## 1. Notas

| Critério | Nota | Motivo (avaliação de [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-8/5-consenso.md)) |
|---|---|---|
| Clareza | 8/10 | Boa ordem entre dúvidas, chamada e rodapé, mas o seletor abaixo da faixa muda textos que já ficaram acima da tela no celular. |
| Originalidade | 7/10 | Resgata as cápsulas inteiras de [08-fechamento.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/08-fechamento.jpg), mas repete a mesma inclinação de 2° nos 3 mundos ativos e usa 5ª dúvida óbvia. |
| Viabilidade técnica | 9/10 | Recortes WebP (320 e 640 px) sem vídeo novo deixam a seção leve e reduzem combinações de teste nas áreas brancas. |
| Acessibilidade | 8/10 | Corrige o contraste nos 5 mundos e a sanfona, mas esquece de travar os 2° em 390 px e sem teste em leitor real (não verifiquei). |
| Conformidade com as travas | 9/10 | Respeita Anvisa e CFM nos textos, mas omite dados legais de e-commerce/LGPD no rodapé e o ícone de pílula do palco atual. |

## 2. As 5 melhorias de maior impacto

1. **Subir o seletor de mundos para o topo interno da faixa** (pílulas de `44 px` no desktop e `48 px` em `390 px`): quem toca num segmento vê título e botão mudarem logo abaixo, sem rolar de volta para cima.
2. **Botão único em contraste máximo e linha em pílula:** botão de `56 px` em `#101114` com letra `#FFFFFF` (`18,9:1`; invertido em Sono `#5035C6`) e pílula de `36 px` acima do título (`#101114` em Ele; `#FFF4E8` com borda `2 px #101114` em Ela).
3. **Saída direta nos mundos "Em breve":** fazer o botão `"Ver cuidados disponíveis"` (`56 px`, borda `2 px #101114`, fundo transparente) voltar na hora ao `neutro` ou rolar suave até `#s2` limpando `data-mundo`.
4. **Preços claros abaixo do botão (`14 px`):** `"Avaliação R$ 79 · Planos Mensal R$ 150 ou Anual 12x R$ 120"` (não verifiquei `plano-final.md`; confirmar com o Helio como a avaliação se liga à assinatura).
5. **Movimento próprio só no desktop (`>= 768 px`) e `0°` em `390 px`:** 1 ciclo de `2 s` — brisa lateral `±3 px` em Cabelo, brilho `0,8→1` atrás do vidro em Vida sexual e flutuação `-4 px` em Sono.

## 3. O que cortar

1. **Abertura em vídeo da cápsula e botão "Ver animação"** ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-8/5-consenso.md#L118), [6-astra-r3.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-8/6-astra-r3.md#L8)): repete a seção 2, pesa na rede móvel e distrai do botão `"Começar avaliação"`.
2. **Órbita de `48 s` no neutro e botão "Pausar animação" de `44 px`** ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-8/5-consenso.md#L70)): giro quase parado parece falha visual e cria parada extra no teclado; o leque estático de [08-fechamento.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/08-fechamento.jpg) funciona melhor.
3. **Os 5 ícones SVG novos em traço de `1,9 px`** ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-8/5-consenso.md#L86)): "capim" e "estrada" ficam ilegíveis em tamanho pequeno; o nome escrito do mundo já resolve o daltonismo.
4. **A 5ª dúvida dinâmica de molde repetido** ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-8/5-consenso.md#L43-L46)): perguntar `"Posso conversar sobre queda de cabelo na consulta online?"` diz o óbvio, empurra a faixa ao abrir a 5ª linha e multiplica aprovações médicas.
5. **Cor da linha nos botões e no sinal da sanfona** ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-8/5-consenso.md#L56-L65)): corta a tabela de exceções do Fable e troca o `×` colorido de [palco-8-1440-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-8-1440-ele.png) e [palco-8-1440-ela.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-8-1440-ela.png) pelo `−` neutro de [08-fechamento.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/08-fechamento.jpg).

## 4. Voto para Ele e Ela

1. **Voto — Candidata D (Etiqueta-pílula nos tons neutros da linha: tinta `#101114` em Ele e creme `#FFF4E8` em Ela):** A duplica todas as peças 3D, B usa caixa alta estreita que "grita" temas sensíveis e serifa próxima do luxo vetado em [BRIEFING.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md#L101), e C apaga a diferença na seção 8 por não haver foto.
2. **Motivo para o site todo:** `#101114` e `#FFF4E8` já pertencem às linhas ([BRIEFING.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md#L34)), nunca brigam com nenhuma das 5 cores de mundo e marcam presença sem duplicar vídeos 3D.
3. **Como aparece na seção 8:** pílula de `36 px` de altura (`16 px`, peso 700) acima do título — em Ele, fundo `#101114` com letra `#FFFFFF` (`"RedePill · Ele"`, borda `1 px #FFFFFF` em fundos escuros); em Ela, fundo `#FFF4E8` com letra `#101114` (`17,4:1`) e borda `2 px #101114` (`"RedePill · Ela"`).
4. **Divergência entre Fable e Astra:** cada um acertou metade — só texto solto do Astra muda uma letra (`Ele`/`Ela`) e passa despercebido antes do funil, mas o botão ameixa `#4B1D6B` + tangerina `#FF8A3D` do Fable sobre verde `#2DBE60` ou coral `#FF4D6D` mistura 3 cores vivas e derruba a leitura de `18,9:1` para `5,3:1`. Pílula destacada + botão neutro do Astra resolve os dois problemas.

## 5. Riscos que ninguém citou

1. **Itens obrigatórios ausentes no rodapé e nas dúvidas (E-commerce, LGPD e CFM):** faltam endereço físico e canal de atendimento (Decreto 7.962/2013), contato do Encarregado de Dados/DPO (LGPD, art. 41 — crítico em saúde), aviso `"Para maiores de 18 anos"`, direito de arrependimento em 7 dias (CDC) e aviso de que o médico pode indicar consulta presencial (Res. CFM 2.314/2022); não verifiquei `docs/compilado-negocio.md`.
2. **Ícone literal de comprimido no rodapé ao vivo:** [palco-8-1440-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-8-1440-ele.png), [palco-8-1440-ela.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-8-1440-ela.png) e [palco-8-390-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-8-390-ele.png) trazem uma pílula farmacêutica ao lado de `RedePill`; ninguém mandou removê-la, contrariando a regra "nunca remédio" ([BRIEFING.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md#L22)).
3. **Exposição em público e vazamento em logs de imagem/erro:** estampar `"Vida sexual"` em letras grandes sobre coral `#FF4D6D` constrange quem lê no transporte ou trabalho; além disso, scripts de erro de tela ou o pedido isolado de `capsula-vida-640.webp` gravam o pilar junto ao IP no servidor antes do consentimento.
4. **Buraco visual no 4G na troca em `180 ms`:** esconder 4 cápsulas em `180 ms` enquanto o WebP de `640 px` escolhido só baixa sob demanda deixa a faixa sem arte por até `1 s` em sinal móvel fraco.
5. **Frustração de "porta falsa" nos mundos Em breve:** deixar a pessoa tematizar o site inteiro em Energia ou Peso e ler até o fim só para ver `"Ainda não está disponível"` gera sensação de tempo perdido e abandono imediato.

## 6. Onde você discorda de como a seção fica em cada mundo

| Mundo | O que mudaria em relação à tabela `b` de [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-8/5-consenso.md#L34-L41) |
|---|---|
| Neutro | **Cor:** azul `#2340FF` com letra `#FFFFFF` nas duas linhas (manter ameixa `#4B1D6B` na faixa inteira em Ela quebra a regra de diferença única). **Peça 3D:** Energia e Peso menores (`150 px`, atrás) já com selo `"Em breve"`. **Movimento:** parada nas duas telas. **Apoio:** `"Você começa por um questionário antes da consulta online com médico."` |
| Cabelo | **Movimento:** trocar inclinação de `2°` por brisa lateral `±3 px` em `2 s` (1 vez no desktop, `0` em `390 px`; capim nunca cresce). **Título:** `"Cabelo: comece pela avaliação médica."` (não reduzir todo o pilar só a "queda" nem fechar com pergunta morna). |
| Vida sexual | **Peça 3D:** fixar `300 px` no desktop e `160 px` em `390 px`. **Movimento:** 1 pulso suave de brilho atrás do vidro (`0,8→1` em `1,8 s`, `0` em `390 px`). **Título · apoio:** `"Cuidado médico com discrição do início ao fim."` · `"Responda ao questionário em sigilo antes da consulta online com médico."` (protege quem lê perto de terceiros e evita repetir `"médico"`). |
| Sono e mente | **Movimento:** flutuação vertical `-4 px` em `2,4 s` como respiração (1 vez no desktop, `0` em `390 px`). **Título:** `"Sono e mente com avaliação médica."` (`"Como têm sido suas noites?"` esquece metade do pilar — mente). |
| Energia e hormônios | **Cor:** fundo âmbar-claro `#FFF3CC` com borda `2 px #FFB703` e letra `#101114` (`17,0:1`), tirando a cara de faixa de alerta rodoviário e marcando visualmente o estado inativo. **Apoio:** `"Este cuidado abre em breve. Hoje você já pode escolher Cabelo, Vida sexual ou Sono e mente."` |
| Peso | **Cor:** fundo água-clara `#E0F7F5` com borda `2 px #12B5A6` e letra `#101114` (`16,9:1`). **Peça 3D:** estrada entre colinas **sem números de fita métrica** (as marcações de medida vistas em [08-fechamento.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/08-fechamento.jpg) encostam em pressão corporal). **Apoio:** igual ao ajustado em Energia. |
