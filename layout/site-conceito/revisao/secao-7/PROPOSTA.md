# Seção 7 · Confiança: proposta de melhoria

Todas as rodadas rodaram: Astra 1, 2 e 3, Gemini Carbon e Gemini Neon. Nenhuma falhou.

## Resumo

1. O sigilo hoje só aparece quando a redoma fecha. Nas três capturas ele está invisível. Passa a ficar escrito desde o início.
2. A redoma vira peça de estúdio inteira, sem topo cortado. Desce uma vez no desktop e fica parada no celular.
3. "Não receitamos para estética" sai. Entra "A assinatura não garante receita". O crachá vira credencial real e neutra.
4. O mundo escolhido aparece só dentro da cápsula. A seção não muda de cor nem de movimento.
5. Ele e Ela: um cartão escuro por seção (tinta ou ameixa) e o par de destaque (lima ou tangerina).

## 1. O que funciona hoje e fica

1. O título "Quem decide é o médico. Sempre." Igual em todos os mundos.
2. A ordem dos três blocos: quem decide, os limites, o sigilo.
3. O crachá como objeto, com "Exemplo" e silhueta cinza enquanto não houver médico real.
4. A redoma sobre a cápsula como imagem de proteção, em cartão escuro.
5. A lista "O que a gente não faz" com quatro frases curtas.

## 2. Problemas, em ordem de impacto

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | As provas do sigilo ficam invisíveis até a redoma fechar. Sobra um buraco de 150 a 200 px | `pagina.css` 612-620; `pagina.js` 470; as três capturas do palco | Texto do sigilo no HTML inicial, visível com ou sem JavaScript |
| 2 | Topo da redoma cortado. No celular, cortado até com ela fechada (24 px) | Área de 380 px com corte, redoma de 318 px, subida de 420 px (css 622, 636-641, 798) | Peça inteira, com 32 px de folga acima da curva |
| 3 | "Não receitamos para estética" afasta quem veio por cabelo | `index.html` 374; compilado 7.3 | Trocar por "A assinatura não garante receita" |
| 4 | Etiquetas amplas demais: "Nada vai para anúncios", "Protegido pela LGPD", "Dados no Brasil" | `index.html` 382-384; compilado 6.6 (o plano prevê evento genérico de anúncio) | Fatos checáveis e painel "Quem pode acessar meus dados?" |
| 5 | "Entre você e o médico" ignora que a IA recebe parte das respostas | `index.html` 380; plano, linhas 13-15 | Título novo: "Quem lê o que você conta." |
| 6 | Crachá não permite conferir quem responde pelo serviço | `index.html` 361-366; compilado 5.3, 7.4 e 7.8 | Nome, "Médico · Diretor técnico", CRM/UF, RQE se houver especialidade, registro da clínica, link "Conferir no CFM" |
| 7 | A cápsula do sigilo é o mundo Energia ("Em breve"), e a página já abre com Energia escolhido | `index.html` 390; `pagina.js` 649 | Cápsula neutra. Nenhum mundo pré-escolhido |
| 8 | Redoma ao vivo é um retângulo com degradê | css 636-644 contra `07-confianca.jpg` | Redoma renderizada, em camada |
| 9 | Celular: cartão do médico com cerca de 500 px e cartão do sigilo com cerca de 730 px | `palco-7-390-ele.png` | Crachá deitado (cerca de 200 px). Sigilo com texto primeiro e peça de 176 px |
| 10 | "Pausar movimento" não pausa a redoma | js 472-478 e 487 | Com movimento reduzido, a peça nasce fechada |
| 11 | Os três títulos são parágrafos | `index.html` 360, 370, 380 | Títulos HTML de verdade |
| 12 | Na linha Ela o cartão preto não pertence à paleta | `palco-7-1440-ela.png` | Cartão do sigilo em ameixa |

## 3. A seção nos mundos

Regras: fundo e cartões iguais em todos os mundos. O mundo aparece **só dentro da cápsula**. O nome do segmento não é escrito nesta seção (fica no cabeçalho). Quatro limites comuns: "Não vendemos remédio. A receita é sua: compre onde quiser." · "Não prometemos resultado." · "A assinatura não garante receita." · "Não atendemos urgência. Em emergência, ligue 192."

| Mundo | Cor e fundo | Peça 3D | Movimento | Título e texto de apoio |
|---|---|---|---|---|
| Neutro | Seção branca. Cartão do médico no tom claro da linha, limites em branco, sigilo no tom escuro da linha | Cápsula neutra: cerâmica, vidro e luz suave | Redoma desce 48 px, uma vez | Título comum · "Um médico com CRM lê o seu caso e decide. A IA só organiza." |
| Cabelo | Igual. Verde só dentro da cápsula | Capim e pente-ponte, parados | Igual | Título comum · "O médico investiga a causa da queda antes de indicar tratamento." |
| Vida sexual | Igual. Coral só dentro da cápsula | Coração de vidro, sem pulso | Igual | Título comum · "Antes de indicar um tratamento, o médico pergunta sobre sua saúde e os remédios que você usa." |
| Sono e mente | Igual. Violeta só dentro da cápsula | Lua e nuvens, paradas | Igual | Título comum · Limite extra: "Nesta fase, o médico não receita remédio controlado para sono." · "Emergência: 192. Precisa conversar agora: CVV 188." |
| Energia e hormônios | Fica no neutro enquanto for "Em breve" | Cápsula neutra | Igual | Quando abrir: "Hormônio só com exame que comprove a falta. Nunca para estética, massa ou performance." |
| Peso | Fica no neutro enquanto for "Em breve" | Cápsula neutra | Igual | Quando abrir: "Sem meta de quilos nem prazo. O médico avalia histórico e exames antes de indicar." |

Toda frase de segmento depende do diretor técnico e da advogada.

## 4. Ele e Ela: a diferença única

**Escolha da seção: A ajustada.** A linha manda em **uma superfície por seção e no par de destaque**. O mundo manda na cor. A cerâmica da cápsula é branca nas duas linhas, então cada peça 3D é feita uma vez.

O ajuste veio do Carbon e do Neon: onde há vidro, a superfície de Ela é ameixa, não creme. Vidro e cerâmica branca somem no creme, e tangerina sobre creme tem contraste de 2,16 para 1 (o mínimo para ícone é 3).

| Peça da seção 7 | Ele | Ela |
|---|---|---|
| Cartão do sigilo | Tinta `#101114`, texto branco | Ameixa `#4B1D6B`, texto branco |
| Cadeado (único destaque) | Lima `#C8F031` (14 para 1) | Tangerina `#FF8A3D` (5,3 para 1) |
| Cartão do médico | Névoa `#F2F4F7` | Creme `#FFF4E8` |
| Cartão dos limites | Branco com borda de 1 px | Branco com borda de 1 px |
| Crachá | Neutro: branco, clipe cinza, "Exemplo" em cinza com tinta | Igual |

O crachá não leva lima nem tangerina, para não ligar o médico a Ele ou Ela.

## 5. Interação e movimento

1. A seção entra com tudo escrito: responsável, quatro limites e os fatos do sigilo.
2. Cartão do sigilo, título "Quem lê o que você conta." e quatro fatos: "O médico lê tudo. É ele quem decide." · "A IA organiza suas respostas, separadas do seu cadastro." · "Anúncio não recebe seu tratamento nem suas respostas." · "Sua escolha de assunto fica neste aparelho até você autorizar o envio."
3. Abaixo, o painel "Quem pode acessar meus dados?" (elemento nativo de abrir e fechar): suporte, pagamento, onde os dados ficam, país onde a IA processa, contato do encarregado de dados.
4. Desktop: quando o cartão entra na tela, a redoma desce 48 px em 550 ms e encaixa. Uma vez. Um brilho curto em CSS marca o encaixe.
5. O cadeado está fechado desde o início. Rolar para cima não reabre: o sigilo nunca parece desligado.
6. **Celular (390 px):** crachá deitado, com foto de 56 a 64 px ao lado do texto. Limites em uma coluna. Sigilo: título, fatos e painel primeiro; depois a peça fechada e parada, com 176 px. Sem animação.
7. **Teclado:** Tab chega a "Conferir no CFM" e ao painel. O painel abre com Enter ou Espaço e informa o estado. A redoma fica fora do foco e da leitura por voz. Alvos de toque com 44 px.
8. **Movimento reduzido ou "Pausar movimento":** quadro fechado na hora, mesmo se a preferência mudar no meio.
9. **Alto contraste do sistema:** cartões e redoma com contorno visível.
10. "Repetir" existe só na página de aprovação. "Voltar ao neutro" fica no cabeçalho do site.

## 6. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| Redoma de vidro | Render de estúdio, vidro grosso com brilhos, uma versão só, para fundo escuro | WebP com transparência |
| Base | Base branca redonda, com sombra de contato. O cadeado é ícone por cima | WebP com transparência |
| Cápsula neutra | Cerâmica branca, vidro e luz suave, sem paisagem | WebP, mesma câmera das outras |
| Prancha de interiores | Cabelo, Vida sexual e Sono na mesma câmera da seção 2, numa imagem só. Quadros de 320 por 320 px, até 120 KB. O pedido de rede fica igual em qualquer mundo | Uma prancha WebP |
| Quadro fechado | Composição final para celular, pausa e movimento reduzido, com as mesmas camadas | WebP ou CSS |
| Foto do diretor técnico | Foto real e autorizada. Não é imagem gerada | JPG ou WebP |

Sem vídeo nesta seção. Energia e Peso entram na prancha só quando abrirem.

## 7. Riscos e travas

| Tipo | Risco | Tratamento |
|---|---|---|
| Regulação | Crachá de exemplo chegar à publicação | Trava automática: a publicação falha se o HTML tiver "Exemplo" ou "CRM-SC 00000" |
| Regulação | Citar especialidade sem RQE; frase de segmento virar promessa | Diretor técnico e advogada aprovam crachá e frases. Sem nome de remédio |
| Regulação | Faltar o aviso de que o médico pode pedir consulta presencial (Res. CFM 2.314) | Avaliar como 5º limite comum, com a advogada |
| Privacidade | Fato do sigilo sem prova. Pessoa digita nome ou CPF em campo aberto e isso chega à IA | Cada fato só entra depois de teste. Mascarar CPF, telefone e e-mail antes da IA |
| Privacidade | Segmento vaza por endereço, nome de arquivo, evento, registro ou script de terceiro | Mundo só na memória da página. Comparar pedidos de rede de cada mundo. Link do CFM sem enviar a página de origem |
| Privacidade | "Apagamos em 30 dias" confundir com prontuário, que tem guarda longa por lei | Separar questionário abandonado de prontuário antes de prometer |
| Desempenho | Prancha pesada em Android básico | Teto de 120 KB, carregar perto da tela, dimensões reservadas |
| Acessibilidade | Lima sobre branco (1,3 para 1) e tangerina sobre claro (2,2 para 1) | Destaque só sobre a superfície escura da linha |
| Produção | Câmera e luz diferentes das cápsulas da seção 2 | Sair da mesma cena 3D mestra |

Não verificado em execução: teclado, leitor de tela, zoom de 200% e tela de 320 px.

## 8. Onde os modelos discordaram

| Tema | Fable | Astra | Carbon | Neon | Escolha e motivo |
|---|---|---|---|---|---|
| Ele e Ela | A com corte | D (aba reta ou oval), depois A com corte | D: fundo externo e cofre escuro da linha | D: tinta escura e cantos diferentes | **A ajustada.** Soma a A com o cofre escuro do Carbon. Cantos por linha recusados: são duas diferenças e repetem clichê de forma por gênero |
| Sigilo em Ela | Creme | Creme | Tinta-ameixa `#1A1024` | Ameixa `#3B1654` | **Ameixa `#4B1D6B`**, que já é da marca. Quase preto não diferencia de Ele |
| Cartão do médico | Branco | Branco | Branco sobre moldura névoa ou creme | Névoa com borda | **Tom claro da linha.** Crachá branco some em cartão branco |
| Celular | Descida curta | Parada, 160 px | Parada, 176 px | Parada, 160 a 180 px | **Parada, 176 px.** Três contra um. Fable cedeu |
| Curso no desktop | 64 a 96 px | 40 px | 48 px em 550 ms | 40 a 56 px | **48 px.** Ajustar no protótipo |
| Vidro fosco | Forte, depois leve | Leve | Cortar | Cortar | **Cortar a segunda imagem.** Brilho em CSS marca o encaixe |
| Chegada por anúncio | Tematizar com código lido só no navegador | Sempre neutro | Sempre neutro | Sempre neutro | **Neutro**, e pergunta ao Helio. Muda o rascunho do briefing |
| Recarregar | Mantém na aba | Volta ao neutro | Volta ao neutro | Volta ao neutro | **Volta ao neutro.** Protege tela dividida e scripts de terceiros não leem |
| Frase de Cabelo | "Não mostramos antes e depois" | Nenhuma | "Investiga a causa da queda" | "Pode pedir exames" | **A do Carbon, como apoio.** Fable cedeu |
| Título do sigilo | "É sigilo médico" | "Quem pode acessar suas respostas?" | "Protegidas em cada etapa" | "Sigilo médico e controle" | **"Quem lê o que você conta."** A pergunta do Astra em palavra do dia a dia |
| Caminho sem IA | Não tratou | Só depois de testado | Cortar | Cortar se não testado | **Manter, só depois de testado.** A norma do CFM proíbe recusar quem recusa IA (compilado 2.5) |
| Nome do mundo na seção | Etiqueta com ícone e nome | Nome e ícone | Cortar | Não tratou | **Cortar aqui.** Expõe o assunto na tela. O nome fica no cabeçalho |

**Do Gemini, aceitei:** sigilo escuro nas duas linhas · peça parada no celular · corte do fosco · trava de publicação do crachá · RQE, alto contraste, mascarar texto livre e prancha só com os 3 mundos disponíveis.

**Do Gemini, recusei:**
1. Cantos diferentes por linha (Neon): motivo na tabela.
2. Tirar lima e tangerina do site (Neon): sobre a superfície escura o contraste passa.
3. Cortar o caminho sem IA (Carbon): é exigência da norma.
4. "Suas respostas são protegidas em cada etapa" (Carbon): é tão vaga quanto "Protegido pela LGPD".
5. "Receitas de controle especial" (Neon) e "saúde mental leve" (Carbon): a primeira é jargão e deixa de fora a receita azul; a segunda é promessa clínica.

Também não procede o alerta do Carbon sobre o "×" lido em voz alta: o ícone já está escondido do leitor de tela (`index.html` 372).

**Sem solução:** o rótulo da candidata (dois votos A, dois votos D, embora A ajustada e a D do Carbon sejam quase iguais); a chegada por anúncio; a frase de Sono, que depende do diretor técnico; e a fita métrica de Peso, que o Carbon acha que reforça pressão estética.

## 9. Perguntas para o Helio

1. **Quem assina?** Quem é o diretor técnico (nome, CRM/UF, RQE) e quem confirma os fatos do sigilo: quem recebe o quê, onde a IA processa, contato de privacidade?
2. **Anúncio de cabelo abre o site já em Cabelo, ou sempre neutro?** Os três modelos votaram neutro, por sigilo. Isso muda a sua ideia de "chegada por anúncio".
3. **Impacto ou regra?** Hoje a seção tem um bloco azul forte. A proposta usa tons claros e um cartão escuro. Carbon e Neon avisaram que ela perde força. Você prefere manter um bloco de cor forte?

## Sugestões para o sistema de temas

1. **A função da seção vem antes do mundo.** Em confiança, o mundo aparece só dentro da cápsula. Vento, pulso e deriva ficam para as seções de desejo.
2. **Linha é uma superfície escura por seção e o par de destaque, só em CSS.** Ele: tinta com lima. Ela: ameixa com tangerina. Vidro sempre sobre escuro. Lima e tangerina nunca direto sobre branco, creme ou cor de mundo.
3. **O site abre neutro e o mundo vive só na memória da página.** Nenhum mundo pré-escolhido (hoje a página inicia em Energia). "Voltar ao neutro" fixo no cabeçalho.
4. **Teste de privacidade como regra de entrega:** trocar de mundo não pode gerar endereço, pedido de rede ou evento próprio do segmento. Imagens em prancha única. Sem gravação de sessão.
5. **"Em breve" é estado do serviço.** Energia e Peso têm prévia só na seção 2 e não tematizam o site.

Extra: produzir as cápsulas em camadas com transparência. Hoje a cor do mundo está pintada no fundo de cada imagem (`pagina.css` 69-73).
