## a. Crítica da seção atual

**Manter o fundo escuro, o título e os três direitos visíveis.** O melhor detalhe do quadro é que dá para entender a cena parada. Há respostas na entrada, cartões se alinhando dentro do vidro e um médico na saída. Essa deve ser a referência para desktop, celular e movimento reduzido. [Quadro de conceito](C:/Projetos/RedePill/layout/site-conceito/escolhidas/04-ia-medico.jpg)

| Prioridade | Evidência | Correção proposta |
|---|---|---|
| 1. A recusa precisa ter um caminho | O palco promete aviso, recusa e proteção contra anúncios. O único botão é “Repetir”. A pessoa não descobre quando escolhe nem quem recebe as respostas se recusar. [Texto atual](C:/Projetos/RedePill/layout/site-conceito/index.html:230) · [Botão](C:/Projetos/RedePill/layout/site-conceito/index.html:256) | Escrever “Antes do resumo, explicamos como a IA será usada. Você pode pedir que suas respostas sigam direto ao médico”. No funil, oferecer **“Seguir sem IA”** antes de qualquer processamento. Usar “Suas respostas e o tema escolhido não são enviados a plataformas de anúncios” após verificar esse compromisso. |
| 2. O crachá parece uma credencial verdadeira | O quadro traz um selo ao lado de “CRM-SC 00000”. O palco repete o número sem indicar que é exemplo. [Quadro](C:/Projetos/RedePill/layout/site-conceito/escolhidas/04-ia-medico.jpg) · [Crachá](C:/Projetos/RedePill/layout/site-conceito/index.html:241) | No conceito, manter a silhueta cinza e escrever “Crachá de exemplo”. Retirar o selo e o número fictício. Na publicação, usar nome, identificação MÉDICO e CRM/UF conferidos. Identificar separadamente o diretor técnico na página principal. |
| 3. A animação apaga a própria explicação | Nas duas capturas desktop, “Suas respostas” termina como uma caixa vazia. O código leva os oito cartões à mesma pilha. O túnel é um degradê de até 230 × 108 px, sem a emenda de metal que torna o vidro legível no quadro. [Ele](C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-4-1440-ele.png) · [Ela](C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-4-1440-ela.png) · [Trajetória](C:/Projetos/RedePill/layout/site-conceito/pagina.js:391) · [Túnel](C:/Projetos/RedePill/layout/site-conceito/pagina.css:485) | Montar uma cena contínua, com um cartão original sempre visível. Animar cópias através do vidro. Encostar a pilha no crachá e legendar “O médico lê suas respostas e confere o resumo”. Isso também explica a supervisão humana. |
| 4. No celular, o médico chega tarde | A 390 px, o palco tem cerca de 1.190 px de altura. Só a área vazia de respostas ocupa 190 px. A regra de 900 px soma quatro faixas fixas e três intervalos, totalizando 766 px de cena. [Captura de 390 px](C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-4-390-ele.png) · [Grade](C:/Projetos/RedePill/layout/site-conceito/pagina.css:780) | Abaixo de 560 px, usar três linhas com miniatura à esquerda e legenda à direita. Mirar 260–300 px para a cena em tamanho de texto padrão. Deixar as linhas crescerem com o zoom. |
| 5. A quebra do título separa artigo e sujeito | Nas três capturas, a primeira linha termina em “O”. No quadro, cada frase ocupa uma linha. O título do palco é um parágrafo. [Título atual](C:/Projetos/RedePill/layout/site-conceito/index.html:228) · [Direção do quadro](C:/Projetos/RedePill/layout/site-conceito/prompts/04-ia-medico.txt:3) | Dar a cada frase uma linha própria, com quebra interna permitida no zoom. Usar título semântico no nível da página. No desktop, reservar cerca de 40% da largura para título e direitos logo abaixo, e 60% para a cena. |

## b. A seção nos mundos

**Manter `#101114` nos seis estados.** O título é sempre **“A IA organiza. O médico decide.”** Os três direitos também são comuns. A cor do mundo entra no reflexo externo do vidro e no símbolo junto ao nome do segmento. Dentro do túnel passam apenas cartões e luz, como pede a [direção de arte da seção](C:/Projetos/RedePill/layout/site-conceito/prompts/04-ia-medico.txt:9).

Usaria **um cartão temático fixo**, identificado como “Exemplo ilustrativo”. Os textos abaixo são escritos de antemão. Nenhum vem do cadastro, das respostas ou do histórico da pessoa.

| Mundo | Fundo / detalhe | Peça 3D e movimento | Texto de apoio | Cartão ilustrativo |
|---|---|---|---|---|
| Neutro | `#101114` / `#C8F031` | Vidro com anel prateado. Reflexo atravessa a emenda uma vez. | A IA prepara um resumo das suas respostas para o médico conferir. | “Dúvidas para a consulta” |
| Cabelo | `#101114` / `#2DBE60` | Marca de pente no aro. Uma ondulação curta percorre o reflexo. | Você pode levar suas dúvidas sobre cuidados com o cabelo à consulta. | “Rotina de cuidados” |
| Vida sexual | `#101114` / `#FF4D6D` | Coração gravado no aro. Um pulso suave, sem traçado de monitor. | Você escolhe o que quer conversar sobre vida sexual com o médico. | “Assuntos para conversar” |
| Sono e mente | `#101114` / `#7A5CFF` | Lua crescente no aro. O reflexo desliza lentamente. | Sua rotina de sono pode fazer parte da conversa com o médico. | “Horários da rotina” |
| Energia e hormônios | `#101114` / `#FFB703` | Sol no aro. A luz sobe uma vez, como o amanhecer. | Em breve. Veja um exemplo de como organizar perguntas sobre disposição. | “Atividades do dia” |
| Peso | `#101114` / `#12B5A6` | Caminho curvo no aro. Um ponto percorre o traço sem régua nem números. | Em breve. Veja um exemplo de como preparar dúvidas sobre hábitos. | “Perguntas sobre hábitos” |

## c. Ele e Ela

**Recomendo D para o site todo.** A diferença única é a **etiqueta de linha**, com a palavra “Ele” em tinta `#101114` sobre lima `#C8F031`, ou “Ela” em tinta sobre tangerina `#FF8A3D`. A palavra permite reconhecer a linha também sem cor.

Nesta seção, a etiqueta fica junto de “Tecnologia com regra”. Assim, quem escolheu Sono e mente continua vendo a lua violeta ao trocar de linha. O crachá identifica exclusivamente o médico. Hoje a troca recolore também os vistos, os cartões e o clipe. [Cores das linhas](C:/Projetos/RedePill/layout/site-conceito/pagina.css:31) · [Vistos](C:/Projetos/RedePill/layout/site-conceito/pagina.css:479) · [Cartões e clipe](C:/Projetos/RedePill/layout/site-conceito/pagina.css:502)

## d. Interação

1. **Ao chegar**, mostrar entrada, resumo e médico já legíveis. Hoje o disparo ocorre com 50% da cena visível e é rearmado ao sair. Proponho uma execução por visita à seção, com nova execução por “Repetir demonstração”. [Disparo atual](C:/Projetos/RedePill/layout/site-conceito/pagina.js:411)
2. **De 0 a 1.200 ms**, três cópias saem em sequência. Até 400 ms, aproximam-se do túnel. Até 800 ms, alinham-se atrás da borda frontal do vidro. Até 1.200 ms, formam o resumo ao lado do crachá. O original permanece na entrada. O médico fica imóvel, sem carimbo de “aprovado”.
3. **No celular**, usar o mesmo percurso de cima para baixo. O dedo continua livre para rolar. Ao girar a tela ou trocar de mundo durante o movimento, cancelar o percurso e montar o quadro final nas novas posições.
4. **No teclado**, Tab alcança “Repetir demonstração” e “Como seguir sem IA”. Enter ou Espaço ativa os botões e o foco permanece visível. Para leitor de tela, usar uma lista ordenada com as três etapas e esconder as cópias decorativas.
5. **Com movimento reduzido ou pausa global**, mostrar de imediato o quadro completo. Trocar “Repetir” por “Ler as etapas”. Aplicar a preferência também se mudar durante a animação. O projeto já consulta a preferência do sistema e a pausa manual. [JavaScript](C:/Projetos/RedePill/layout/site-conceito/pagina.js:69) · [CSS](C:/Projetos/RedePill/layout/site-conceito/pagina.css:734)

## e. Recursos novos a produzir

1. **Um túnel de estúdio em duas camadas transparentes**, fundo e borda frontal, com vidro, refração, anel metálico e sombra de contato. Os cartões podem passar entre as camadas. Usar a seção 2 como referência de material e luz. [Coordenação 3D](C:/Projetos/RedePill/layout/site-conceito/COORDENACAO-3D.md:10)
2. **Dois quadros estáticos completos**, horizontal a 960 × 480 px e vertical a 600 × 560 px. Mostrar as três etapas simultaneamente. Título, direitos e legendas ficam em HTML para aceitar zoom.
3. **Cinco pequenos símbolos de mundo** para aplicar ao aro comum. A troca precisa carregar apenas o símbolo escolhido. A proposta dispensa vídeo por segmento.

## f. Riscos

1. **Regulação.** Explicar o uso da IA e a recusa antes do resumo. O médico avalia os originais, decide e comunica diagnóstico, prognóstico ou conduta. A V1 prevê o assistente nos bastidores, sem conversa clínica automatizada com o paciente. Registrar no prontuário o uso como apoio à decisão. Em “Como usamos IA”, informar finalidade, limites e grau de risco após avaliação documentada. Não antecipar a classificação do copiloto. [Res. CFM 2.454/2026, arts. 4º, 5º e 11–13](https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2026/2454_2026.pdf) · [Plano da V1](C:/Projetos/RedePill/layout/plano/plano-final.md:13)
2. **Privacidade e segurança.** No fluxo real, obter o consentimento previsto antes de coletar dados de saúde. Em caso de recusa da IA, encaminhar os originais diretamente ao médico. Quando houver resumo, enviar só campos necessários, sem nome, CPF ou contato. Tratar texto livre e anexos como dados. O médico precisa comparar original e resumo, corrigir erros e descartar sugestões. [Plano](C:/Projetos/RedePill/layout/plano/plano-final.md:15) · [Segurança do copiloto](C:/Projetos/RedePill/docs/compilado-negocio.md:849)
3. **Desempenho.** A seção 2 documenta cerca de 700 KB por vídeo. Para a seção 4, proponho até 150 KB para o quadro estático na largura do aparelho. Carregar a arte ao se aproximar da seção. Medir em Android no 4G contra as metas da página: conteúdo principal visível em até 2,5 s e JavaScript abaixo de 80 KB. [Referência 3D](C:/Projetos/RedePill/layout/site-conceito/COORDENACAO-3D.md:10) · [Metas](C:/Projetos/RedePill/layout/plano/plano-final.md:83)
4. **Acessibilidade.** Usar texto `#FFFFFF` sobre tinta, legendas de pelo menos 16 px, alvos de 44 × 44 px e foco de 3 px. Medir contraste mínimo de 4,5:1 para texto comum e 3:1 para controles. Nesta revisão, **não verifiquei** navegação real por teclado, leitor de tela, desempenho no 4G, tráfego de anúncios nem o atendimento após a recusa.

## g. Sugestões para o sistema de temas

1. **Definir a superfície por seção.** Na seção 4, o escuro marca a passagem da escolha de tratamento para a explicação de quem cuida. O mundo controla símbolo, reflexo e exemplo. A responsabilidade médica e os direitos têm a mesma redação em todos os mundos.
2. **Começar em neutro até haver escolha explícita.** Hoje a inicialização chama `escolherMundo("energia")`. Oferecer “Trocar tema” e “Ver todos os temas” no mesmo controle. Trocar Ele/Ela preserva o mundo escolhido. [Inicialização atual](C:/Projetos/RedePill/layout/site-conceito/pagina.js:649)
3. **Guardar a escolha na memória da aba.** Levar o segmento à etapa seguinte localmente e confirmar antes do primeiro envio autorizado. Manter `/ele` e `/ela` sem segmento no caminho, parâmetros ou identificadores de campanha. Bloquear captura automática de cliques, textos e imagens por ferramentas de anúncios. Testar as requisições ao trocar de mundo. [Funil previsto](C:/Projetos/RedePill/layout/plano/plano-final.md:33) · [Dados vedados aos rastreadores](C:/Projetos/RedePill/docs/compilado-negocio.md:827)
4. **Separar explorar de contratar.** Energia e Peso podem tematizar a página com “Em breve” por extenso. Nesses estados, oferecer “Ver temas disponíveis”. A escolha ilustrativa não deve iniciar anamnese nem pagamento para o segmento indisponível.

## h. Perguntas para o Helio

1. Quem serão o médico identificado na seção e o diretor técnico da página principal, com quais nomes e CRM/UF verificáveis?
2. Na estreia, quem recebe as respostas quando a pessoa escolhe “Seguir sem IA”, e em qual etapa essa escolha vale antes de qualquer envio ao copiloto?
3. A primeira versão gera apenas resumo ou também alertas e sugestões ao médico? Essa decisão muda o aviso ao paciente e a avaliação de risco. [Escopo proposto do copiloto](C:/Projetos/RedePill/docs/compilado-negocio.md:763)