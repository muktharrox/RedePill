# Seção 4 · IA e médico: proposta de melhoria

Revisão feita por Fable e Astra (3 rodadas) e avaliada por Gemini Carbon e Gemini Neon. Todas as rodadas rodaram sem falha. Arquivos de apoio na mesma pasta, de `1-fable-revisao.md` a `7-gemini-neon.md`.

## Resumo

1. A mensagem está certa e fica: "A IA organiza. O médico decide.", em fundo escuro, com os 3 direitos.
2. O que falha é a cena: a cápsula virou uma pílula cinza, a zona "Suas respostas" termina vazia e o médico nunca recebe nada.
3. A seção promete a recusa da IA, mas não diz onde a pessoa recusa nem o que a IA é proibida de fazer.
4. Nos mundos, a seção continua escura. O mundo entra como luz, ícone, padrão e nome no rótulo. O título nunca muda.
5. Ele e Ela ficou sem maioria: 4 modelos, 4 respostas. Três deles pedem um selo com o nome da linha.

## 1. O que funciona hoje e fica

1. O título e os 3 direitos em lista curta (`index.html` 228 a 233).
2. O fundo tinta `#101114`. Ele marca o "bastidor" do serviço.
3. Cartões em HTML, animados só com `transform` (`pagina.js` 403 a 408). Leve, sem vídeo.
4. Silhueta cinza no crachá, dentro da trava do rosto.
5. Cabeçalho em 2 colunas (título à esquerda, direitos à direita) com a cena larga embaixo.

## 2. Problemas, em ordem de impacto

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | A recusa da IA é prometida, mas não tem caminho | `index.html` 232 e 256: o único botão é "Repetir" | Gaveta de abrir e fechar sob os direitos: "Onde escolho seguir sem IA?". Resposta: "Na avaliação, antes da primeira pergunta. Aqui na página nada é ligado nem desligado." |
| 2 | A cápsula-túnel é uma pílula cinza de 230 × 108 px | `pagina.css` 485 a 492; `palco-4-1440-ele.png` contra `04-ia-medico.jpg` | Vidro de estúdio em 2 camadas, com cerca de 340 × 160 px. Os cartões passam entre as camadas. A luz é uma camada de CSS |
| 3 | "Suas respostas" termina como caixa vazia e a pilha para longe do médico | `pagina.js` 379 a 395; capturas 1440 | Os originais ficam na entrada a 60%. Cópias atravessam o vidro. O resumo encosta no crachá |
| 4 | No celular a cena mede 766 px e o médico chega tarde | `pagina.css` 781; `palco-4-390-ele.png` | 3 linhas (miniatura de 124 px e legenda de 16 px), com 320 a 360 px no total |
| 5 | Falta dizer o limite da IA | `index.html` 231 a 233; Res. CFM 2.454/2026, art. 5º, §2º | Faixa sob os direitos: "A IA não receita. Diagnóstico e tratamento, só o médico define e comunica a você." |
| 6 | A etapa da IA não tem legenda e a cena não é lista | `index.html` 236 a 248 | Lista ordenada: "1 Suas respostas", "2 A IA organiza", "3 O médico decide" |
| 7 | Crachá com "CRM-SC 00000" e sem marca de exemplo | `index.html` 241 a 246 (a seção 7 tem "Exemplo" na linha 366) | Faixa "Crachá de exemplo" e "CRM/UF". Sem selo |
| 8 | Título quebra em "A IA organiza. O / médico decide." | 3 capturas; `pagina.css` 334 | Uma frase por linha. Vira `h2` (48 px no desktop, 34 px no celular) |
| 9 | "Seus dados nunca vão para anúncios" é largo demais | `index.html` 233; compilado 6.6 | "Suas respostas e o tema escolhido não vão para anúncios." Só depois de verificado |
| 10 | Caixas cinza em volta das zonas parecem formulário quebrado. O botão Repetir cola nelas | `pagina.css` 483; `palco-4-1440-ele.png` | Sem caixas: cartões direto sobre a tinta. "Repetir demonstração" acima da cena |

## 3. A seção nos mundos

Regras: fundo tinta nos 6 estados e nas 2 linhas. Título e direitos iguais em todos. Trajetória e tempo dos cartões iguais em todos. Nenhum arquivo é baixado por mundo.

| Estado | Cor e fundo | Peça 3D | Movimento da luz (1 gesto por execução) | Título e texto de apoio |
|---|---|---|---|---|
| Neutro | Tinta. Luz e vistos em branco `#F2F4F7` | Vidro vazio, anel de metal | Sobe de 30% para 65% na passagem dos cartões | Rótulo "TECNOLOGIA COM REGRA". Sem linha de apoio |
| Cabelo | Luz e vistos em verde `#2DBE60` (7,8:1) | O mesmo vidro. Padrão de feixes curvos atrás | Uma onda no sentido dos cartões | Rótulo "… · CABELO". "Você conta como está o seu cabelo. O médico lê tudo e decide." |
| Vida sexual | Luz e vistos em coral `#FF4D6D` (5,9:1) | Padrão de halo | Um pulso suave, sem piscar | Rótulo "… · VIDA SEXUAL". "Você responde com sigilo. O médico lê tudo e decide." |
| Sono e mente | Luz em violeta `#7A5CFF`. Vistos e texto em `#9B85FF` (6,5:1) | Padrão de pontos | Uma deriva lenta | Rótulo "… · SONO E MENTE". "Você conta como tem dormido e como anda a cabeça. O médico lê tudo e decide." |
| Energia e hormônios | Luz e vistos em âmbar `#FFB703` (10,8:1) | Padrão de arco | Uma subida em diagonal | Rótulo "… · ENERGIA E HORMÔNIOS". Sem linha de apoio (segmento ainda não aberto) |
| Peso | Luz e vistos em turquesa `#12B5A6` (7,4:1) | Padrão de linhas paralelas | Um percurso em velocidade constante | Rótulo "… · PESO". Sem linha de apoio (segmento ainda não aberto) |

**Cartões de exemplo**

1. São 3, com a etiqueta "Exemplo ilustrativo": "Objetivo da avaliação", "Há quanto tempo?", "Medicamentos em uso".
2. As respostas são barras cinza fixas. Nunca há resposta escrita.
3. No mundo, o primeiro cartão ganha só o ícone do mundo. O nome do mundo fica no rótulo da seção, não no cartão.
4. Fora: critério clínico, nome de remédio, de doença, de sintoma ou de questionário.
5. No celular os cartões mostram só barras. Os nomes vão na legenda: "1 Suas respostas: objetivo, tempo e uso atual".

**Contraste medido:** sobre tinta, 4 das 5 cores passam como texto (violeta dá 4,3:1). Sobre branco, nenhuma passa (âmbar dá 1,75:1).

## 4. Ele e Ela: a diferença única

| Modelo | Voto | Em uma linha |
|---|---|---|
| Fable | B | Tipografia dos títulos |
| Astra | D | Etiqueta "Ele" ou "Ela" de no mínimo 64 × 32 px, em lima ou tangerina |
| Carbon | D | Material da metade opaca da cápsula (grafite `#1C2029` ou creme `#FFF4E8`) e selo "PARA ELE" ou "PARA ELA" |
| Neon | D | Selo neutro com o nome e cantos da interface (8 px em Ele, 20 px em Ela) |

**Escolha da seção: B ajustada, com selo de nome.** Não é maioria. É a escolha do Fable depois de ouvir as três críticas.

1. Ele: título em Archivo estreita, peso 800. Ela: Archivo normal, peso 700, com "decide" em itálico da própria Archivo.
2. Saem a caixa alta (cansa a leitura) e a serifa (encosta na trava). As duas críticas vieram do Carbon e do Neon e foram aceitas.
3. Entra um selo neutro "Ele" ou "Ela" ao lado do rótulo, em branco sobre tinta, de no mínimo 64 × 32 px. É o ponto comum dos outros três.
4. Vistos, clipe do crachá e luz deixam de seguir a linha. Seguem só o mundo. Nisso os 4 concordam.

Por que não as outras: a cor do Astra briga com os mundos (lima com verde, tangerina com coral). O material do Carbon dobra cada peça 3D do site (10 vídeos em vez de 5). Os cantos do Neon são discretos e mudam a forma dos botões da marca.

## 5. Interação e movimento

1. **Parado:** a cena já se entende. 3 estações numeradas, 3 cartões na estação 1, cápsula, crachá.
2. **Disparo:** com 50% da cena na tela, uma vez por visita. Hoje ela rearma ao sair (`pagina.js` 414).
3. **Travessia (cerca de 2.000 ms):** 3 cópias saem com 200 ms de intervalo e levam 1.000 ms para cruzar o vidro. A luz faz o gesto do mundo. Os originais ficam a 60%.
4. **Chegada (400 ms finais):** as cópias saem alinhadas, viram o resumo e encostam no crachá. O crachá não se mexe e não acende.
5. **Fim:** fica a legenda "O médico lê o resumo e as suas respostas originais."
6. **Controles:** "Repetir demonstração" acima da cena. A gaveta "Onde escolho seguir sem IA?" sob os direitos. Alvos de 44 × 44 px.
7. **Celular (390 px):** mesmo percurso, de cima para baixo. O gesto de luz segue esse sentido. Ao girar a tela, cancela o voo e monta o quadro final.
8. **Teclado:** Tab passa pela gaveta e por "Repetir demonstração". Enter ou Espaço ativa. Foco de 3 px na cor do mundo.
9. **Leitor de tela:** lê a lista de 3 etapas. As cópias que voam ficam escondidas dele.
10. **Movimento reduzido ou pausado:** quadro final de imediato, luz parada em 50%, sem o botão "Repetir".

Só `transform` e `opacity` se movem. Nenhum filtro de cor animado.

## 6. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| Cápsula-túnel de vidro | Vazia, sem luz pintada, anel de metal, sombra de contato, sobre `#101114`. Testar 2 desenhos: anel no meio (como o quadro) e anéis nas pontas (parece menos comprimido) | 2 camadas com transparência, até 120 KB no total |
| 5 padrões de mundo | Feixes curvos, halo, pontos, arco, linhas paralelas. Ficam atrás do vidro | SVG de até 3 KB cada, dentro da página. Servem ao site todo |
| 5 ícones de mundo | Pente, coração, lua, sol, estrada | SVG de 24 px. Servem ao site todo |
| Itálico da Archivo | Só se a candidata B valer | Recorte da fonte, até 15 KB |

Não produzir: vídeo 3D, arquivo por mundo, quadros estáticos extras, símbolo gravado no aro.

## 7. Riscos e travas

| Tipo | Risco | Cuidado |
|---|---|---|
| Regulação | Os direitos viram promessa pública sem o fluxo existir | Testar a recusa de ponta a ponta antes de publicar |
| Regulação | Recusar a IA custar mais ou demorar mais. A recusa deixa de ser livre | Só escrever "O preço e o atendimento não mudam" se for verdade |
| Regulação | "Organiza" dizer menos do que a IA faz, se ela sugerir hipóteses ao médico | Caso fictício com a equipe clínica: comparar o que o médico recebe com o que o paciente lê |
| Regulação | Cápsula de vidro deitada lembrar comprimido | Rótulo "2 A IA organiza" no vidro. Testar os 2 desenhos do anel |
| Entendimento | A pessoa achar que já recusou a IA ao abrir a gaveta | Teste em papel: "A IA já foi desligada?" |
| Entendimento | Resumo chegando ao médico em 2 s sugerir resposta na hora | Sem selo, sem carimbo, sem promessa de prazo |
| Privacidade | Ferramenta de anúncio, mapa de calor ou gravação de tela copiar o nome do tema | Bloquear captura automática. Reproduzir o clique numa página de teste e ver o que cada destino recebe |
| Privacidade | Fornecedor de IA guardar ou treinar com as respostas | Contrato sem retenção. Só então prometer na página |
| Acessibilidade | Cartões entre duas imagens saírem do lugar com zoom de 200% | Medidas em proporção. Se não couber, mostrar o quadro parado |
| Acessibilidade | Luz forte borrar o texto | Luz até 65%, nunca atrás de texto |

Ninguém verificou: teclado real, leitor de tela, 4G, tráfego de anúncios e o atendimento depois da recusa.

## 8. Onde os modelos discordaram

| Tema | Fable | Astra | Carbon | Neon | Escolha e motivo |
|---|---|---|---|---|---|
| Ele e Ela | B | D, etiqueta colorida | D, material da cápsula | D, selo e cantos | B ajustada com selo. Sem maioria. Decisão do site todo |
| Quantos cartões | 5 no desktop, 3 no celular | 3 | 3 | 3 | **3.** Fable cedeu: 3 contra 1 |
| Duração | 1.800 a 2.800 ms | 1.200 ms | 1.100 ms (1.600 em Sono) | 2.200 ms | **2.000 ms**, igual em todos os mundos. É o tempo de hoje, e dá para acompanhar 3 etapas |
| Desktop | Cabeçalho em cima, cena larga | 40% texto, 60% cena | Cena com 100% da largura | 36% e 64% | **Carbon.** A cápsula cresce e nada aperta |
| Altura no celular | 380 px | 260 a 300 px | 320 px | 360 a 400 px | **320 a 360 px**, com legenda de 16 px |
| Cartão "Respostas originais" voando por fora | A favor | A favor | Cortar | Cortar | **Cortado.** Parece cartão que escapou. Os originais visíveis e a legenda dizem o mesmo |
| Cor do neutro | Lima | Lima | Branco | Branco | **Branco.** Lima hoje é a cor de Ele |
| Nome do mundo | No 1º cartão | No 1º cartão | No rótulo | Fora do cartão | **No rótulo.** Cartão parece dado da pessoa. Rótulo parece título |
| Mundo dentro do vidro | Só luz | Só luz | Piso em imagem por mundo | Padrão em SVG | **Neon.** Dá forma ao mundo sem baixar arquivo por segmento |
| "Em breve" na seção | Prefixo no apoio | Etiqueta no cartão | Cortar | Cortar | **Cortado.** Parece que a IA é que está "em breve" |
| Luz parada no neutro | Preferia movimento | Parada | Sobe na passagem | Varia pouco | **Sobe na passagem.** Parada parece desligada |

**Aceito do Gemini:** os 5 cortes acima, a luz como camada separada do vidro (Neon), a gaveta de recusa que diz "aqui nada é ligado nem desligado" (Carbon), trocar "arruma" por "organiza" porque "arrumar" soa como "dar um jeito" (Carbon), o risco de treino de IA por terceiros (os dois), o teste de zoom (Neon).

**Recusado do Gemini**

| Ideia | De quem | Motivo |
|---|---|---|
| Sono mais lento (1.600 ms) | Carbon | Quebra a regra de tempo igual. O mundo mexe só na luz |
| Piso em imagem por mundo dentro do vidro | Carbon | O pedido de rede revela o segmento. E atrapalha a passagem dos cartões |
| Apoio com "queda, falhas", "histórico corporal" | Carbon e Neon | Palavra de sintoma na página |
| Legenda de 15 px e texto de 14 px | Carbon | O mínimo combinado é 16 px |
| "CRM/UF 00000" | Carbon | O número falso é o que parece credencial |
| Trocar para estático ao detectar zoom acima de 150% | Neon | Não dá para medir zoom com segurança. Melhor testar se a cena cabe |
| Escrever "nem treinam IA de terceiros" já | Neon | Só depois do contrato com o fornecedor |

Do Astra, na rodada 3: ele **não aceitou** o consenso como estava. Pediu "no mínimo 64 × 32 px", "Crachá de exemplo" por extenso e 3 cartões. Os três pontos entraram aqui. Ele mantém o voto D.

## 9. Perguntas para o Helio

1. Quem escolhe "Seguir sem IA" paga o mesmo e espera o mesmo? E em que tela da avaliação essa escolha aparece?
2. No lançamento, a IA entrega ao médico só o resumo, ou também alertas e sugestões? Isso muda o aviso ao paciente.
3. O fornecedor da IA guarda as respostas ou treina com elas? Sem essa resposta, a página não pode prometer nada sobre isso.

## Sugestões para o sistema de temas

**Cor e forma**

1. Criar o tipo de bloco "bastidor": tinta nas 2 linhas e em todos os mundos, quando explica o serviço por dentro. Vale também para o cartão do sigilo da seção 7.
2. Dois tokens por mundo: `--mundo` (luz e preenchimento) e `--mundo-texto` (muda com o fundo). Sobre branco, o texto fica em tinta.
3. No neutro, nenhuma cor de linha. Toda cor viva pertence ao mundo.
4. O mundo é sempre cor, ícone, padrão e nome. Nunca só cor.

**Movimento e texto**

1. O movimento do mundo é um gesto de ambiente. Não muda trajetória nem tempo do que explica processo, preço ou regra.
2. Título e direitos das seções de confiança têm redação única. O mundo troca só a linha de apoio e o ícone.
3. O nome do mundo aparece no rótulo da seção. Nunca dentro de um exemplo de resposta.
4. "Em breve" fica no seletor de mundo e na entrada do funil. Não entra nas seções de regra.

**Privacidade**

1. Começar em neutro até a pessoa escolher. Trocar Ele e Ela preserva o mundo.
2. Guardar a escolha na memória da aba, com código neutro (`m1` a `m5`). Nada no endereço nem em parâmetro de campanha.
3. Bloquear captura automática de clique e texto por ferramenta de anúncio, mapa de calor e gravação de tela.
4. Nenhum arquivo baixado com nome de segmento.
