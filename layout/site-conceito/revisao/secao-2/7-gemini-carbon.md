## 1. Notas

| Critério | Nota | Motivo |
|---|---|---|
| Clareza | 6,5 | Separa bem espiar de escolher, mas cria um segundo topo de 8+4 colunas e repete o mesmo texto genérico em Ele e Ela. |
| Originalidade | 7,5 | Preserva as cápsulas de [02-tratamentos.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/02-tratamentos.jpg), mas descaracteriza o terrário com base preta em Ele e enfeites colados sobre a foto. |
| Viabilidade técnica | 4,0 | Clipe único "abre e fecha" de `300 kB` perde os quadros livres de [capsulas-3d.js](file:///C:/Projetos/RedePill/layout/site-conceito/capsulas-3d.js#L219-L232), engasga ao fechar no meio e gera mais de 60 arquivos para 10 dias úteis ([plano-final.md](file:///C:/Projetos/RedePill/layout/plano/plano-final.md#L73)). |
| Acessibilidade | 5,0 | Põe o botão `"Começar avaliação"` dentro de outro botão ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-2/5-consenso.md#L43) e [L91](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-2/5-consenso.md#L91)), esquece os `18 px` de Ela ([plano-final.md](file:///C:/Projetos/RedePill/layout/plano/plano-final.md#L54)) e usa bolinha tangerina `#FF8A3D` sobre creme `#FFF4E8` (`2,16:1`). |
| Conformidade com as travas | 6,0 | Evita prometer resultado, mas a cerâmica tinta `#101114` no painel âmbar `#FFB703` cai em "preto com dourado" ([BRIEFING.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md#L101)) e trata Sono como 100% liberado sem ressalva de controlados. |

## 2. As 5 melhorias de maior impacto

1. **Expandir o cartão na própria fileira de 5 colunas e separar o botão de escolha do botão de avanço.**
   - **Onde:** [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-2/5-consenso.md#L43) (itens `b` e `d.9`), [index.html](file:///C:/Projetos/RedePill/layout/site-conceito/index.html#L137-L192) e [pagina.css](file:///C:/Projetos/RedePill/layout/site-conceito/pagina.css#L382-L388).
   - **O que mudar:** Manter os 5 cartões lado a lado com `500 px` de altura, dando `34%` da largura ao cartão escolhido e `16,5%` a cada um dos outros quatro. Dentro de cada item da lista, deixar o botão do cartão só para escolher o mundo e abrir ao lado um quadro branco separado (`#FFFFFF`, canto `20 px`, respiro interno `20 px`) com a pergunta, o apoio e o link `"Começar avaliação"` (`48 px` de altura).
   - **Por quê:** O desenho de 8+4 colunas duplica o Topo, esmaga 4 cápsulas verticais (`540×960`) em tiras de ~`114 px`, solta textos sobre cores vivas sem fundo e coloca botão dentro de botão (código inválido que quebra leitores de tela).
2. **Separar as perguntas e frases de apoio entre Ele e Ela, aplicando `18 px` na linha Ela.**
   - **Onde:** [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-2/5-consenso.md#L48-L52) e [pagina.css](file:///C:/Projetos/RedePill/layout/site-conceito/pagina.css#L420-L426).
   - **O que mudar:** Ter duas versões de texto por mundo e subir o texto de apoio de `16 px` para `18 px` em Ela ([plano-final.md](file:///C:/Projetos/RedePill/layout/plano/plano-final.md#L54)). Exemplo em Vida sexual — Ele: *"Mudou a ereção, o controle ou a vontade?"*; Ela: *"Secura, desconforto ou queda na libido?"*. Exemplo em Sono — Ela: *"Acorda no calorão ou com a cabeça cheia?"*.
   - **Por quê:** Usar *"desejo ou desempenho"* nas duas linhas tem cara de anúncio masculino e ignora a perimenopausa (40 a 55 anos), maior espaço vazio do mercado ([compilado-negocio.md](file:///C:/Projetos/RedePill/docs/compilado-negocio.md#L42)).
3. **No celular (`390 px`), separar visualmente os 3 cuidados disponíveis dos 2 "Em breve".**
   - **Onde:** [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-2/5-consenso.md#L87-L88), [palco-2-390-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-2-390-ele.png) e [pagina.css](file:///C:/Projetos/RedePill/layout/site-conceito/pagina.css#L764-L766).
   - **O que mudar:** Mostrar no topo 3 faixas de `88 px` (miniatura `64×64 px`, nome em `18 px`, bolinha com seta `40×40 px`) que crescem até `340 px` ao toque (não `400 px`, para sobrar a próxima faixa na tela). Abaixo do subtítulo *"Em breve · ainda sem consulta"* (`14 px`), listar Energia e Peso com `72 px`, fundo névoa `#F2F4F7`, borda tracejada e **sem seta**.
   - **Por quê:** Cinco faixas coloridas seguidas levam ao toque frustrado em Energia e Peso (falha apontada em [6-astra-r3.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-2/6-astra-r3.md#L14), mas mantida no layout).
4. **Manter vídeos só de ida (quadro a quadro) para os 3 mundos ativos no computador e só fotos no celular.**
   - **Onde:** [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-2/5-consenso.md#L77) e [L104](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-2/5-consenso.md#L104), e [capsulas-3d.js](file:///C:/Projetos/RedePill/layout/site-conceito/capsulas-3d.js#L44-L48).
   - **O que mudar:** Trocar `preload = "auto"` por `preload = "none"` em [capsulas-3d.js](file:///C:/Projetos/RedePill/layout/site-conceito/capsulas-3d.js#L48). Carregar na entrada só as 5 fotos fechadas leves em `.avif` (~`125 kB` somadas). No computador com rede boa, baixar apenas os **3 vídeos** dos mundos disponíveis (`432×768`, `24 fps`, todos os quadros independentes, ~`320 kB` cada) quando a seção chegar perto da tela. No celular, trocar foto fechada por aberta em `280 ms`.
   - **Por quê:** Vídeo comprimido comum de "abre e fecha" trava até `300 ms` ao pular para a metade final quando o mouse sai antes de abrir tudo.
5. **Corrigir o contraste da bolinha da linha Ela e recolocar a frase de apoio do quadro original.**
   - **Onde:** [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-2/5-consenso.md#L32) e [L62-L63](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-2/5-consenso.md#L62-L63), [02-tratamentos.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/02-tratamentos.jpg) e [index.html](file:///C:/Projetos/RedePill/layout/site-conceito/index.html#L134).
   - **O que mudar:** Na pílula creme `#FFF4E8` de Ela, trocar a bolinha tangerina `#FF8A3D` (`2,16:1` contra o creme, abaixo do mínimo de `3:1` para botões) por bolinha ameixa `#4B1D6B` com seta creme (`11,5:1`) e borda tangerina de `2 px` na pílula. Mudar `<p class="tit-palco">` para `<h2>` (`44 px` no computador, `30 px` no celular) com *"Cada cuidado começa com uma avaliação."* (`18 px`, `#4A5160`) alinhada à direita.
   - **Por quê:** Devolve o contexto perdido em [palco-2-1440-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-2-1440-ele.png) e garante leitura para quem tem baixa visão.

## 3. O que cortar

- **Cerâmica tinta `#101114` na cápsula de Ele ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-2/5-consenso.md#L65)):** dobra toda a produção 3D do site, mata a cápsula branca de [BRIEFING.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md#L22) e cria cara de perfume de luxo no painel âmbar.
- **Pacote de "15 imagens em 2 tamanhos + 5 vídeos juntos ou nenhum" ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-2/5-consenso.md#L77) e [L106](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-2/5-consenso.md#L106)):** gera 60 arquivos por receio exagerado de baixar foto pública do próprio site. Bastam **8 imagens** (fechada e aberta dos 3 ativos + fechada dos 2 "Em breve") e **3 vídeos**.
- **Animações desenhadas por cima da foto 3D ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-2/5-consenso.md#L48-L52): 5 folhas cruzando, nuvem e tracejado):** ficam com aparência artificial de adesivo sobre render de estúdio.
- **Onda circular de cor de `600 ms` + rearranjo de `450 ms` ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-2/5-consenso.md#L81)):** soma mais de 1 segundo de transição pesada na página inteira; troque por transição simples de cor em `250 ms`.
- **Campo "Avise-me" nos painéis "Em breve" ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-2/5-consenso.md#L134)):** guardar WhatsApp/e-mail ligado a "Peso" ou "Hormônios" cria dado sensível de saúde na LGPD sem produto ativo.

## 4. Voto na candidata Ele e Ela

**Voto: D — Mudar só o chassi sólido dos controles (tinta + lima em Ele; creme + ameixa + contorno tangerina em Ela), mantendo a cápsula 3D de cerâmica branca igual nas duas linhas.**

Hoje [palco-2-1440-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-2-1440-ele.png) e [palco-2-1440-ela.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-2-1440-ela.png) são quase idênticos: C falha porque aqui não há foto, B muda só o título (e usa serifa editorial barrada nas travas) e A duplica o 3D com risco de "preto com dourado". A candidata D cria diferença visual imediata só com CSS e texto, usando um único jogo de cápsulas:

| Peça na Seção 2 | Linha Ele | Linha Ela |
|---|---|---|
| Fundo e título `h2` | Névoa `#F2F4F7`, título tinta `#101114` em Archivo estreita (largura 75%, caixa alta) | Creme `#FFF4E8`, título ameixa `#4B1D6B` em Archivo larga (largura 100%, caixa normal) |
| Pílula nos 5 cartões | Fundo tinta `#101114`, nome branco, bolinha lima `#C8F031` com seta tinta (`14,3:1`) | Fundo creme `#FFF4E8`, borda tangerina `#FF8A3D` (`2 px`), nome e bolinha ameixa `#4B1D6B` com seta creme (`11,5:1`) |
| Cápsula 3D e cor do cartão | Cerâmica branca + vidro + cor do mundo (mesmo arquivo) | Cerâmica branca + vidro + cor do mundo (mesmo arquivo) |
| Quadro aberto ao escolher | Texto em `16 px` com dor masculina (*"Notou entradas ou falha no topo?"*) | Texto em `18 px` com dor feminina (*"Fios mais ralos ou queda no banho?"*) |

## 5. Riscos que ninguém citou

- **Regulação:** "Sono e mente" entra como 100% disponível, mas zolpidem exige notificação azul local e antidepressivos pedem receita integrada ao sistema da Anvisa ([compilado-negocio.md](file:///C:/Projetos/RedePill/docs/compilado-negocio.md#L26) e [L940-L945](file:///C:/Projetos/RedePill/docs/compilado-negocio.md#L940-L945)); além disso, a **fita métrica** na cápsula de Peso ([02-tratamentos.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/02-tratamentos.jpg)) insinua redução estética de medidas (risco na Res. CFM 2.336/2023, art. 11, XVI).
- **Privacidade:** o plano mantém rastreadores de anúncio nas páginas públicas `/ele` e `/ela` ([compilado-negocio.md](file:///C:/Projetos/RedePill/docs/compilado-negocio.md#L836)); os scripts da Meta e do TikTok capturam sozinhos o texto dos botões clicados e rótulos próximos — ao mudar o topo para *"Vida sexual · Trocar"* e clicar em *"Começar avaliação"*, o tema vaza para o anunciante mesmo sem ir ao endereço.
- **Desempenho no 4G:** [index.html](file:///C:/Projetos/RedePill/layout/site-conceito/index.html#L139-L190) ainda carrega 10 fotos antigas (`escolhidas/r-*.jpg`, `2,07 MB`) escondidas só com transparência zero em [capsulas-3d.css](file:///C:/Projetos/RedePill/layout/site-conceito/capsulas-3d.css#L19-L22), que baixam junto com o 3D ao rolar; e 5 vídeos ativos juntos com recorte oval e efeito de luz estouram o limite de vídeos simultâneos do iPhone (deixando cartões pretos).
- **Acessibilidade:** como o foco do teclado já dispara a abertura ([capsulas-3d.js](file:///C:/Projetos/RedePill/layout/site-conceito/capsulas-3d.js#L148-L155)), atravessar a seção com Tab aciona 5 animações seguidas; e a altura fixa de `500 px` que corta sobras ([pagina.css](file:///C:/Projetos/RedePill/layout/site-conceito/pagina.css#L385)) esconde parte do texto com zoom de 200%.
- **Produção dos vídeos 3D:** os clipes vieram de gerador de vídeo por IA ([COORDENACAO-3D.md](file:///C:/Projetos/RedePill/layout/site-conceito/COORDENACAO-3D.md#L10)), sem cena 3D editável — pedir "só trocar a base para preta ou ajustar a sombra" gera outra cápsula diferente; e usar a cor pura do briefing no painel cria uma auréola oval na borda do vídeo ([capsulas-3d.css](file:///C:/Projetos/RedePill/layout/site-conceito/capsulas-3d.css#L6-L10)), porque cada navegador muda o tom do MP4.

## 6. Onde você discorda de como a seção fica em cada mundo

| Mundo | Posição sobre a proposta de [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-2/5-consenso.md#L47-L52) |
|---|---|
| Neutro | Não feche Sono e mente de volta após abrir 35%: mantenha **uma** cápsula disponível entreaberta em repouso (como em [02-tratamentos.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/02-tratamentos.jpg)), senão os 5 cartões viram peças mudas. |
| Cabelo | Corte as 5 folhas voando e troque a pergunta fria (*"Quer conversar sobre queda de cabelo?"*) pela dor direta de cada linha (*"Notou entradas ou falha no topo?"* em Ele; *"Fios mais ralos ou queda no banho?"* em Ela). |
| Vida sexual | Tire *"desempenho"* da linha Ela e crave sigilo explícito no texto de apoio das duas linhas (*"Conversa reservada com médico e receita digital discreta, se indicada."*). |
| Sono e mente | Não apresente o mundo sem filtro clínico: avise no apoio que o cuidado inicial é para insônia e ansiedade leve (*"Sem receita de tarja preta pela internet"*) e inclua calorão noturno em Ela. |
| Energia e hormônios | Corte a "fresta de 40%" e o sol subindo: cuidado indisponível deve ficar **100% fechado e sem seta**, avisando que entra na próxima fase por exigir exames de sangue. |
| Peso | Corte a fresta de 40%, corte o tracejado andando e troque a **fita métrica** da cápsula por estrada e bússola entre colinas, sem sugerir medida corporal. |
