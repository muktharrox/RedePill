## 1. Notas

| Critério | Nota | Motivo |
|---|---|---|
| Clareza | 8/10 | Mostra limites e sigilo sem depender de rolagem, mas cartões brancos sobre fundo branco apagam os blocos e "sigilo médico" confunde o papel da IA. |
| Originalidade | 7/10 | Preserva a boa metáfora da redoma sobre a cápsula ([07-confianca.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/07-confianca.jpg)), mas perde força visual ao deixar dois terços da seção chapados em branco. |
| Viabilidade técnica | 6/10 | Evita vídeo, mas empilha camadas transparentes sobre tinta e creme — vidro claro some no creme `#FFF4E8` — e baixa 2 mundos "Em breve" sem uso. |
| Acessibilidade | 6/10 | Corrige títulos HTML, teclado e pausa, mas reprova contraste no tangerina sobre creme (2,16:1), no lima sobre branco (1,3:1) e nas etiquetas de mundo. |
| Conformidade com as travas | 8/10 | Resolve diretor técnico, CRM e "estética", mas afirmar que "a IA lê sem seu nome, CPF e contato" falha se a pessoa escrever dados em texto livre. |

## 2. As 5 melhorias de maior impacto, em ordem

1. **Exibir as provas do sigilo no HTML inicial e trocar frases absolutas por fatos verificáveis** (reforça e corrige [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-7/5-consenso.md#L15-L20)).
   - **O que fazer:** Renderizar os 3 fatos visíveis desde o início (`opacity: 1`), fechando o buraco vazio de ~200 px visto em [palco-7-1440-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-7-1440-ele.png) e [palco-7-390-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-7-390-ele.png). Trocar *"O que você conta é sigilo médico"* (contestado em [6-astra-r3.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-7/6-astra-r3.md#L8)) por *"Suas respostas são protegidas em cada etapa."*, mudar o item de IA para *"Triagem automática separada do seu cadastro"* e usar `<details>` nativo para *"Quem pode acessar meus dados?"*.
   - **Por quê:** Garante leitura mesmo sem JavaScript e evita propaganda enganosa caso o paciente digite o próprio nome num campo aberto.

2. **Manter o cartão do sigilo escuro nas duas linhas, nunca creme em Ela** (nova; corrige [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-7/5-consenso.md#L55)).
   - **O que fazer:** Usar tinta `#101114` em Ele e tinta-ameixa `#1A1024` em Ela no cartão do sigilo (texto branco nos dois), com fundo externo da seção em névoa `#F2F4F7` (Ele) e creme `#FFF4E8` (Ela).
   - **Por quê:** Reflexo branco de vidro e cerâmica branca somem sobre creme `#FFF4E8`, e o cadeado tangerina `#FF8A3D` cai para contraste 2,16:1 (abaixo do mínimo de 3:1 para ícones). No fundo escuro, uma única redoma WebP brilha nas duas linhas com contraste acima de 7,8:1.

3. **Transformar o crachá em credencial regulatória real, neutra e horizontal no celular** (reforça [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-7/5-consenso.md#L20) e [6-astra-r3.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-7/6-astra-r3.md#L7)).
   - **O que fazer:** Publicar nome, *"Diretor Técnico Médico"*, `CRM/UF`, `RQE` (registro de especialidade, se houver), registro da clínica e link *"Conferir no CFM"* com 44 px de altura de toque. Tirar a inclinação e trocar clipe/etiqueta lima ou tangerina por cinza `#E4E7EC` com texto `#101114`. Aos 390 px ([palco-7-390-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-7-390-ele.png)), alinhar foto de 56 px ao lado do texto e limitar o título a 36 px, baixando o cartão de ~500 px para ~180 px.
   - **Por quê:** Cumpre a Resolução CFM 2.336/2023, não associa o médico a Ele ou Ela e corta mais de 300 px de rolagem no celular.

4. **Trocar a redoma cortada em CSS por peça inteira: descida única de 48 px no desktop e parada com 176 px no celular** (desempata [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-7/5-consenso.md#L120-L121)).
   - **O que fazer:** Remover o corte reto no topo do vidro ([palco-7-1440-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-7-1440-ele.png)), reservar 32 px de folga acima da curva e descer a redoma uma só vez no desktop (`translate3d(0, -48px, 0)` até `0`, em 550 ms). No celular de 390 px e com movimento reduzido, exibir a composição já fechada e parada com 176 px de altura, depois do texto.
   - **Por quê:** Acaba com o corte de 24 px no topo, reduz o cartão mobile de ~730 px para ~420 px e mantém o gesto de proteção sem prender a rolagem.

5. **Fixar os 4 limites claros e abrir sempre em neutro, guardando o mundo só na memória da aba** (desempata [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-7/5-consenso.md#L122-L123)).
   - **O que fazer:** Trocar *"Não receitamos para estética"* por *"A assinatura não garante receita"*, incluir `192` na urgência, remover a abertura forçada em Energia ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-7/5-consenso.md#L21)) e guardar o mundo só em variável JavaScript (sem endereço, `sessionStorage` ou `localStorage`), voltando ao neutro ao recarregar.
   - **Por quê:** Não afasta quem busca Cabelo, impede que o primeiro acesso grave o segmento nos registros do servidor e protege aparelhos divididos em casa.

## 3. O que cortar

1. **Segunda versão da redoma com "fosco leve"** ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-7/5-consenso.md#L80)): dobra o download da redoma por ganho mínimo; o vidro transparente de [07-confianca.jpg](file:///C:/Projetos/RedePill/layout/site-conceito/escolhidas/07-confianca.jpg) já funciona.
2. **Mundos Energia e Peso na prancha de interiores da seção 7** ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-7/5-consenso.md#L82)): ambos estão "Em breve" e mantêm o site neutro; cortar os dois reduz a prancha em 40% (ficam só 3 paisagens).
3. **Promessa de "como pedir atendimento sem IA"** ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-7/5-consenso.md#L68)): cria fila manual cara sem obrigação legal, pois a decisão médica final já é humana.
4. **Etiqueta com ícone e nome do mundo nesta seção** ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-7/5-consenso.md#L32)): repete o cabeçalho, expõe *"Vida sexual"* a quem vê a tela de perto e reprova contraste AA nas 5 cores sobre branco.
5. **Frase "Não mostramos antes e depois" em Cabelo e código de anúncio na URL** ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-7/5-consenso.md#L122-L124)): a primeira é regra interna de publicidade, não dúvida clínica; a segunda vaza o tema ao servidor antes do navegador limpar o endereço.

## 4. Voto em Ele e Ela

**Voto: Candidata D** — dupla de fundo externo + cofre escuro da linha só em CSS, mantendo cápsula sempre branca e vidro sempre sobre fundo escuro.
- **Motivo para o site todo:** A candidata A pura dobra todas as peças 3D; a "A com corte" ([5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-7/5-consenso.md#L51)) quebra o brilho do vidro e o contraste ao usar creme `#FFF4E8` no sigilo; a B usa serifa proibida nas travas ([BRIEFING.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md#L101)); a C apaga a diferença marcante pedida pelo Helio. Na minha D, o mundo comanda a cor das seções de desejo e a linha assina o fundo das seções claras e os blocos escuros, sem tocar no 3D.

| Peça na seção 7 | Linha Ele | Linha Ela |
|---|---|---|
| Moldura externa da seção | Névoa fria `#F2F4F7` (como em [palco-7-1440-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-7-1440-ele.png)) | Creme quente `#FFF4E8` (como em [palco-7-1440-ela.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-7-1440-ela.png)) |
| Cartões do médico e dos limites | Brancos `#FFFFFF`; crachá 100% neutro em cinza e tinta | Brancos `#FFFFFF`; crachá 100% neutro em cinza e tinta |
| Cartão do sigilo e cadeado | Tinta `#101114`, texto branco, cadeado fechado em lima `#C8F031` (contraste 14,4:1) | Tinta-ameixa `#1A1024`, texto branco, cadeado fechado em tangerina `#FF8A3D` (contraste 7,8:1) |

## 5. Riscos que ninguém citou

| Área | Risco omitido | Como tratar |
|---|---|---|
| Regulação médica brasileira | Sugerir especialidade nos mundos sem `RQE` (Res. CFM 2.336/2023) e omitir que o médico pode exigir consulta presencial quando o exame físico for indispensável (Res. CFM 2.314/2022). | Informar `RQE` (ou médico generalista) no crachá e avisar nos limites que alguns quadros exigem encaminhamento presencial. |
| Privacidade e LGPD | Paciente digitar nome ou CPF em campo aberto enviado a servidor de IA no exterior (transferência internacional, Res. ANPD 19/2024) e link *"Conferir registro"* vazar a página de origem (`Referer`) ao site do CFM. | Mascarar CPF, telefone e e-mail antes da IA, informar país de armazenamento no painel e usar `rel="noopener noreferrer"` no link externo. |
| Desempenho no 4G | Falta de memória RAM/vídeo em Android básico: uma prancha alta de 5 mundos ocupa mais de 12 MB aberta na memória, somando-se aos vídeos 3D pesados da seção 2. | Reduzir a prancha aos 3 mundos disponíveis, limitar cada quadro a `320×320 px` e aplicar `decoding="async"`. |
| Acessibilidade | Ícones `×` de [palco-7-1440-ele.png](file:///C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-7-1440-ele.png) lidos como *"vezes"* no leitor de tela, quebra do crachá em telas de 320 px (WCAG 1.4.10) e sumiço da redoma no modo de alto contraste do Windows (`forced-colors`). | Marcar o ícone com `aria-hidden="true"`, testar a 320 px com fonte do celular em 130% e dar contorno CSS visível em `forced-colors`. |
| Custo de produção | Recortar vidro 3D transparente separado da paisagem sem borda cinza exige pós-produção cara, além do custo contínuo de revisão jurídica para cada frase extra de segmento. | Pré-compor cápsula + paisagem sobre fundo escuro fixo (só a redoma desce por cima) e puxar os dados do diretor técnico de uma fonte única no código. |

## 6. Onde você discorda de como a seção fica em cada mundo

| Mundo | Avaliação sobre [5-consenso.md](file:///C:/Projetos/RedePill/layout/site-conceito/revisao/secao-7/5-consenso.md#L38-L46) |
|---|---|
| Neutro | Discordo do fundo branco único (usar `#F2F4F7` em Ele e `#FFF4E8` em Ela fora dos cartões), do fosco leve na redoma (manter vidro límpido) e de animar no celular (nascer fechada aos 390 px). |
| Cabelo | Discordo da etiqueta verde no branco (contraste 2,4:1), da frase *"Não mostramos antes e depois"* e do texto óbvio sobre avaliar queda; usar: *"O médico investiga a causa da queda antes de indicar tratamento."* |
| Vida sexual | Discordo da etiqueta escrita *"Vida sexual"* (expõe o assunto a quem está perto; deixar só o coração de vidro na cápsula) e especificaria a trava clínica: *"O médico checa pressão, coração e remédios em uso antes de prescrever."* |
| Sono e mente | Discordo de citar só *"sono"* num mundo chamado *"Sono e mente"*, da etiqueta violeta (contraste 4,4:1) e de deixar frases de crise em aberto; usar *"Avaliamos sono e saúde mental leve, sem receita controlada"* e já fixar `192` (SAMU) e `188` (CVV). |
| Energia e hormônios | Concordo. |
| Peso | Discordo da fita métrica na cápsula (reforça pressão estética; manter só a estrada entre colinas) e da frase vaga quando abrir; usar: *"A prescrição exige critério clínico e exames, sem fórmulas sem comprovação nem metas de quilos."* |
