## a. Crítica da seção atual

**Manter a primeira dúvida aberta.** A pessoa lê que a receita depende da avaliação médica antes de encontrar o botão. O quadro também acerta ao mostrar cinco pequenos mundos reconhecíveis pelo que há dentro do vidro. Do palco ao vivo, manteria o botão antes da ilustração no celular e o rodapé branco, onde os dados podem ser lidos fora da animação. Evidência nas capturas 1 a 4 e em `index.html`, linhas 403–405 e 421–439.

| Prioridade | Evidência | Correção proposta |
|---|---|---|
| 1. O rodapé ainda não serve para publicação | O quadro e os três palcos dizem “Diretor técnico: nome e CRM”. O HTML traz a marca e esse marcador, mas falta também o registro do estabelecimento (`index.html`, 435–438). | Em todos os mundos e nas duas linhas, mostrar nome registrado do estabelecimento e CRM/UF da pessoa jurídica. Na linha seguinte, “Diretor técnico · MÉDICO”, nome completo e CRM/UF pessoal. Incluir especialidade e registro de qualificação de especialista quando exigíveis. Manter “Remédio não incluído” separado. Usar texto de 16 px, visível fora da sanfona. Base no compilado, §§ 5.3, 7.4, 7.8 e 8.3, e na [Resolução CFM nº 2.336/2023, arts. 4º a 6º](https://sistemas.cfm.org.br/normas/visualizar/resolucoes/BR/2023/2336). |
| 2. O botão e o prazo deixam o próximo passo incerto | “Leva 3 minutos” aparece logo abaixo de “Comece pela avaliação”. O botão é demonstrativo e só exibe um aviso (`index.html`, 423–425; `pagina.js`, 530–531). | Na versão de produção, abrir a escolha de assunto no neutro ou o cadastro com consentimento se já houver escolha disponível. Nomear a etapa cronometrada. Usar “O questionário inicial leva cerca de 3 minutos” somente após medir esse percurso. |
| 3. As cinco cápsulas parecem cinco ofertas equivalentes | No quadro, a cápsula âmbar invade o branco. Nos desktops, as peças viram discos com aro branco de 3 px. Aos 390 px, duas peças da frente encobrem as demais. Energia e Peso recebem o mesmo destaque dos mundos disponíveis (capturas 1–4; `pagina.css`, 671–678; briefing, § 2). | Retirar o aro e manter vidro, cerâmica e sombra dentro da faixa. Reservar as cinco peças para o neutro. Após escolha, ampliar uma única peça. Identificar os dois mundos “Em breve” por escrito no seletor e na chamada correspondente. |
| 4. A resposta sobre cancelamento promete um gesto específico | A sanfona diz “em 1 clique”. O plano descreve dois toques na área do paciente (`index.html`, 415–417; `plano-final.md`, § 3, passo 8). | Usar “Você pode cancelar pela sua conta”. Acrescentar quando a cobrança termina e o que acontece com as parcelas do anual, conforme a política aprovada. |
| 5. A sanfona tem boa área de toque, mas sinais ambíguos | A linha clicável tem pelo menos 68 px. O “+” gira 45° e vira “×”, enquanto o quadro usa “−”. “Dúvidas” é um parágrafo. O fechamento recolhe a altura e zera a opacidade, sem marcar o painel como oculto (`index.html`, 400–417; `pagina.css`, 651–661; `pagina.js`, 498–506). | Preservar o botão de linha inteira. Dar a “Dúvidas” um nível de título coerente. Usar “−” aberto e “+” fechado. Sincronizar `aria-expanded` e `hidden` para que só as respostas abertas entrem na leitura. |

## b. A seção nos mundos

A cor abaixo vale para a faixa final. Dúvidas e rodapé ficam sobre branco. No neutro, a frase dos três minutos pressupõe medição do questionário. Até lá, usar “Você começa respondendo a um questionário”.

| Mundo | Fundo e texto | Peça 3D e movimento | Título | Texto de apoio |
|---|---|---|---|---|
| Neutro | Azul `#2340FF`, texto branco | Cinco cápsulas inteiras em órbita de 48 s | Comece pela avaliação. | O questionário inicial leva cerca de 3 minutos. |
| Cabelo | Verde `#2DBE60`, tinta `#101114` | Capim com pente em forma de ponte. Uma onda atravessa o campo. | Quer conversar sobre queda de cabelo? | Conte no questionário quando você percebeu a mudança. |
| Vida sexual | Coral `#FF4D6D`, tinta | Coração de vidro. O reflexo cresce e diminui devagar. | O que mudou na sua vida sexual? | Você pode começar contando o que gostaria de conversar com o médico. |
| Sono e mente | Violeta escuro `#5035C6`, branco. Vidro `#7A5CFF` | Lua crescente. Uma nuvem passa à frente dela. | Como têm sido suas noites? | Conte como você dorme e como se sente durante o dia. |
| Energia e hormônios | Âmbar `#FFB703`, tinta | Sol entre morros. Sobe uma vez e para. | Energia e hormônios · Em breve | A avaliação deste segmento ainda não está disponível. |
| Peso | Turquesa `#12B5A6`, tinta | Fita em forma de estrada. A luz acompanha uma curva. | Peso · Em breve | Conheça os segmentos que já têm avaliação disponível. |

1. **Dúvidas fixas.** Receita, remédio e cancelamento mantêm a mesma resposta nas duas linhas. A primeira continua aberta. A segunda preserva a liberdade de comprar na farmácia de preferência (`index.html`, 403–409).
2. **Uma dúvida muda.** No neutro, “Como é a consulta?”. Nos disponíveis, “O que posso contar sobre meu cabelo?”, “Posso falar sobre uma mudança na libido?” ou “Posso contar que acordo durante a noite?”. A resposta dá um exemplo cotidiano e explica que haverá consulta online com médico. Em Energia e Peso, a terceira pergunta vira “Já posso começar por este segmento?”.
3. **Botão e tempo.** Nos três disponíveis, usar “Começar avaliação” e, se confirmado, mostrar o tempo do questionário junto ao botão. Nos dois “Em breve”, usar “Ver segmentos disponíveis” e omitir o prazo.

## c. Ele e Ela

**Escolho D para o site todo.** A única diferença visual de linha seria a assinatura escrita **RedePill Ele** ou **RedePill Ela**, na mesma tipografia, com o mesmo peso e na mesma posição. Ela continua reconhecível sem depender de cor e dispensa duplicar os cinco renders.

Nesta seção, a assinatura fica no rodapé, acima do nome registrado. Assim, uma pessoa que escolheu Cabelo encontra o mesmo campo verde nas duas linhas. Hoje a faixa inteira passa de azul a ameixa, embora as cápsulas sejam as mesmas (capturas 2 e 3; `pagina.css`, 662–669).

## d. Interação

1. **Ao entrar no neutro**, mostrar a composição já montada. No desktop, iniciar a órbita quando a faixa estiver visível. Parar fora da tela. Preservar a pausa geral e oferecer “Pausar animação” junto à arte. A volta de 48 s e a pausa por ponteiro já estão no código (`pagina.js`, 508–527 e 533).
2. **Ao trocar de mundo**, manter a posição da página e o foco no seletor. Em 180 ms, as outras quatro cápsulas desaparecem e a escolhida ocupa o centro da área de arte. A assinatura de movimento acontece dentro do vidro. “Ver todos os mundos” recompõe as cinco e limpa a escolha.
3. **Aos 390 px**, manter a ordem dúvidas → chamada → botão → arte → rodapé. No neutro, distribuir três cápsulas atrás e duas à frente, com silhuetas separadas e composição parada. No mundo escolhido, reservar 160 px de altura para a peça. A órbita móvel atual reserva 260 px (`pagina.css`, 800–802).
4. **Com teclado e leitor de tela**, Tab percorre perguntas e ações visíveis. Enter ou Espaço abre cada pergunta e mantém o foco nela. A troca anuncia uma vez, por exemplo, “Cabelo selecionado”. As cápsulas decorativas ficam fora da sequência de foco e de leitura.
5. **Com movimento reduzido ou pausa manual**, mostrar o quadro final imediatamente. A arte, a sanfona, a troca de tema e o acesso à avaliação continuam operáveis. Preservar a preferência já tratada em `pagina.css`, linhas 733–739.

## e. Recursos novos a produzir

1. **Cinco recortes transparentes de estúdio.** Partir dos quadros fechados da seção 2. Preservar o anel metálico, o contorno do vidro e a sombra. Exportar versões de 320 e 640 px para fundo colorido. Os quadros de origem e os clipes de 540 × 960 estão documentados em `COORDENACAO-3D.md`, “Arquitetura final entregue”.
2. **Uma composição neutra para celular.** Montar os cinco recortes na proporção da faixa de 390 px. Manter lua, coração, capim, sol e fita identificáveis no tamanho final.
3. **Cinco pequenos detalhes animáveis.** Isolar capim, reflexo, nuvem, sol e luz da estrada em camadas. Isso permite mover só o interior da peça e aproveitar a mesma imagem parada na pausa.

## f. Riscos

| Risco | Critério para aprovação |
|---|---|
| Regulação | Diretor técnico valida identificação, dúvidas e chamada. Prescrição fica condicionada à indicação médica. Energia e Peso permanecem “Em breve”. A arte mostra paisagens, sem embalagem, instrumento de aplicação, transformação corporal ou promessa de resultado. Base no briefing, § 5, e no compilado, §§ 5.3 e 7.3–7.6. |
| Privacidade | Antes do consentimento, guardar a escolha apenas na memória da página. Usar `/ele` ou `/ela`. Excluir segmento, resposta e texto do botão de endereços, parâmetros de campanha, pixels e gravações de sessão. Conferir as requisições ao trocar de mundo e ao abrir a avaliação (`plano-final.md`, §§ 1 e 3). |
| Desempenho | Carregar a arte perto da área visível, com espaço reservado. Evitar baixar os cinco vídeos da seção 2, estimados em cerca de 700 KB cada. Medir em 4G a meta do plano de até 2,5 s para o maior conteúdo visível e menos de 80 KB de JavaScript (`COORDENACAO-3D.md`, “Arquitetura final entregue”; `plano-final.md`, § 6). |
| Acessibilidade | O branco sobre o violeta original `#7A5CFF` dá **4,37:1**, abaixo de 4,5:1 para texto comum. Sobre `#5035C6`, chega a **7,88:1**. Conferir também foco, botões e estados “Em breve”. Não verifiquei leitor de tela, teclado, tempo real em 4G nem duração do questionário. |

## g. Sugestões para o sistema de temas

1. **Separar cor do objeto e cor de leitura.** Para cada `data-mundo`, definir cor do vidro, fundo da faixa, texto e foco. O nome do mundo aparece por escrito. A identificação legal usa sempre o mesmo fundo e a mesma ordem.
2. **Separar conhecer de escolher.** Passar o cursor, focar ou abrir uma cápsula na seção 2 só permite explorar. Apenas a ação explícita “Escolher Cabelo”, por exemplo, altera o mundo da página e preenche o objetivo do funil. O evento da seção 2 informa abertura e fechamento (`COORDENACAO-3D.md`, “Contrato de integração”).
3. **Tratar disponibilidade como regra única.** O mesmo estado controla rótulo, terceira dúvida e destino do botão em todas as seções. Um mundo “Em breve” pode ser visto, mas só um disponível segue como objetivo da avaliação.
4. **Preservar a escolha só pelo tempo necessário.** Ao trocar Ele/Ela, manter o mundo. Ao voltar ao neutro, limpar o objetivo. Na chegada por anúncio, abrir a linha e deixar a pessoa escolher o assunto na página. Só enviar o objetivo ao serviço de avaliação após consentimento.

## h. Perguntas para o Helio

1. Quais são o nome e o registro no CRM do estabelecimento e os dados profissionais confirmados do diretor técnico para a publicação?
2. Qual trecho do percurso foi medido em três minutos, e em que ponto começa e termina essa medição?
3. No mensal e no anual parcelado, quando o cancelamento encerra o acesso e quais cobranças ainda podem ocorrer?