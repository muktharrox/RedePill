## a. Crítica da seção atual

**Ficaria com os três blocos, nesta ordem: quem decide, quais são os limites e quem vê os dados.** O quadro permite entender a seção pelos títulos. A lista tem quatro frases curtas, e o crachá traz “Exemplo” junto ao CRM fictício. No celular, os blocos seguem a mesma ordem de leitura. Evidência: `07-confianca.jpg`, `palco-7-390-ele.png` e `index.html`, linhas 359–391.

| Prioridade | Evidência | Correção proposta |
|---|---|---|
| 1. O sigilo depende de chegar ao fim da animação | As três etiquetas aparecem no quadro, mas estão invisíveis nas três capturas do palco. O CSS começa com `opacity: 0`. O JS só revela as etiquetas a partir de 98% do percurso. `pagina.css`, linhas 612–620, e `pagina.js`, linhas 465–477. | Mostrar desde o primeiro instante **“Como usamos sua escolha”**, seguido de duas frases verificáveis sobre navegador e anúncios. Acrescentar “Quem pode acessar meus dados?”. Tirar “Protegido pela LGPD”. A frase “entre você e o médico” também merece revisão, pois o plano prevê que a IA receba parte das respostas. `plano-final.md`, linhas 13–15. |
| 2. O crachá identifica um exemplo, mas ainda não permite conferir quem responde pelo serviço | “Médico responsável · CRM-SC 00000 · Exemplo”. O crachá tem 230 px de largura e balança em ciclo de 8 s. `index.html`, linhas 361–366, e `pagina.css`, linha 595. | No conceito, manter a silhueta cinza e “Exemplo”. Na publicação, usar crachá parado, nome, função, CRM/UF e link “Conferir registro”. Identificar separadamente o estabelecimento e o diretor técnico. Assim a pessoa entende se está vendo quem responde pela clínica ou quem fará a consulta. |
| 3. O limite sobre estética parece valer para qualquer queixa | “Não receitamos para estética” aparece ao lado de três regras gerais em `index.html`, linhas 370–375. O compilado trata de uma restrição específica para hormônios, estética e desempenho nas linhas 890–901. | Trocar esse item geral por **“A assinatura não garante receita”**. Manter venda, resultado e urgência como limites comuns. Reservar o esclarecimento hormonal ao mundo correspondente. Junto de “Não atendemos urgência”, indicar “Em uma emergência, ligue 192”. |
| 4. A cor da linha e o tamanho do crachá ocupam espaço de leitura | O grande cartão muda de azul para ameixa entre `palco-7-1440-ele.png` e `palco-7-1440-ela.png`. Em `palco-7-390-ele.png`, ele ocupa cerca de 500 px de altura. No cartão de sigilo há quase 200 px entre o título e “Repetir”. | Usar fundo branco e texto em tinta nos três cartões. No celular, pôr a identificação ao lado de uma silhueta de 64 px, com texto de pelo menos 16 px. Deixar 16–24 px entre título, explicação e ação de privacidade. |
| 5. O topo da redoma é cortado durante a descida | O corte horizontal aparece nas duas capturas de 1440. A área visual tem 380 px e esconde o que sai dela. A redoma mede 318 px e parte de um deslocamento de 420 px. No celular, a área cai para 340 px. `pagina.css`, linhas 622, 636–644 e 798. | Manter a curva inteira dentro da cena desde o primeiro quadro. No desktop, partir com o vidro 40 px acima do encaixe e reservar essa folga acima da cúpula. Conferir início, meio e fim. No celular, usar a peça já fechada. |

## b. A seção nos mundos

**O mundo cabe dentro da cápsula.** A seção inteira mantém fundo branco, texto `#101114` e o título **“Quem decide é o médico. Sempre.”** Os quatro limites comuns ficam visíveis em qualquer escolha. Eu acrescentaria uma frase por segmento apenas quando ela esclarece uma dúvida de atendimento. As frases abaixo são propostas para validação clínica.

| Mundo | Cor e fundo | Peça 3D | Movimento | Título e texto de apoio |
|---|---|---|---|---|
| Neutro | Branco, detalhe grafite | Cápsula de cerâmica com vidro incolor, sem paisagem de segmento | Redoma desce uma vez | Título comum. “Na consulta online com médico, você conversa sobre as opções de cuidado.” |
| Cabelo | Branco, verde `#2DBE60` no capim | Campo com pente em forma de ponte | Mesma descida, capim parado | Título comum. “O médico avalia sua queixa de queda de cabelo.” Basta a regra geral sobre resultados. |
| Vida sexual | Branco, coral `#FF4D6D` no coração | Coração de vidro | Mesma descida, sem pulso contínuo | Título comum. “Antes de indicar um tratamento, o médico pergunta sobre sua saúde e os remédios que você usa.” |
| Sono e mente | Branco, violeta `#7A5CFF` no céu | Lua e nuvens | Mesma descida, céu parado | Título comum. “A avaliação do sono não garante renovação de receita.” Manter a orientação de emergência à vista. |
| Energia e hormônios | Branco, âmbar `#FFB703` no sol | Sol sobre morros | Mesma descida, sol fixo | Título comum. “Em breve. A proposta exclui uso hormonal para estética, ganho de massa ou desempenho esportivo.” |
| Peso | Branco, turquesa `#12B5A6` na estrada | Fita que vira estrada, sem números | Mesma descida, percurso fixo | Título comum. “Em breve. A indicação depende de avaliação clínica.” Sem meta de quilos ou prazo. |

Contraindicações individuais ficam na triagem privada, antes da cobrança. Isso evita que alguém se exclua do atendimento ao ler uma lista pública. O critério de peso citado no compilado pertence a outra empresa. Para Sono e mente, validar o alcance da primeira versão antes de divulgar regras sobre controlados. `compilado-negocio.md`, partes 1.3, 2.5, 5.3, 6.6 e 7.3–7.9, em especial linhas 299–305, 827–838 e 927–945.

## c. Ele e Ela

**Escolho D para o site todo.** A diferença marcante seria a forma do marcador da linha, sempre acompanhado do nome: **Ele** em uma aba de cantos retos e **Ela** em uma aba oval. Nesta seção, a aba fica junto ao título do primeiro cartão, fora do crachá. Assim, “Ele” ou “Ela” identifica a linha escolhida pela pessoa, sem sugerir o gênero de quem vai atendê-la. A mesma paisagem, fonte e identificação médica servem às duas linhas.

## d. Interação

1. **Ao entrar**, a pessoa já lê o responsável, os quatro limites e a explicação de sigilo. A versão sem JavaScript também entrega textos, registro e contato de privacidade.
2. **No desktop**, enquanto a cena passa da borda inferior até o meio da tela, o vidro percorre os 40 px e assenta na base. O cadeado fecha. Ao rolar para cima, a peça continua fechada. O sigilo nunca parece ser desligado.
3. **A 390 px**, usar a imagem fechada, com cerca de 160 px de altura, depois do texto. Dar prioridade a “Quem pode acessar meus dados?”. Retirar “Repetir” dessa versão.
4. **No teclado**, Tab chega a “Conferir registro” e ao controle de privacidade. Este abre com Enter ou Espaço, mantém o foco e informa se está expandido. A redoma fica fora da ordem de foco e da leitura por voz.
5. **Com movimento reduzido ou pausa**, mostrar o quadro fechado imediatamente, inclusive se a preferência mudar durante a descida. A rotina atual de rolagem não consulta `semMov()` e o botão de repetição ainda pinta dois estados nesse modo. `pagina.js`, linhas 283–289 e 472–487.

## e. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| Cena de sigilo | Base e cápsula sobre branco, redoma transparente separada e sombra de contato. Reservar folga para o topo arredondado. | WebP com transparência, em camadas |
| Interiores dos mundos | Adaptar as cinco paisagens da seção 2 à mesma câmera. Reunir as miniaturas em uma imagem comum para que a requisição de rede seja igual em qualquer escolha. | Uma prancha WebP compacta |
| Quadro estático | Composição fechada para celular, pausa e movimento reduzido. Reaproveitar as mesmas camadas. | WebP ou composição CSS estática |
| Identificação e privacidade | Crachá com texto selecionável, foto real autorizada quando disponível e painel com responsáveis pelo acesso, finalidade e contato. | HTML e foto WebP |

## f. Riscos

1. **Regulação.** Confirmar nome e registro da clínica, diretor técnico e CRM/UF antes da publicação. Manter a comunicação centrada na avaliação médica, sem imagem de medicamento, promessa de resultado, antes e depois ou modalidade de consulta ainda em aberto. `plano-final.md`, linhas 86–90. [Manual de publicidade médica do CFM](https://publicidademedica.cfm.org.br/manual/resolucao-comentada/capitulo-2/)
2. **Privacidade.** Um segmento ligado a uma pessoa pode revelar saúde ou vida sexual. Publicar “Sua escolha fica nesta página até você autorizar o envio” e “O segmento escolhido não vai para anúncios” só depois de testar o fluxo. Exibir “Dados no Brasil” apenas com escopo comprovado, inclusive para cópias e fornecedores. Não verifiquei hospedagem, acessos ou tráfego real. `compilado-negocio.md`, linhas 824–838. [LGPD, art. 5º](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm)
3. **Desempenho.** A seção 2 documenta cerca de 700 KB por vídeo. Para a seção 7, reaproveitar a direção de arte e carregar as imagens só perto da tela, com dimensões reservadas. Medir em Android no 4G. Metas do plano para a página: conteúdo principal visível em até 2,5 s e JavaScript abaixo de 80 KB. Não verifiquei essas métricas. `COORDENACAO-3D.md`, linhas 10–15, e `plano-final.md`, linhas 83–84.
4. **Acessibilidade.** Os três títulos visuais são parágrafos em `index.html`, linhas 360, 370 e 380. Usar títulos HTML na hierarquia da página. Testar navegação por títulos, foco visível, zoom de 200% e contraste de pelo menos 4,5:1 no texto comum. Não verifiquei teclado nem leitor de tela em execução.

## g. Sugestões para o sistema de temas

1. **Dar prioridade à função da seção.** Em confiança, o branco e a tinta comandam a leitura. O mundo muda a miniatura e, quando necessário, uma frase. Nome e forma identificam o mundo mesmo sem cor. A linha muda apenas a aba Ele/Ela.
2. **Separar prévia de escolha clínica.** Um anúncio abre `/ele` ou `/ela` em neutro. A pessoa escolhe o mundo na página. Guardar a escolha apenas na memória da aba, com “Trocar assunto” e “Voltar ao neutro”. Ao atualizar a página, voltar ao neutro. Levar a escolha ao cadastro só após confirmação e consentimento específico, separado do marketing. `plano-final.md`, linhas 29–37.
3. **Testar o que sai do navegador.** Selecionar cada mundo e comparar requisições. Antes do consentimento, a troca deve produzir zero requisições específicas do segmento. Conferir endereço, parâmetros de campanha, arquivos de mídia, registros de erro, pixels e gravação de sessão. Um endereço genérico sozinho não protege a escolha.
4. **Tratar “Em breve” como estado do serviço.** Energia e Peso podem mostrar a miniatura e os limites. Exibir “Em breve” em texto e oferecer “Ver cuidados disponíveis”. Só mundos disponíveis podem seguir como motivo de avaliação.

## h. Até 3 perguntas para o Helio

1. Quem será identificado como diretor técnico e quais dados verificáveis do estabelecimento e do médico já estão liberados para publicação?
2. Quem pode confirmar quais pessoas e fornecedores recebem o segmento e as respostas, onde os dados ficam guardados e qual contato de privacidade podemos publicar?
3. Qual limite de atendimento o diretor técnico aprova divulgar para **Sono e mente** na primeira versão, especialmente para quem procura renovação de receita?