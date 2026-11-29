# Seção 3 · Como funciona: réplica do Fable à revisão do Astra

Li `2-astra-r1.md` depois de gravar a minha revisão (`1-fable-revisao.md`). As duas foram feitas sem contato.

## 1. Onde concordamos (chegamos ao mesmo ponto, cada um por si)

| Tema | Posição comum |
|---|---|
| Cápsula | Em pé, sobre trilho aberto. Sai o tubo fechado. Faixa própria para a viagem, sem cobrir os objetos |
| Controle deslizante | Sai. Ele briga com a rolagem (`pagina.js` 351 e 626) |
| Movimento reduzido | Hoje não para o viajante (`pagina.js` 338 a 361 não consulta `semMov()`) |
| Contraste | Legenda apagada: 4,81:1 em Ele, 3,79:1 em Ela. Os dois calcularam o mesmo número |
| Botão | Falta "Começar avaliação" no palco |
| Texto | "3 minutos" e "Retorno todo mês" saem até alguém confirmar |
| Mundos | Título fixo "Como funciona". Nome do segmento ao lado. Exemplo muda no passo 1. Peso sem números |
| Produção | Imagem com transparência, peça móvel separada do cenário, sem vídeo |
| Privacidade | Escolha guardada na aba, fora da URL e fora do pixel |

## 2. O que o Astra viu e eu não

1. **QR da receita não pode funcionar.** O documento da estação final precisa da marca "Exemplo". Aceito.
2. **Sem comemoração na chegada da receita.** Nada de brilho extra ou selo de "aprovado". Aceito: o efeito de chegada é igual nas quatro estações.
3. **`white-space: nowrap` no celular** (`pagina.css` 772) impede a quebra do título com texto ampliado a 200%. Aceito.
4. **Nomes repetidos** no HTML (208 a 211) e no JavaScript (`NOMES_EST`, linha 331). Uma fonte só de texto. Aceito.
5. **Explorar não é escolher.** Passar o mouse ou rolar não pode preencher o funil. Trocar Ele e Ela preserva mundo, estação e posição. Aceito, vai para a regra geral.

Mais dois que aceito: "Um médico com CRM analisa" pode ser lido como "alguém lê o formulário" (o certo é "consulta online com médico"); e gravação de sessão também vaza o segmento.

## 3. O que eu vi e o Astra não

1. O viajante de hoje mostra um nascer do sol, que é o mundo de Energia, "Em breve" (`pagina.css` 141 a 143 e o prompt).
2. Sem JavaScript, os quatro passos ficam apagados (`pagina.css` 465).
3. Branco falha como cor de texto nas cinco cores de mundo (de 1,75:1 a 4,37:1).
4. Em Sono e mente, "a receita chega no celular" pode não valer para controlados (compilado 7.6).
5. O trecho tracejado antes da receita, para desenhar o "se houver indicação".

## 4. Onde discordo, e por quê

| # | Tema | Astra | Fable | Meu motivo | O que cedo |
|---|---|---|---|---|---|
| 1 | Sequência | A do plano: responde, IA organiza, consulta, receita. Acompanhamento vai para "O que o plano inclui" | 4 estações com acompanhamento. IA como marco pequeno | IA como 1 de 4 estações dá à IA o mesmo peso do médico. E um caminho que termina na receita parece "pague e receba receita" | Cedo: o plano já foi decidido, vale a sequência dele. Proponho dois ajustes: a redoma da IA é menor que a do médico (120 contra 156 px); e depois da estação 4 o trilho continua com a frase "Depois, o médico acompanha o seu caso", sem ser estação |
| 2 | Ele e Ela | D: selo com "Ele" ou "Ela" por extenso (lima sobre tinta, tinta sobre tangerina), no seletor e junto do título | B: tipografia dos títulos | Um selo de 80 px identifica, mas não é "marcante". O seletor do cabeçalho já mostra a linha. Repetir o selo em 8 títulos vira ruído | Aceito que a linha precisa aparecer por nome, não só por estilo. O selo fica no seletor do cabeçalho |
| 3 | Fundo da seção | Seção de confiança: branco ou névoa. O mundo só no trilho e na arte | Seção de explicação: cor clara do mundo, texto em tinta | Vidro sobre branco some. Os reflexos coloridos são metade da graça do quadro. E "visual colorido" é trava do briefing | A solução dele é mais simples e resolve o contraste de uma vez. Se o Helio preferir menos cor, ela serve |
| 4 | Gatilho do movimento | Só clique, toque ou teclado nas estações. A rolagem não move nada | A rolagem move. Um botão "Rever o caminho" | O roteiro aprovado diz "a cápsula anda conforme a página rola" (`pagina.js` 26). E quatro botões que só movem um enfeite são quatro paradas de teclado sem função | Aceito o toque na estação como segundo caminho, se ele também mostrar algo útil (o exemplo do mundo naquele passo) |
| 5 | Trilho por mundo | Seis trilhos desenhados: ponte de pente, arcos, luas, morros, fita em curva | Uma geometria só, com pele em código | Seis trilhos renderizados custam produção e peso. A geometria que muda quebra o layout em dois tamanhos de tela | Aceito um enfeite 3D por mundo num ponto fixo do trilho (o pente como ponte, a lua, o arco), de até 25 KB. O trilho base é um só |
| 6 | Mundo "Em breve" | Deixa explorar a arte e oferece "Ver segmentos disponíveis" | Não tematiza o site. Abre "Quero ser avisado" | Tematizar um mundo sem atendimento cria texto de exemplo para um serviço que não existe ("Em breve. Um exemplo de assunto..." é texto de saúde a aprovar) | Aceito mostrar a arte do mundo como prévia. Não aceito legenda de passo para mundo fechado |

Detalhes menores:
- **Duração:** ele propõe 320 ms por viagem, eu 600 ms. Com a rolagem mandando, não há duração. No toque, 320 ms é curto para 300 px. Fico com 480 ms.
- **Botão:** ele propõe 48 px, eu 56 px. Tanto faz acima de 44 px. Fico com 52 px, a altura do `.btn` atual (`pagina.css` 114).
- **Legenda apagada:** ele quer tudo a 100% e marcar a estação com contorno e "Etapa 2 de 4". Aceito. É mais seguro que 75%.

## 5. Questões que ainda pedem decisão

1. **Sequência.** Fecha no plano (com a IA como estação menor e a frase de acompanhamento depois da estação 4)? Ou a IA fica fora das estações?
2. **Ele e Ela.** B (tipografia) ou D (selo)? As duas podem conviver: selo só no seletor do cabeçalho e tipografia nos títulos. Isso ainda é "uma diferença única"?
3. **Fundo.** Branco ou névoa (confiança) ou cor clara do mundo (explicação)?
4. **Gatilho.** Rolagem, toque nas estações, ou os dois com regra de prioridade?
5. **Trilho.** Um trilho com um enfeite por mundo, ou seis trilhos desenhados?
6. **"Em breve".** A seção 3 mostra alguma coisa de Energia e de Peso antes de eles abrirem?
