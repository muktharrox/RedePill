# Seção 5 · Réplica do Fable à revisão do Astra

Li `2-astra-r1.md` depois de gravar a minha revisão. Conferi no código as evidências novas que ele trouxe: `pagina.js` 59 (Ele como padrão), 296 (o mundo só mexe no disco do Topo) e 531 (o botão "Ver linha" só mostra um aviso). As três estão corretas.

## 1. Onde concordamos (sem ter combinado)

| Ponto | Fable | Astra |
|---|---|---|
| Papel da seção | Vira a porta `/`, com as duas metades visíveis | Igual: "moveria a seção 5 para a porta `/`" |
| Dentro de `/ele` e `/ela` | Só um link "Trocar para Ela" | Igual: nome da linha no cabeçalho e acesso à outra |
| Cortina de tela inteira | Tirar | Tirar |
| Candidata A | Recusada | Recusada |
| Retratos | Refazer com fundo transparente | Igual, em 320 e 640 px |
| Contraste no Sono | Tinta 4,32 e branco 4,37: os dois reprovam | Mesmos números |
| Mundo no endereço | Não. Guardar só durante a visita | Igual |
| Mundo trocado preserva a linha, linha trocada preserva o mundo | Sim | Sim |
| Peça 3D | Reaproveitar a seção 2, sem vídeo novo | Igual |

## 2. O que o Astra viu e eu não

1. **A pessoa escolhe a linha duas vezes.** Alternador em cima e botão "Ver linha" embaixo, e o aviso do botão fala em "avaliação" (`pagina.js` 531). Aceito: na porta, cada metade é um link só.
2. **Na raiz ninguém deveria vir pré-selecionado.** Hoje o código assume Ele (`pagina.js` 59 e 61). Aceito.
3. **A porta repete os títulos de abertura de `/ele` e `/ela`** (`plano-final.md` 65 e 68). Aceito em parte: ver questão 4.
4. **Curiosidade não é intenção.** Abrir uma cápsula ou chegar por anúncio mostra o tema. Só a escolha explícita preenche "O que você quer resolver primeiro?". Aceito inteiro. É a melhor ideia da revisão dele para o sistema de temas.
5. **O nome do arquivo de mídia também vaza** (`cap-vida` em registros). E ferramentas que gravam a tela. Aceito.
6. **Movimento uma vez só**, ao explorar o mundo, em vez de laço. Aceito: retiro os laços que propus (pulso a cada 1,4 s, nuvens em 8 s).
7. **Três cores por mundo**: cor, superfície clara e texto. Aceito. Resolve o Sono sem inventar violeta novo.
8. **No celular a cápsula encosta na cabeça.** Conferi em `palco-5-390-ela.png`: a cápsula cobre o alto do cabelo. Aceito.
9. **Teste do nome com mulheres de 40 a 55 anos**, perguntando "O que você acha que este serviço oferece?". Aceito como pergunta ao Helio.

## 3. O que eu vi e o Astra não

1. **Foco do teclado invisível em Ele:** contorno azul sobre azul (`pagina.css` 45, 102 e 520).
2. **A conta que derruba a candidata A:** tangerina reprova sobre os cinco mundos (1,04 a 1,86). Lima reprova em quatro (só passa no Sono, 3,32).
3. **A candidata A dobra a produção 3D** e faz Ele com Energia virar "preto com dourado".
4. **Blusa mostarda some sobre o âmbar** de Energia (contraste perto de 1,3).
5. **Decisões do plano que não estão no palco:** 18 px em Ela, letra estreita em Ele, palavra em itálico (`plano-final.md` 53 e 54; `pagina.css` 81 e 535).
6. **Título digitado em maiúsculas no HTML** (`index.html` 270).
7. **Retrato feito por IA em divulgação médica** (Res. CFM 2.454/2026) e o mundo gravado em computador da casa.

## 4. Onde discordo

| Tema | Astra | Fable | Por que discordo |
|---|---|---|---|
| Candidata | **C**: só foto e texto | **B**: a letra do título ("a voz") | C responde "única", mas não "marcante". Em Preços, Como funciona e Dúvidas não há foto. Sobraria só o nome no cabeçalho. Além disso, o plano já decidiu a letra diferente (linha 53). C pura desfaz essa decisão sem dizer |
| Fundo dentro do mundo | Superfície clara (`#EDF9F0`) com a cor só em detalhe | Cor cheia nas seções de desejo, texto tinta | O clima pedido é "bold, colourful" (`estilo.txt` 5). Cinco tons pastel deixam o site com cara de plano de saúde genérico. O Topo de hoje é cor cheia |
| Título na porta | Uma pergunta só: "Qual linha você quer conhecer?" | Cada metade com a sua frase | Uma pergunta de navegação não ajuda quem está em dúvida. Cada metade precisa de uma pista do que tem lá dentro |
| Segmento em breve | "Ver cuidados disponíveis", sem lista de espera | "Avise-me" | Ele tem um ponto: lista de espera por segmento é dado de saúde. Recuo em parte (ver questão 5) |

## 5. Onde mudei de ideia

1. **Paleta do neutro.** Eu recomendava manter azul com lima e ameixa com tangerina enquanto ninguém escolhe um mundo. O Astra usa uma base só (névoa `#F2F4F7`, azul nos links). O argumento dele é melhor: com duas paletas, a pessoa veria duas trocas de cor em dois toques (porta, linha, mundo). Passo a recomendar **uma base neutra para as duas linhas**. Continua sendo decisão do Helio, porque descarta ameixa, tangerina e creme, que ele aprovou.
2. **B não vale para botões.** O Astra diz que B "perde força em botões pequenos". Certo. Restrinjo B a títulos e rótulos. Botões ficam iguais nas duas linhas.
3. **Laços de movimento.** Saem. Movimento uma vez.

## 6. Questões que ainda pedem decisão

1. **C ou B?** A pergunta exata: a letra do título muda entre Ele e Ela (estreita em caixa alta contra normal com uma palavra em itálico), como o plano decidiu? Se sim, é B. Se não, o que identifica a linha numa seção sem foto?
2. **Paleta do neutro:** uma base só (névoa, tinta, azul nos botões, as cinco cores de mundo juntas) ou as duas paletas de linha de hoje?
3. **Dentro do mundo, nas seções de desejo:** cor cheia com texto tinta, ou superfície clara com a cor em detalhe? E no Sono: violeta mais escuro `#7052F5` com texto branco (4,98) ou tinta sobre `#F3F0FF`?
4. **Texto da porta:** só a pergunta de navegação, ou pergunta em cima e uma frase própria em cada metade? Se for frase própria, ela pode repetir o título de abertura da linha?
5. **Segmento em breve:** o mundo pinta o site todo ou só o Topo e o cartão? O botão é "Ver cuidados disponíveis" ou "Avise-me" com consentimento?
6. **Movimento na porta:** a metade com cursor ou foco cresce de 50% para 60%, ou as duas ficam paradas com o mesmo peso?
