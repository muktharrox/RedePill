## 1. Notas

O consenso em [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-3/5-consenso.md) acerta ao tirar o controle deslizante de [palco-3-1440-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-3-1440-ele.png) e abrir o tubo fechado de [03-como-funciona.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/03-como-funciona.jpg).

| Critério | Nota | Motivo |
|---|---|---|
| Clareza | 7 | Alinha os 4 passos, mas terminar o trilho em "Receita" omite por que o serviço é assinatura e mistura Avaliação (R$ 79) com plano mensal. |
| Originalidade | 6 | O trilho aberto funciona, mas a candidata B ("Como *funciona*") é tímida e os fundos pastel chapados empobrecem a arte 3D. |
| Viabilidade técnica | 6 | Cortar vídeo ajuda, mas 11 vidros 3D transparentes abaixo de 40 KB mancham em 6 fundos e a largura estoura em [palco-3-390-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-3-390-ele.png). |
| Acessibilidade | 6 | Corrige o texto apagado de [palco-3-1440-ela.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-3-1440-ela.png), mas reprova no contraste 3:1 das luzes do trilho e esconde o tracejado do leitor de tela. |
| Conformidade com as travas | 8 | Tira prazos sem lastro e a pílula deitada, mas o itálico serifado flerta com editorial e as faixas de estrada em Peso anulariam o tracejado condicional. |

## 2. As 5 melhorias de maior impacto, em ordem

1. **Refazer a conta de largura no celular e igualar as redomas:** no desktop (`1440 px`), usar 4 redomas iguais de `136 x 164 px` (destacar o passo 3 só com anel de `2 px` em `#101114` ou `#4B1D6B`, sem misturar `120 px` e `156 px` que entortam o trilho). Em `390 px` (margens de `20 px`), eliminar a faixa extra de `64 px` da cápsula e usar coluna única de `72 px` (redomas de `64 x 76 px` sobre trilho de `4 px`), deixando `262 px` para o texto aguentar zoom de 200%.
2. **Corrigir o contraste visual do trilho e clarear os fundos:** trocar os fundos saturados (`#9BE8B4`, `#FFB3C0`, `#C4B5FF`) por tons de 95% de luz (`#ECFBF1`, `#FFF5F6`, `#F4F2FF`) com texto `#101114`. Desenhar o trilho em `#10111438` (`2 px`), o trecho 3⇢4 tracejado (`3 px`, traço `8 px` / vão `6 px`) e o contorno ativo (`3 px`) em `#101114` (Ele) ou `#4B1D6B` (Ela), deixando a cor do mundo só num halo externo de `6 px` em `220 ms` — hoje `#2DBE60` sobre `#9BE8B4` dá `1,62:1` (mínimo exigido: `3:1`).
3. **Separar Avaliação (R$ 79) da Assinatura e tirar a Receita do papel de prêmio final:** mudar o aviso do topo para *"Avaliação médica por R$ 79. Consulta e assinatura não garantem receita: quem decide é o médico."* No passo 4, incluir exames ou avaliação presencial como saídas possíveis e adicionar abaixo do trilho uma faixa de `44 px` em `#FFFFFF` (borda `1 px` `#1011141F`, raio `12 px`) explicando que a assinatura (`12x de R$ 120` ou `R$ 150/mês`) só entra quando há acompanhamento contínuo.
4. **Aumentar a cápsula no desktop e animar por CSS em `240 ms`:** subir a cápsula viajante para `72 x 96 px` no desktop (dando `72 x 44 px` úteis à paisagem), mover via CSS `animation-timeline: view()` sem evento `scroll` em JavaScript e unificar a chegada da redoma em `240 ms` (elevação de `4 px`, `0 ms` em pausa ou movimento reduzido), pois efeitos de `480–560 ms` somem numa rolagem comum de `250 ms`.
5. **Explicitar preço no botão e condição no leitor de tela:** usar botão *"Começar avaliação · R$ 79"* com `52 px` de altura, padding `0 28 px`, raio `999 px`, fundo `#101114` (Ele) / `#4B1D6B` (Ela), texto `#FFFFFF` (`16 px`) e foco de `3 px` em `150 ms`. No passo 4, inserir texto oculto para leitor de tela (*"Etapa condicional, depende de indicação médica:"*) para compensar o `aria-hidden` do trilho.

## 3. O que cortar

1. **Os 3 enfeites 3D no trilho (pente, arco de vidro, lua) e 3 texturas SVG:** somam 6 peças que poluem a leitura clínica e competem com as redomas sem ajudar a entender o processo.
2. **A cápsula móvel no celular (`48 x 64 px`) e a ideia de prendê-la a 55% da tela:** a paisagem fica com `48 x 30 px` (vira mancha de comprimido bicolor), rouba espaço de texto e arrisca cobrir a condição da receita, como alerta [6-astra-r3.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-3/6-astra-r3.md).
3. **As microanimações diferentes por mundo (capim `280 ms`, pulso `360 ms`, nuvem `4 px` em `480 ms`):** deslizar `4 px` dentro de uma miniatura durante a rolagem parece falha de tela, não respiração.
4. **A fonte serifada itálica da candidata B (`Como *funciona*`):** baixa arquivo extra de fonte no 4G só para uma palavra em Ela, encosta na trava contra serifa editorial de [BRIEFING.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md) e põe ênfase insinuante no verbo *"funciona"*.
5. **As redomas de vidro pré-recortadas em WebP abaixo de `40 KB`:** vidro 3D transparente barato cria borda esbranquiçada sobre fundo colorido; renderize só os 4 objetos opacos e desenhe a cúpula de vidro uma vez em CSS/SVG (`2 KB`).

## 4. Voto Ele e Ela

**Voto: D — Cor estrutural de ancoragem e superfície neutra da linha**, mantendo a cápsula 3D de cerâmica branca única e 100% da cor viva para o mundo.

| Linha | Cor de estrutura (botões, anel ativo, trilho, selo) | Superfície neutra | Contraste |
|---|---|---|---|
| Ele | Tinta `#101114` com texto `#FFFFFF` | Névoa `#F2F4F7` | `18,9:1` no botão / `17,1:1` no fundo |
| Ela | Ameixa `#4B1D6B` com texto `#FFFFFF` | Creme `#FFF4E8` | `12,4:1` no botão / `11,5:1` no fundo |

1. **É marcante na página inteira:** ao contrário da B (que some assim que o título sai da tela), botões, bases, cabeçalho e superfícies mudam o clima entre Ele e Ela na hora.
2. **Salva a identidade da Ela sem brigar com os 5 mundos:** preserva ameixa e creme de [BRIEFING.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md) sem usar tangerina `#FF8A3D` (que bate `2,1:1` com creme e briga com coral e âmbar).
3. **Custo zero de 3D e de fonte:** não dobra renders como a A e não carrega fonte extra nem cria clichê masculino/feminino de letra como a B.

## 5. Riscos que ninguém citou

1. **Privacidade por rede e scripts na página:** carregar só `capsula-vida-sexual.webp` quando a pessoa escolhe o tema entrega o segmento para redes Wi-Fi, provedores e qualquer script externo via lista de recursos do navegador (`PerformanceResourceTiming`), mesmo sem mudar a URL; use nomes neutros por código hash.
2. **Regulação médica (Res. CFM 2.314/2022 e Portaria 344/98):** o fluxo omite que o médico pode exigir exame ou consulta presencial, que telemedicina não atende urgência e que certos controlados (comuns em Sono e Peso) têm restrições para receita simples por QR.
3. **LGPD Art. 11 e 20 na etapa 2 ("A IA organiza"):** organizar sintomas com IA antes do médico trata dado sensível de saúde; exige aviso claro antes da etapa 1 e garantia de que o médico vê as respostas originais sem corte.
4. **Acessibilidade de sentido no leitor de tela:** com o trilho em `aria-hidden`, quem ouve a lista ordenada `<ol>` entende o passo 4 (Receita) como consequência automática dos passos 1 a 3, perdendo o alerta visual do tracejado.
5. **Tremor de rolagem no navegador do celular:** calcular posição entre `90%` e `35%` da altura da janela em JS faz a peça saltar quando a barra de endereço do Android/iOS recolhe no meio do toque.

## 6. Onde você discorda de como a seção fica em cada mundo (neutro, cabelo, vida sexual, sono e mente, energia e hormônios, peso)

| Mundo | O que está errado no consenso | O que fazer no lugar |
|---|---|---|
| Neutro | Indecisão entre lima `#C8F031` (cor de Ele, cansa a vista e invade Ela) e cinza chapado `#F2F4F7` (apaga o vidro). | Fundo da linha (`#F2F4F7` Ele / `#FFF4E8` Ela) com sombra suave `0 12px 28px #1011141A` sob as bases para destacar o vidro; passo 1: *"Você responde sobre saúde, histórico e rotina."* |
| Cabelo | Fundo menta `#9BE8B4` tinge o vidro médico, pente sobre o trilho polui e a legenda fala só de "queda". | Fundo `#ECFBF1`, cor `#2DBE60` só no halo ativo, sem pente no trilho; passo 1: *"Você conta o que mudou no seu cabelo e seu histórico de saúde."* |
| Vida sexual | Fundo rosa-bebê `#FFB3C0` destoa na linha Ele e infantiliza o tema; arco de vidro sobre vidro some. | Fundo quase branco `#FFF5F6` com detalhe discreto em `#FF4D6D`, sem arco extra; passo 1: *"Você responde às perguntas em particular, no seu ritmo."* |
| Sono e mente | Legenda cita só dormir (esquece "mente") e fundo `#C4B5FF` é claro demais para tema noturno. | Fundo `#F4F2FF` com acento `#7A5CFF`, sem lua no trilho; passo 1: *"Você conta como estão seu sono, sua rotina e sua mente."* |
| Energia e hormônios | Deixaram sem desenho real e previram amarelo forte `#FFD75E`, onde `#FFB703` não tem leitura (`1,75:1`). | Enquanto "Em breve", manter `neutro`. Ao abrir: fundo marfim `#FFF9EB`, trilho com borda `#101114` e passo 1 sobre disposição e exames recentes. |
| Peso | Previram "faixas de estrada" no trilho, o que imita e destrói o tracejado exclusivo da receita condicional (3⇢4). | Enquanto "Em breve", manter `neutro`. Ao abrir: fundo `#EEFAF8`, estrada só dentro da cápsula, trilho 1–3 contínuo em `#101114` e passo 1 sem meta de quilos. |
