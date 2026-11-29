# Seção 7 · Confiança: consenso Fable e Astra

Texto do Fable depois de duas rodadas com o Astra (`1-fable-revisao.md`, `2-astra-r1.md`, `3-fable-replica.md`, `4-astra-r2.md`). O que ficou sem acordo está na tabela do fim. Nada foi escondido.

Quem cedeu o quê, em resumo:
- **Astra cedeu:** candidata D (passou para A com corte), três cartões brancos, frase de Sono sobre renovação.
- **Fable cedeu:** cadeado aberto no início, cota de 10% de cor, limite obrigatório em todo mundo, item de Vida sexual sobre o coração, movimento diferente por mundo, botão que abre a redoma, rolagem que arrasta a redoma.
- **Correção de fato:** o Fable escreveu que o cadeado "muda só de cor". Ele também cresce 12% (`pagina.css` 635). O desenho é igual nos dois estados.

## a. Crítica da seção atual

**Fica:** o título "Quem decide é o médico. Sempre."; os três blocos na ordem quem decide, limites, sigilo; o crachá com "Exemplo"; a redoma como imagem de proteção.

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | As provas do sigilo só aparecem quando a redoma fecha. Nas três capturas elas estão invisíveis | `pagina.css` 612-620; `pagina.js` 470 | Texto do sigilo visível desde o início, com ou sem JavaScript |
| 2 | Topo da redoma cortado. No celular o corte fica até com ela fechada (24 px) | Área de 380 px com corte, redoma de 318 px a 46 px da base, subida de 420 px (css 622, 636-641). No celular a área cai para 340 px (css 798) | Reservar altura para a curva inteira nos dois tamanhos. Curso curto |
| 3 | "Não receitamos para estética" parece valer para qualquer queixa, inclusive cabelo | `index.html` 374; compilado 7.3 | Sai da lista comum. Entra "A assinatura não garante receita" |
| 4 | Etiquetas do sigilo amplas demais | `index.html` 382-384. "Nada vai para anúncios" não cabe no plano, que prevê evento genérico (compilado 6.6). "Protegido pela LGPD" não diz nada | Três fatos checáveis e o painel "Quem pode acessar meus dados?" |
| 5 | "Entre você e o médico" ignora que a IA recebe parte das respostas | `index.html` 380; plano, linhas 13-15 | Título novo: "O que você conta é sigilo médico." (validar com a advogada) |
| 6 | Crachá não permite conferir quem responde pelo serviço | `index.html` 361-366; compilado 5.3, 7.4 e 7.8 | Nome, "Médico · Diretor técnico", CRM/UF, link "Conferir registro" e o registro do estabelecimento. Crachá parado e sem marca de Ele ou Ela |
| 7 | A cápsula do sigilo é o mundo Energia, que está "Em breve". E a página inicia com `escolherMundo("energia")` | `index.html` 390; `pagina.js` 649 | Cápsula neutra no estado neutro. Nenhum mundo pré-escolhido |
| 8 | Redoma ao vivo é um retângulo com degradê | css 636-644 contra `07-confianca.jpg` | Redoma renderizada, em camada |
| 9 | "Pausar movimento" não pausa a redoma. O "Repetir" pinta dois estados nesse modo | js 472-478 e 487 | Com movimento reduzido, a peça nasce fechada |
| 10 | Celular: cartão do médico com cerca de 500 px e cartão do sigilo com cerca de 730 px, com 200 px vazios | `palco-7-390-ele.png` | Crachá deitado (foto de 64 px ao lado do texto). Sigilo: texto primeiro, peça depois |
| 11 | Os três títulos são parágrafos, não títulos HTML | `index.html` 360, 370, 380 | Usar títulos na hierarquia da página |
| 12 | Na linha Ela o cartão preto não pertence à paleta | `palco-7-1440-ela.png` | Cartão do sigilo usa a superfície da linha |

## b. A seção nos mundos

Regras comuns:
1. Fundo branco e texto em tinta em todos os mundos. Título igual em todos.
2. O mundo aparece em dois lugares: dentro da cápsula e numa etiqueta com **ícone e nome**. Sem cota numérica de cor.
3. O nome do segmento não é escrito no cartão do sigilo.
4. Quatro limites comuns: "Não vendemos remédio. A receita é sua: compre onde quiser." · "Não prometemos resultado." · "A assinatura não garante receita." · "Não atendemos urgência. Em emergência, ligue 192."
5. Frase extra de segmento só quando muda a decisão de buscar atendimento, com aval do diretor técnico.

| Mundo | Cor e fundo | Peça 3D | Movimento | Título e texto de apoio |
|---|---|---|---|---|
| Neutro | Branco. Sem cor de mundo | Cápsula neutra: cerâmica, vidro e luz suave | Redoma desce uma vez. Fosco leve ao encaixar | Título comum · "Um médico com CRM lê o seu caso e decide. A IA só organiza." |
| Cabelo | Branco. Verde só dentro da cápsula e na etiqueta | Capim e pente-ponte, parados | Igual | Título comum · "O médico avalia sua queixa de queda de cabelo." · Frase extra: sem acordo (ver divergências) |
| Vida sexual | Branco. Coral só na cápsula e na etiqueta | Coração de vidro, sem pulso | Igual | Título comum · "Antes de indicar um tratamento, o médico pergunta sobre sua saúde e os remédios que você usa." |
| Sono e mente | Branco. Violeta só na cápsula e na etiqueta | Lua e nuvens, paradas | Igual | Título comum · Frase extra: "Nesta fase, a avaliação de sono não inclui prescrição de controlados." |
| Energia e hormônios | Site segue neutro. Prévia local com "Em breve" escrito | Sol sobre morros, só na prévia | Igual | Quando abrir: "Hormônio só com exame que comprove a falta. Nunca para estética, massa ou performance." |
| Peso | Site segue neutro. Prévia local com "Em breve" escrito | Estrada de fita métrica, sem números | Igual | Quando abrir: "A indicação depende de avaliação clínica." Sem meta de quilos nem prazo |

Orientação de crise em Sono: o diretor técnico define duas frases, uma para emergência e outra para apoio emocional. "Em crise" sozinho é vago.

## c. Ele e Ela

**Acordo: candidata A com um corte.** A linha manda na superfície e no par de destaque. O mundo manda na cor. A cerâmica da cápsula fica branca nas duas linhas (assim cada peça 3D é feita uma vez, não duas).

| Peça da seção 7 | Ele | Ela |
|---|---|---|
| Cartão do sigilo (a única superfície de linha da seção) | Tinta `#101114`, texto branco | Creme `#FFF4E8`, texto em tinta |
| Clipe do crachá, etiqueta "Exemplo", cadeado | Lima | Tangerina |
| Cartões do médico e dos limites | Brancos | Brancos |

O crachá não leva marca de Ele ou Ela, para não sugerir o gênero de quem atende. O nome da linha continua escrito no cabeçalho.

## d. Interação

1. A seção entra com todo o texto visível: responsável, quatro limites, três fatos do sigilo.
2. Desktop: quando o cartão do sigilo entra na tela, a redoma faz **uma** descida e encaixa. Não fica presa à rolagem e não para no meio.
3. Ao encaixar, o vidro ganha um fosco leve. A paisagem continua reconhecível. O cadeado está fechado desde o início e só recebe a cor de destaque.
4. Rolar para cima não reabre. O sigilo nunca parece desligado.
5. Três fatos fixos: "Sua escolha fica neste aparelho até você autorizar o envio" · "Anúncio não recebe seu tratamento nem suas respostas" · "A IA lê sem seu nome, CPF e contato". Cada um só entra depois de testado.
6. Painel "Quem pode acessar meus dados?": quem vê o quê (médico, IA, suporte, pagamento), onde fica guardado, contato de privacidade e como pedir atendimento sem IA. Fatura, avisos e descarte em 30 dias entram quando confirmados.
7. "Voltar ao neutro" fica no cabeçalho e tira de uma vez paisagem, nome e destaques do segmento.
8. Celular (390 px): crachá deitado; limites em uma coluna; no sigilo, texto e painel primeiro, peça depois, com altura reservada para a curva inteira.
9. Teclado: Tab chega a "Conferir registro" e ao painel. O painel abre com Enter ou Espaço e informa se está aberto. A redoma fica fora do foco e da leitura por voz.
10. Movimento reduzido ou pausa: quadro fechado na hora, mesmo se a preferência mudar no meio da descida.

"Repetir" existe só na página de aprovação.

## e. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| Cena do sigilo em camadas | Base, cápsula e redoma separadas, com sombra de contato e folga para o topo curvo. Redoma em duas versões: clara e fosco leve. Testar sobre tinta e sobre creme | WebP com transparência |
| Cápsula neutra | Cerâmica branca, vidro e luz suave, sem paisagem | WebP com transparência |
| Prancha de interiores | As cinco paisagens na mesma câmera, numa imagem só. O pedido de rede fica igual em qualquer mundo | Uma prancha WebP |
| Quadro fechado | Composição final para celular, pausa e movimento reduzido, feita com as mesmas camadas | WebP ou composição em CSS |
| Ícones de mundo | Cinco ícones de traço para a etiqueta com nome | SVG |
| Crachá e painel | Texto selecionável, foto real autorizada quando houver, painel de acesso aos dados | HTML e foto |

Sem vídeo nesta seção.

## f. Riscos

| Tipo | Risco | Tratamento |
|---|---|---|
| Regulação | Publicar sem diretor técnico, CRM/UF e registro do estabelecimento | Pendência 1 do plano. Sem isso a seção não vai ao ar |
| Regulação | Frase de segmento vira promessa ou regra clínica errada | Diretor técnico e advogada aprovam cada frase. Sem nome de remédio |
| Privacidade | Promessa de sigilo sem prova | Cada fato só entra depois de teste do fluxo real |
| Privacidade | O segmento vaza por endereço, nome de arquivo, evento, registro de erro ou gravação de sessão | Comparar os pedidos de rede de cada mundo. Antes do consentimento, zero pedido próprio de segmento |
| Privacidade | Tela temática vista por outra pessoa | "Voltar ao neutro" no cabeçalho |
| Desempenho | Peso das camadas no 4G | Carregar perto da tela, com dimensões reservadas. Medir em Android. Sem desfoque ao vivo |
| Acessibilidade | Títulos como parágrafo, foco, zoom de 200%, contraste sobre creme | Corrigir os títulos e testar com teclado e leitor de tela (não verificado em execução) |

## g. Sugestões para o sistema de temas

1. **A função da seção vem antes do mundo.** Em seção de confiança, branco e tinta comandam. O mundo troca a miniatura e, se preciso, uma frase. Vento, pulso e deriva ficam para as seções de desejo.
2. **Linha é superfície e par de destaque, uma superfície por seção.** Feita só em CSS. Definir qual é a cor de marca do estado neutro, já que azul e ameixa deixam de ser a paleta inteira.
3. **Separar prévia de escolha.** Nenhum mundo pré-escolhido. A escolha só segue para o cadastro com confirmação e consentimento próprio.
4. **Teste de privacidade como regra do site:** trocar de mundo não pode gerar pedido de rede, endereço ou evento que entregue o segmento.
5. **"Em breve" é estado do serviço.** Energia e Peso mostram prévia local e não tematizam o site nem seguem para a avaliação.

Extra: produzir cápsulas com fundo transparente. Hoje a cor do mundo está pintada no fundo de cada imagem (`pagina.css` 69-73).

## h. Perguntas para o Helio

1. Quem é o diretor técnico e quais dados dele e do estabelecimento já podem ser publicados?
2. Quem confirma o que cada pessoa e cada fornecedor recebe (segmento, respostas, cobrança), onde os dados ficam e qual contato de privacidade publicar?
3. Chegada por anúncio: o site já abre no mundo do anúncio, ou sempre abre neutro e a pessoa escolhe? (ver divergência 3)

## Divergências que sobraram

| # | Tema | Fable | Astra | Estado |
|---|---|---|---|---|
| 1 | Celular | Peça compacta com uma descida curta, uma vez. É a tela mais vista e o movimento é o pedido do Helio | Composição fechada e parada, com cerca de 160 px, depois do texto | Sem acordo |
| 2 | Curso da redoma no desktop | 64 a 96 px. Menos que isso não se lê como "desce e protege" | 40 px como ponto de partida. Julgar pela leitura do encaixe | Sem acordo no número. Acordo em decidir no protótipo |
| 3 | Chegada por anúncio | Pode tematizar na chegada se o código for lido só no navegador e apagado do endereço antes de qualquer medição | Sempre neutro. Código que permite deduzir o segmento já revela a escolha | Sem acordo. Vai para o Helio |
| 4 | Recarregar a página | Mantém o mundo enquanto a aba estiver aberta | Volta ao neutro | Sem acordo |
| 5 | Frase extra de Cabelo | "Não mostramos antes e depois." É verdade, é trava e diferencia | Nenhuma. É regra de produção de imagem, não dúvida de quem chega | Sem acordo |
| 6 | Força do fosco | Queria fosco forte, que escondesse o mundo | Fosco leve, paisagem reconhecível | Fable cedeu ao leve. Registrado porque muda a peça |
