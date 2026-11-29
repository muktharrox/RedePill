# Seção 8 · Fechamento: revisão independente do Fable

Feita em 29/11/2026, antes de ler a revisão do Astra.
Li: BRIEFING.md, `index.html` 398 a 442, `pagina.css` 646 a 681 e 800 a 837, `pagina.js` 498 a 531 e 631 a 640, o prompt do quadro, `estilo.txt`, `COORDENACAO-3D.md`, `plano-final.md` e as partes 2.3, 3.9, 3.10, 4.5, 5.2, 5.3, 6.4, 7.3 a 7.8 e 8.3 do compilado.
Vi: o quadro, as 3 capturas do palco, a prancha em Ele, as 5 cápsulas `r-*.jpg` e `midia/cap-cabelo-aberto.jpg`.
Contraste: medi com a fórmula da WCAG (regra de acessibilidade para a web). AA pede 4,5 para texto comum e 3,0 para texto grande.

## a. Crítica da seção atual

**O que funciona e fica**

1. A ordem: dúvidas, chamada, rodapé. É a ordem do plano (`plano-final.md`, linha 66).
2. As 4 perguntas e as respostas curtas. A primeira já aberta diz "Não" logo de cara (`index.html` 404 e 405). Isso cumpre a trava de não prometer receita.
3. A sanfona usa botão de verdade, `aria-expanded` e alvo de 68 px (`pagina.css` 651 a 653).
4. A órbita é lenta: 48 segundos por volta (`pagina.js` 526). Para com o cursor e fora da tela.
5. O rodapé fora da faixa, em fundo branco (`pagina.css` 679). É melhor que o do quadro, que põe texto legal pequeno sobre azul.

**Problemas, em ordem de impacto**

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | As cápsulas viraram medalhões pequenos. O quadro prometia 5 cápsulas grandes, soltas e inclinadas. O palco entrega 5 discos de 108 px. O "encontro dos mundos" não acontece. | `pagina.css` 672 a 678. `palco-8-1440-ele.png` contra `08-fechamento.jpg` | Cápsulas recortadas, de 150 a 230 px de altura, sem disco. Uma faixa em forma de cápsula deitada (ver c) |
| 2 | No celular os medalhões se amontoam. Cobrem até metade um do outro e ocupam 260 px entre o botão e o rodapé. | `palco-8-390-ele.png`. `pagina.js` 513: raio mínimo de 60 px para discos de 108 px | Sem órbita abaixo de 900 px. Grade fixa de 3 + 2, cada cápsula com 96 px e nome embaixo |
| 3 | O rodapé legal está incompleto. Só tem marca, "Diretor técnico: nome e CRM" e "Remédio não incluído". | `index.html` 435 a 439. O compilado pede mais: linhas 804 e 909 | Ver lista "Rodapé fixo" no fim desta parte |
| 4 | As cápsulas não levam a lugar nenhum. São `span` com imagem. Sem nome visível, sem foco, sem clique. O mundo é dito só pela cor do disco. | `index.html` 428 a 432 | Viram botões com nome e ícone. Escolher uma tematiza o site |
| 5 | As 5 imagens somam 2,06 MB para aparecer com 108 px. | `escolhidas/r-*.jpg`: 333 a 453 KB cada, 896×1200 | Versões de 320 px em WebP, perto de 20 KB cada |
| 6 | Leitor de tela lê as 4 respostas mesmo fechadas. O painel fechado só tem altura zero e opacidade zero. | `pagina.css` 657 a 661: não há `visibility: hidden` nem `hidden` | `visibility: hidden` no painel fechado, com atraso igual ao da animação |
| 7 | "Leva 3 minutos." perdeu força. No quadro é lima e grande. No palco é branco a 90% com 18 a 22 px. | `pagina.css` 669 e 336 | 24 a 30 px, peso 700, na cor de destaque |
| 8 | A chamada final não mostra preço. O plano pede preço visível antes de qualquer cadastro. | `index.html` 423 a 425. `plano-final.md`, linha 23 | Linha abaixo do botão: "Avaliação R$ 79 · Médico com CRM · Cancele quando quiser" |
| 9 | "Dúvidas" encolheu e a coluna esquerda ficou vazia: uma palavra de 40 px numa área de uns 350 × 330 px. | `pagina.css` 335 e 648. `palco-8-1440-ele.png` | Título de 56 a 64 px e uma linha de apoio: "Respostas diretas, sem letra miúda." |
| 10 | Títulos sem nível certo. "Dúvidas" e "Comece pela avaliação." são `p`. As perguntas são `h4`. | `index.html` 401, 404 e 423 | No site real: `h2` nos dois títulos, `h3` nas perguntas |
| 11 | O ícone aberto vira um X. O quadro mostra um sinal de menos. X lembra "fechar" ou "erro". | `pagina.css` 656 (gira 45°) | Trocar o "+" por "−" |
| 12 | Texto divergente sobre cancelar: a resposta diz "1 clique", o plano diz "2 toques". | `index.html` 417. `plano-final.md`, linha 41. Compilado, linha 441 | Escolher um. Somar: "Vale até o fim do período já pago." |

**Rodapé fixo (igual em todos os mundos e nas duas linhas, sempre branco)**

1. Nome da empresa, CNPJ e registro da empresa no CRM do estado.
2. "Diretor técnico: Dr. Nome, médico, CRM-UF 000000". Sem isso o site não vai ao ar (`plano-final.md`, linha 88).
3. "Remédio não incluído. A receita depende da avaliação do médico."
4. "Não use em emergência. Ligue 192 (SAMU) ou 188 (CVV)."
5. Links: Termos de uso, Privacidade, Preferências de cookies e contato do encarregado de dados. Este último vem da LGPD, não do compilado: confirmar com a advogada.

## b. A seção nos mundos

Regra que proponho: **o mundo é a figura, a linha é o chão**. A faixa final vira uma cápsula deitada. Metade opaca = linha (texto e botão). Metade de vidro = mundo (cor e cápsula). Texto comum nunca fica sobre a cor do mundo.

| Estado | Cor e fundo | Peça 3D | Movimento | Título e texto de apoio |
|---|---|---|---|---|
| Neutro | Vidro em azul da marca `#2340FF`. Dúvidas e rodapé brancos | As 5 cápsulas soltas, em órbita | Órbita de 48 s. Para no cursor e no foco | "Comece pela avaliação." · "Leva 3 minutos. Você escolhe por onde começar." |
| Cabelo | Vidro verde `#2DBE60` | Cápsula do capim com pente, 300 px. As outras 4 viram fila pequena abaixo da faixa | Vento: balanço de 2° em 4 s. O capim nunca cresce | "Cabelo caindo? Comece pela avaliação." · "Leva 3 minutos. O médico avalia o seu caso." |
| Vida sexual | Vidro coral `#FF4D6D` | Cápsula do coração de vidro | Pulso: escala 1,00 a 1,03 a cada 1,6 s, com o brilho junto | "Vida sexual também é assunto de médico." · "Avaliação online e com sigilo. Leva 3 minutos." |
| Sono e mente | Vidro violeta `#7A5CFF` | Cápsula da lua | Deriva: sobe e desce 8 px em 7 s | "Noites mal dormidas? Comece pela avaliação." · "Leva 3 minutos. Responda no seu tempo." |
| Energia e hormônios (em breve) | Vidro âmbar `#FFB703` | Cápsula do sol, com selo "Em breve" | Subida: o brilho sobe 12 px em 5 s e volta | "Energia e hormônios: em breve." · "A avaliação já atende cabelo, vida sexual, sono e mente." Botão: "Ver cuidados disponíveis" |
| Peso (em breve) | Vidro turquesa `#12B5A6` | Cápsula da estrada, com selo "Em breve" | Percurso: tracejado da estrada anda em ritmo constante. Nenhum número | "Peso: em breve." · mesmo apoio e mesmo botão de Energia |

**Dúvidas: 4 fixas e até 2 do mundo**

- Fixas, sempre na mesma ordem, a primeira aberta: receita, remédio, consulta, cancelar. São as que fazem o trabalho legal.
- Do mundo, num grupo acima com rótulo e ícone ("Sobre cabelo"). Texto a validar com o diretor técnico:
  1. Cabelo: "Dá para cuidar de queda de cabelo online?"
  2. Vida sexual: "Alguém fica sabendo?" (sigilo; não inventar o que aparece na fatura).
  3. Sono e mente: "E se eu precisar de remédio controlado?" Resposta sem nome de remédio, e com o 188.
  4. Energia e hormônios: "Preciso de exame?" Resposta pronta no compilado, linha 649: reposição só com deficiência comprovada em exame, nunca para estética ou desempenho.
  5. Peso: "O médico pode receitar remédio para peso?" Sem a palavra "caneta".
- Por linha: em Ela entra "Estou grávida ou amamentando. E agora?" (o funil já pergunta isso, `plano-final.md`, linha 37).

**As outras 4 cápsulas com mundo escolhido:** não somem. Ficam pequenas, fora da faixa, numa fila com o rótulo "Na mesma assinatura:". Cada uma tem miniatura de 40 px, ícone e nome. As disponíveis trocam o mundo. As "em breve" mostram o selo e não trocam. No fim da fila: "Ver os 5 cuidados" (volta ao neutro). Motivo: a mensalidade cobre todos os pilares (compilado, linha 561).

## c. Ele e Ela: voto na candidata A, ajustada

**A, com um ajuste:** a "metade opaca" é feita na interface, não no 3D. A cápsula renderizada continua de cerâmica branca. Assim não se dobra o número de vídeos.

| | Ele | Ela |
|---|---|---|
| Metade opaca da faixa | Tinta `#101114`, texto branco (18,9) | Creme `#FFF4E8`, texto `#1E1024` (16,8) |
| Botão | Lima com texto tinta (14,4) | Tangerina com texto tinta (8,1) |
| "Leva 3 minutos." | Lima sobre tinta (14,4) | Tinta com sublinhado tangerina. Tangerina sobre creme dá 2,2 e reprova |
| Metade de vidro | Cor do mundo, igual nas duas linhas | Cor do mundo, igual nas duas linhas |
| Ícone da pergunta aberta | Lima | Tangerina |

Por que não as outras:
- **B (tipografia):** some no texto corrido, pede uma fonte a mais e cria o par "homem grita em caixa alta, mulher em itálico".
- **C (só foto e texto):** segura, mas não é "marcante", e a seção 8 nem tem foto.
- **A como está no rascunho:** recolorir a cerâmica dobra os vídeos 3D (5 mundos × 2 linhas × cada seção).

Motivo técnico para A: o par da linha só funciona como chão. Como botão sobre a cor do mundo ele some: lima sobre verde dá 1,85 e tangerina sobre coral dá 1,37.

## d. Interação

1. **Entrada.** Com 30% da faixa na tela, as cápsulas saem do centro e tomam lugar em 600 ms. Depois, órbita lenta (neutro) ou a assinatura do mundo.
2. **Neutro, cursor ou foco numa cápsula.** A órbita para. A cápsula cresce 12% e vem para a frente. O nome fica sempre visível embaixo dela.
3. **Clique, toque ou Enter.** A cápsula escolhida vai ao centro e cresce até 300 px. As outras 4 descem para a fila. A cor do vidro troca em 560 ms, partindo da cápsula. Título e apoio trocam. Um aviso de leitor de tela diz: "Cuidado escolhido: Cabelo."
4. **Botão final.** No foco ou no cursor, a cápsula do mundo abre (o vídeo `midia/cap-MUNDO.mp4` da seção 2 já existe). No celular ela abre uma vez, ao entrar na tela.
5. **Sanfona.** Abre em 380 ms. Várias podem ficar abertas. Enter e Espaço funcionam (é `button`).

- **Celular (390 px):** cápsula em pé. Metade de vidro em cima, com 240 px. Texto e botão embaixo, botão com largura total. Neutro: grade 3 + 2, sem órbita. Fila dos outros cuidados quebra em 2 linhas, alvos de 48 px.
- **Teclado:** ordem fixa (Cabelo, Vida sexual, Sono e mente, Energia, Peso), igual à da seção 2, mesmo com a órbita girando. Foco visível de 3 px. Botão "Pausar" de 44 px no canto do vidro: movimento contínuo com mais de 5 segundos precisa de pausa.
- **Movimento reduzido:** sem órbita e sem assinatura. As 5 cápsulas ficam nas posições do quadro. Troca de mundo sem transição. Cápsula mostra `-fechado.jpg`, sem vídeo. Não verifiquei em captura como o palco atual fica nesse modo: pelo código, os medalhões ficam parados num ângulo fixo (`pagina.js` 637).

## e. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| 5 cápsulas recortadas | As mesmas de `r-*.jpg`, sem fundo, para a órbita com cápsulas de verdade | WebP com transparência, 400×536, cerca de 35 KB cada |
| 5 miniaturas | Para a fila "Na mesma assinatura" e para o celular | WebP 320 px, cerca de 20 KB cada |
| 5 ícones de mundo | Capim, coração, lua, sol, estrada. Traço de 1,9 px, como os ícones atuais | SVG, um arquivo |
| Selo "Em breve" | Etiqueta em pílula para Energia e Peso | CSS, sem imagem |
| Nada de vídeo novo | A seção reusa `midia/cap-MUNDO.mp4` e os dois pôsteres de cada mundo | Já existe |

## f. Riscos

1. **Regulação.** Animar capim crescendo ou fita encolhendo insinua resultado (Res. CFM 2.336, art. 11). Só vento e percurso. "Leva 3 minutos" precisa ser medido no funil real: cadastro, consentimento, 3 perguntas de segurança e anamnese (`plano-final.md`, linhas 35 a 38).
2. **Regulação.** "Posso cancelar quando quiser? Sim" ao lado de um plano anual em 12 vezes pode enganar. Levar à advogada.
3. **Privacidade.** O clique no botão final não pode mandar o mundo para o pixel. O mundo segue para o funil pelo navegador (`sessionStorage`), fora do endereço.
4. **Desempenho.** Um vídeo por vez, só do mundo escolhido (692 a 768 KB), carregado quando a faixa está a 600 px da tela. Em dados reduzidos, só os pôsteres (27 e 40 KB).
5. **Acessibilidade.** Branco sobre a cor do mundo reprova em 4 de 5: verde 2,43, coral 3,21, âmbar 1,75, turquesa 2,57. Só violeta chega a 4,37. Por isso o texto fica na metade opaca.

## g. Sugestões para o sistema de temas

1. **Mundo é figura, linha é chão.** O mundo dá cor, cápsula e movimento. A linha dá a base (tinta ou creme) e um destaque. Texto comum nunca sobre a cor do mundo.
2. **4 variáveis por mundo, com contraste medido:** `--mundo`, `--sobre-mundo` (tinta ou branco), `--mundo-suave` (para detalhe em seção branca) e `--mundo-texto` (tom escuro para ícone e link sobre branco).
3. **Movimento em 2 níveis.** Nível 1: CSS, em qualquer seção (balanço, pulso, deriva, subida, percurso). Nível 2: vídeo, só no topo e em tratamentos, um por vez.
4. **"Onde tem pilar no endereço, não tem pixel."** Página de anúncio usa código de campanha sem nome de pilar. Página com pilar no endereço só mede no servidor, sem pilar no evento.
5. **Um seletor de mundo igual no topo e no fim**, com ícone e nome, sempre com "Ver os 5 cuidados". "Em breve" tem cor e cápsula, mas nunca vira ponto de partida da avaliação.

## h. Perguntas para o Helio

1. No estado neutro, a linha Ela usa o mesmo azul da marca (a linha muda só a metade opaca) ou mantém a ameixa?
2. "Leva 3 minutos" cobre o quê: as primeiras perguntas ou a avaliação inteira? Posso pôr "Avaliação R$ 79" abaixo do botão final?
3. Energia e Peso ficam só como "Em breve", sem coletar dado, ou abrimos uma lista de espera? Lista de espera guarda interesse em saúde e pede consentimento.
