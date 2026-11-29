# Seção 8 · Fechamento: réplica do Fable à rodada 1 do Astra

Li `2-astra-r1.md` só depois de gravar `1-fable-revisao.md`.

## 1. Onde concordamos (vira base do consenso)

| Tema | Posição comum |
|---|---|
| Primeira dúvida | Fica aberta. Diz "Não" antes do botão |
| Rodapé | Branco, fora da faixa, igual em todos os mundos e nas duas linhas |
| "Leva 3 minutos" | Só entra depois de medir. Até lá, texto sem número |
| Cápsulas | As 5 juntas só no neutro. Com mundo escolhido, uma só, grande |
| "Em breve" | Escrito por extenso. Botão vira "Ver segmentos disponíveis". Nunca é ponto de partida da avaliação |
| Sanfona | "−" no lugar do "×". Painel fechado fora da leitura. "Dúvidas" vira título de verdade |
| Cancelamento | Tirar "1 clique". Dizer quando a cobrança acaba, no mensal e no anual |
| Celular | Sem órbita. Composição parada, 3 atrás e 2 na frente |
| Privacidade | Mundo fora do endereço, dos parâmetros e dos pixels |

## 2. Onde o Astra viu e eu não

1. **Prioridade do rodapé.** Ele pôs em 1º, eu em 3º. Ele tem razão: é o único item que impede a publicação (`plano-final.md`, linha 88).
2. **Cápsula que se move não deve ser botão.** Alvo em movimento é ruim para mouse, toque e teclado. Mudo de posição: as cápsulas ficam decorativas e um seletor parado faz a escolha.
3. **"Conhecer" não é "escolher".** Passar o cursor não troca o mundo. Só uma ação clara troca. Aceito.
4. **Energia e Peso com o mesmo destaque dos disponíveis no neutro.** Eu só marquei "Em breve" depois da escolha. Precisa do selo também na órbita.
5. **Movimento que toca uma vez e para** ("o sol sobe uma vez e para"). Melhor que laço infinito: cansa menos e dispensa botão de pausa no mundo escolhido.
6. **Botão antes da arte no celular.** Eu tinha posto a arte em cima. A ordem dele protege o botão.
7. **Gravação de sessão** também vaza o mundo, não só o pixel.
8. **Especialidade e RQE** (registro de especialista) no rodapé, quando houver.
9. **Trocar Ele e Ela mantém o mundo. Voltar ao neutro limpa o objetivo do funil.**

## 3. Onde eu vi e o Astra não

1. **Peso das imagens.** As 5 `r-*.jpg` somam 2,06 MB para aparecer com 108 px.
2. **Contraste das cinco cores.** Ele mediu só o violeta. Branco reprova em 4 de 5: verde 2,43, coral 3,21, âmbar 1,75, turquesa 2,57.
3. **O par da linha some sobre a cor do mundo.** Lima sobre verde: 1,85. Tangerina sobre coral: 1,37. Tangerina sobre âmbar: 1,34.
4. **Rodapé além do CRM.** O compilado (linha 804) pede também CNPJ e o aviso "não use em emergência: ligue 192". Somo o 188 (CVV) e os links de Termos e Privacidade.
5. **Preço ao lado do botão final.** O plano pede preço visível antes do cadastro (linha 23).
6. **Movimento que insinua resultado.** Capim crescendo ou fita encolhendo é "antes e depois" disfarçado.
7. **Coluna esquerda vazia** ao lado da sanfona, e a ordem dos títulos (`p`, `h4`).
8. **Dúvida própria de Ela:** gravidez e amamentação (o funil já pergunta).

## 4. Onde discordo, e por quê

| Tema | Astra | Fable | Meu motivo |
|---|---|---|---|
| Ele e Ela | D: só a assinatura escrita "RedePill Ele" ou "RedePill Ela" | A ajustada: base tinta ou creme, mais um destaque. Cápsula 3D continua branca | O Helio pediu uma diferença **marcante**. Uma palavra no rodapé não marca: na prática é a candidata C. A minha também não duplica renders e também não depende de matiz (é claro contra escuro) |
| Faixa final | Inteira na cor do mundo, texto tinta. Violeta escurecido para `#5035C6` | Duas metades: linha (texto e botão) e mundo (cápsula) | A dele é mais simples e segue a regra 1 do briefing. A minha resolve o contraste de uma vez. **Reconheço um risco na minha:** cápsula deitada bicolor lembra comprimido. O próprio projeto já anotou isso na seção 3 (`pagina.js`, linha 27) |
| Dúvida que muda | 1 troca: "Como é a consulta?" sai e entra a do mundo | 4 fixas e até 2 a mais | "Como é a consulta?" carrega a trava "consulta online com médico". Não pode sumir. Mas ele tem razão no custo: menos texto para o diretor técnico validar |
| Pergunta do mundo | "O que posso contar sobre meu cabelo?" | "Dá para cuidar de queda de cabelo online?" | A dele é mais segura, mas ninguém pergunta isso. A minha é a dúvida real e a resposta cabe na trava: "O médico avalia e diz se dá para acompanhar a distância." |
| Movimento | Dentro do vidro, com 5 camadas novas | A cápsula inteira em CSS, mais a abertura da seção 2 ao focar o botão | Camada recortada de render fotorrealista costuma parecer colagem. Custa 5 recursos novos. A minha custa zero, mas é menos "mundo" |
| Chegada por anúncio | Sempre no neutro. A pessoa escolhe na página | Pode chegar no mundo, por código de campanha sem nome de pilar | A dele é a mais limpa. Mas anúncio de cabelo que cai em página neutra perde a continuidade. É decisão de negócio e de advogada |

## 5. Questões que pedem decisão na rodada 2

1. **Ele e Ela.** A assinatura escrita (D) atende "uma única diferença marcante"? Se não, o que o Astra aceita: A ajustada (base e destaque), ou D somada a quê?
2. **Formato da faixa.** Cor do mundo inteira ou duas metades? Com cor inteira: de que cor é o botão em cada mundo, e ele passa em contraste? Com duas metades: cantos de 48 px resolvem o risco de parecer comprimido?
3. **Quantas dúvidas mudam.** Proponho o meio-termo: 4 fixas sempre, mais 1 do mundo (5 no total). O Astra aceita manter "Como é a consulta?" fixa?
4. **Chegada por anúncio.** Neutro sempre, ou mundo por código opaco? E: script de anúncio pode rodar numa página com `data-mundo` no HTML, já que qualquer script da página consegue ler esse atributo?
5. **Movimento.** Uma vez e parar (aceito). Dentro do vidro com camadas novas, ou cápsula inteira em CSS? Vale reusar o vídeo de abertura da seção 2 quando o botão final recebe foco?
6. **Rodapé e botão.** O Astra concorda em somar CNPJ, 192 e 188, Termos e Privacidade ao rodapé, e a linha "Avaliação R$ 79" abaixo do botão?
