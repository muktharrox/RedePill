## 1. Ponto a ponto

**Divergências da seção 4 da réplica**

| Tema | Posição do Astra após o debate |
|---|---|
| Mostrar o Anual | **Concordo com Fable. ABANDONO a chave da rodada 1.** Quando houver oferta anual, a pessoa deve conseguir comparar R$ 150 por mês com o compromisso de R$ 1.440 por ano antes de tocar em qualquer opção. |
| Degraus de acrílico | **Discordo. DEFENDO retirar os degraus sob os preços.** A avaliação vem primeiro, mas Mensal e Anual são alternativas entre si. A linha 571 descreve a estrutura comercial. O briefing registra a aprovação de “Mundos em cápsula”, sem registrar aprovação específica da escada. [Compilado, §4.5](C:/Projetos/RedePill/docs/compilado-negocio.md:564) · [Briefing, §1](C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md) |
| Ele e Ela | **Concordo com B. ABANDONO a tarja como assinatura da linha.** A tipografia distingue Ele e Ela em vários pontos da página, inclusive quando a pessoa chega direto a Preços. |
| Cápsula neutra | **Concordo em simplificar. ABANDONO os cinco motivos juntos.** A 56 px de largura, escolheria uma única paisagem sem segmento definido, com chão e horizonte sob o vidro. Só um brilho perde a pista visual de que aquilo é um terrário. |

**Mudanças de posição da seção 5 da réplica**

| Tema | Posição do Astra após o debate |
|---|---|
| Cápsula saltadora | **Concordo em parte. DEFENDO a peça parada no cabeçalho nas duas larguras.** A lateral do último degrau funciona no quadro, mas vincula o terrário ao Anual, justamente a oferta que pode sair do lançamento. [Quadro de conceito](C:/Projetos/RedePill/layout/site-conceito/escolhidas/06-precos.jpg) |
| Mundos “Em breve” | **Concordo. DEFENDO “Ver cuidados disponíveis”.** A pessoa pode explorar o mundo e consultar os preços do atendimento já aberto, sem receber oferta de um cuidado futuro. |
| Garantias | **Concordo. DEFENDO explicar cartão, Pix e avaliação separadamente.** Adoto a configuração por condição aprovada. Cada texto precisa dizer qual valor está em jogo e o que a pessoa verá no extrato. [Compilado, §§3.8 e 3.10](C:/Projetos/RedePill/docs/compilado-negocio.md:422) |

## 2. Fatos conferidos

| Item da seção 3 | Veredito e evidência |
|---|---|
| 1. Nove linhas de inclusos | **Certo.** São os mesmos três benefícios em três cartões. O plano pede uma tabela “rótulo”. Adoto uma só tabela para a assinatura, com “Inclui” e “Fica fora”. A avaliação merece descrição própria. [HTML, linhas 307–340](C:/Projetos/RedePill/layout/site-conceito/index.html:307) · [Plano, linha 58](C:/Projetos/RedePill/layout/plano/plano-final.md:58) |
| 2. Aparência de gráfico | **Certo quanto às medidas.** Os blocos têm 56, 124 e 196 px no desktop e 36 px cada no celular. A leitura de que o Anual “custa mais” é uma interpretação plausível da imagem. Com usuários, **não verifiquei**. [CSS desktop](C:/Projetos/RedePill/layout/site-conceito/pagina.css:559) · [CSS celular](C:/Projetos/RedePill/layout/site-conceito/pagina.css:790) |
| 3. Contraste dos cinco mundos | **Certos os arredondamentos.** Recalculei branco sobre verde **2,43:1**, turquesa **2,57:1**, coral **3,21:1**, violeta **4,37:1** e âmbar **1,75:1**, omitido pelo Fable. É errada a afirmação de que nenhuma cor serve para texto pequeno no violeta. Tinta `#101114` dá **4,32:1**, mas preto `#000000` dá **4,80:1**, acima de 4,5:1. [Cores do briefing](C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md) |
| 4. A candidata A dobra a produção 3D | **Errado como certeza.** Conferi os cinco MP4. Dez versões finais seriam necessárias **se** a cor da cerâmica estivesse gravada em dois clipes por mundo. Isso não demonstra o dobro do trabalho de produção. [Acervo e técnica da seção 2](C:/Projetos/RedePill/layout/site-conceito/COORDENACAO-3D.md) |

| Item da seção 3 | Veredito e evidência |
|---|---|
| 5. Três garantias prontas para publicar | **Errado tratá-las como prontas.** O compilado recomenda mensal sem fidelidade e aviso por WhatsApp três dias antes de cada **renovação**. A pergunta jurídica 20 deixa aberta a aplicação dos sete dias após a consulta. A entrega dos avisos, **não verifiquei**. [Renovação](C:/Projetos/RedePill/docs/compilado-negocio.md:423) · [Cancelamento](C:/Projetos/RedePill/docs/compilado-negocio.md:441) · [Pergunta 20](C:/Projetos/RedePill/docs/compilado-negocio.md:1008) |
| 6. Altura no celular | **Certo para o palco, errado para a seção inteira.** Conferi as dimensões dos PNGs de Ele e Ela. O palco mede **358 × 1.558 px** e a prancha inteira **390 × 2.956 px**. Os 900 px são uma meta proposta. [Palco](C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-6-390-ele.png) · [Prancha](C:/Projetos/RedePill/layout/site-conceito/logs/ver/prancha-6-390-ele.png) |
| 7. Preço sem contagem animada | **Certo.** As cifras já estão escritas no HTML. A interação da seção move a cápsula e os cartões. Defendo manter os valores legíveis desde o primeiro instante. [HTML](C:/Projetos/RedePill/layout/site-conceito/index.html:305) · [JavaScript](C:/Projetos/RedePill/layout/site-conceito/pagina.js:430) |

**Outras correções de fato**

1. **Inclinação e orientação.** No cálculo do cursor, o intervalo de −0,5 a +0,5 produz até **5° por lado em Y e 4° em X**. Os 10° são o percurso completo em Y. A cápsula de aproximadamente **28 × 64 px** aparece **em pé** após a rotação. [JavaScript, linhas 453–456](C:/Projetos/RedePill/layout/site-conceito/pagina.js:453) · [CSS da cápsula](C:/Projetos/RedePill/layout/site-conceito/pagina.css:585) · [Captura desktop](C:/Projetos/RedePill/layout/site-conceito/logs/ver/palco-6-1440-ele.png)
2. **Cobrança e devolução podem coexistir.** A reserva no cartão pode ser liberada antes do débito. Já um Pix pago pode exigir devolução. O problema real das garantias atuais é omitir **meio, valor e momento**. [Texto da página](C:/Projetos/RedePill/layout/site-conceito/index.html:347) · [Fluxos propostos](C:/Projetos/RedePill/docs/compilado-negocio.md:422)
3. **Exame de laboratório.** O compilado menciona **pedidos de exame**. Isso não basta para publicar que toda realização de exame fica por conta do paciente. Os quatro itens de cobertura ainda estão pendentes. [Compilado, linha 561](C:/Projetos/RedePill/docs/compilado-negocio.md:561) · [Plano, linha 89](C:/Projetos/RedePill/layout/plano/plano-final.md:89)

## 3. Posição final nas seis questões

| Questão | Decisão |
|---|---|
| **1. Dois itens ou três no lançamento?** | **Dois.** Primeira avaliação de **R$ 79** e acompanhamento de **R$ 150 por mês**, valores provisórios. Um botão, **“Começar minha avaliação”**. O conceito de teste conserva o Anual do briefing. Sua publicação depende de preço, abatimento, renovação e saída aprovados. [Compilado, linha 424](C:/Projetos/RedePill/docs/compilado-negocio.md:424) |
| **2. Como mostrar o Anual?** | **Dois cartões de seleção sempre visíveis**, sob “Acompanhamento”, com Mensal marcado de início. **1440 px:** cartões de 336 px lado a lado, intervalo de 16 px. **390 px:** cartões de 326 px empilhados, intervalo de 12 px, área inteira selecionável e altura livre para o texto. Escrever no próprio cartão **“R$ 1.440 por ano em 12 parcelas de R$ 120”**. |
| **3. Os degraus ficam?** | **Saem.** Com duas ofertas ou três, os títulos “Primeira avaliação” e “Depois, acompanhamento” explicam a ordem. **1440 px:** 32 px entre etapas e base acrílica de 8 px só sob o terrário. **390 px:** 24 px entre etapas e base de 4 px. Nenhuma opção de assinatura ganha altura por custar mais ou durar mais. |
| **4. Onde fica a cápsula?** | **No cabeçalho.** Ela identifica o mundo de toda a oferta. **1440 px:** peça de 96 × 162 px à direita do título, com 24 px de separação. **390 px:** peça de 56 × 96 px ao lado do título, com 12 px de intervalo. O subtítulo ocupa toda a largura abaixo. A imagem tem espaço reservado e fica fora da área dos botões. |

| Questão | Decisão |
|---|---|
| **5. Ele e Ela no site todo?** | **B, tipografia dos títulos.** **Presença:** a tarja muda um canto do cabeçalho. A Archivo estreita, em caixa alta e peso 800 para Ele, e larga, em peso 700 com uma palavra em itálico para Ela, distingue a linha ao longo da página. **Cor:** a tarja propunha duas cores por linha, quatro no sistema. Retiro os dois pares e deixo a cor do mundo no detalhe. **Nome:** a pendência da linha 91 é a marca **RedePill**. Os rótulos “Ele” e “Ela” podem seguir escritos no seletor, com o mesmo tratamento neutro. Em Preços, cifras e condições usam o mesmo desenho nas duas linhas para facilitar a comparação. [Tipografia prevista](C:/Projetos/RedePill/layout/plano/plano-final.md:53) · [Pendência do nome](C:/Projetos/RedePill/layout/plano/plano-final.md:91) |
| **6. O mundo “Em breve” volta ao neutro?** | **Preservar o mundo e delimitar a oferta.** Mostrar “Peso · Em breve” ou “Energia e hormônios · Em breve” no cabeçalho. A tabela recebe o título **“Preços dos cuidados disponíveis”** e identifica Cabelo, Vida sexual e Sono e mente. O botão **“Ver cuidados disponíveis”** leva à escolha de um cuidado aberto. |

## 4. O que faltou nas duas revisões

1. **O que autoriza a mensalidade.** Antes do botão de R$ 79, dizer se a aprovação médica inicia a assinatura automaticamente ou se a pessoa confirma em outro passo. Essa decisão muda o significado de “Começar minha avaliação”.
2. **Como o Pix renova.** Se cada mês exigir um novo pagamento manual, explicar isso junto à periodicidade. O plano ainda pede confirmação de Pix Automático na conta. [Plano, linha 92](C:/Projetos/RedePill/layout/plano/plano-final.md:92)
3. **O que acontece se o médico faltar.** É um caso diferente de avaliação sem indicação clínica. O compilado propõe reembolso também por falta ou atraso do médico. A regra aprovada merece uma resposta curta junto às condições da avaliação. [Compilado, linha 455](C:/Projetos/RedePill/docs/compilado-negocio.md:455)