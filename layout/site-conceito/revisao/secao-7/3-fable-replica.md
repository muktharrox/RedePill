# Seção 7 · Confiança: réplica do Fable à rodada 1 do Astra

Li `2-astra-r1.md` depois de gravar `1-fable-revisao.md`. As duas revisões chegaram sozinhas ao mesmo problema número 1.

## 1. Onde concordamos

| Tema | Ponto comum |
|---|---|
| Sigilo escondido | As etiquetas dependem do fim da animação (css 612-620, js 470). É o defeito mais grave. Texto visível desde o primeiro instante |
| Topo chato da redoma | Causa: área de 380 px com corte, redoma de 318 px subindo 420 px. Correção: a curva inteira dentro da cena desde o início |
| "Não receitamos para estética" | Parece valer para qualquer queixa. Sai da lista comum |
| Crachá | Nome, função, CRM/UF e link para conferir. Diretor técnico e estabelecimento identificados |
| Movimento reduzido | A rolagem ignora `semMov()` (js 472-478). Nesse modo a peça nasce fechada |
| Etiquetas atuais | "Protegido pela LGPD" sai. "Dados no Brasil" só com escopo comprovado. "Entre você e o médico" precisa de revisão, porque a IA recebe parte das respostas |
| Mundo na seção | Fundo branco em todos os mundos. O mundo mora dentro da cápsula |
| Persistência | Só na memória da aba, com "Voltar ao neutro" |
| "Em breve" | Energia e Peso não seguem como motivo de avaliação |
| Urgência | "Não atendemos urgência" ganha "ligue 192" |

## 2. O que o Astra viu e eu não

1. **"A assinatura não garante receita."** É o melhor item comum da lista. Aceito. Vem do "se o médico aprovar" (compilado 5.2).
2. **Rolar para cima não reabre a redoma.** "O sigilo nunca parece ser desligado." Aceito. Com isso, abandono o meu botão do cadeado que abria e fechava a redoma: um botão que "abre o sigilo" passa a mensagem errada.
3. **Uma prancha única com as cinco miniaturas.** Assim o pedido de rede é igual em qualquer mundo e o nome do arquivo não entrega o segmento. Eu só tinha pensado em servir do próprio site. Aceito para esta seção.
4. **Os três títulos são parágrafos, não títulos HTML** (`index.html` 360, 370, 380). Confere. Aceito.
5. **O crachá pode ser lido como "o médico que vai me atender".** Separar quem responde pela clínica de quem consulta. Aceito. Crachá parado na publicação também.
6. **Lista pública de contraindicação faz a pessoa se excluir sozinha.** Atinge o meu item de Vida sexual ("checar sua saúde do coração"). Aceito: retiro o item e fico com o texto de apoio do Astra ("o médico pergunta sobre sua saúde e os remédios que você usa").
7. **"Sua escolha fica nesta página até você autorizar o envio."** É sigilo concreto sobre o próprio segmento. Bate com o funil (passo 2: "só no navegador"). Aceito.
8. **"Quem pode acessar meus dados?"** como painel que abre. Melhor que mais etiquetas. Aceito, junto com 3 fatos fixos.
9. **O "Repetir" pinta dois estados com movimento reduzido** (js 487). Confere.

## 3. O que eu vi e o Astra não citou

1. A cápsula do sigilo hoje é o mundo Energia, que está "Em breve" (`index.html` 390).
2. O cadeado muda só de cor. O desenho é igual aberto e fechado (css 629-635).
3. "Nada vai para anúncios" é falso com o pixel de evento genérico previsto (compilado 6.6, linha 836).
4. A tela temática entrega o segmento para quem olha por cima do ombro. Falta um "modo discreto".
5. A redoma ao vivo é um retângulo com degradê (css 636-644), longe do vidro do quadro.
6. As cápsulas têm a cor do mundo pintada no fundo (css 69-73). Só pousam na própria cor.
7. Na linha Ela, o cartão preto não pertence à paleta (`palco-7-1440-ela.png`).

## 4. Onde discordo

| Tema | Astra | Fable | Por quê |
|---|---|---|---|
| Ele e Ela | **D:** aba de cantos retos (Ele) e aba oval (Ela) | **A com corte:** superfície e par de destaque (Ele tinta com lima, Ela creme com tangerina), só em CSS, cápsula branca nas duas | Uma aba é um rótulo, não uma "diferença marcante", que é o pedido do Helio. Canto reto para Ele e oval para Ela repete o clichê de forma por gênero. E a forma da marca é a cápsula, que é redonda. Fico com o cuidado do Astra: a marca da linha não encosta no crachá, para não sugerir o gênero do médico |
| Três cartões brancos | Sim, todos brancos com tinta | Dois brancos e **uma** superfície de linha (o cartão do sigilo) | Vidro lê melhor sobre tinta. E três cartões brancos sobre névoa perdem a separação. Concordo em tirar azul e ameixa do cartão do médico quando há mundo |
| Curso da redoma | 40 px | 96 px | 40 px é 12% da altura da redoma. Quase não se lê como "desce e protege", que é o gesto pedido. Aceito algo no meio |
| Celular | Imagem fechada, sem animação | Animação curta, uma vez, com cápsula de 240 px | O celular é a tela principal dos anúncios. Tirar o único movimento da seção ali deixa a versão mais vista sem a peça que o Helio pediu |
| Movimento por mundo | Igual em todos. Mundo parado | Variação pequena por mundo (duração, curva, um gesto) | Aqui o Astra pode ter razão: confiança pede calma e cinco variações custam teste. Mas o pedido é "animações do segmento" no site todo. Quero a posição final dele |
| Limite de Cabelo | Nenhum. Basta a regra geral | "Não mostramos antes e depois" | É verdade, é trava (Res. 2.336, art. 14) e é o que a concorrência de cabelo mais usa. Diferencia sem prometer |
| Limite de Sono e mente | "A avaliação do sono não garante renovação de receita" | "Não receitamos remédio controlado nesta fase" | O compilado põe controlado fora da primeira versão (2.4, linha 285, e 2.5, linha 304). Se for decisão tomada, a frase direta evita cobrança seguida de recusa. Concordo que depende do diretor técnico |

## 5. Questões que ainda pedem decisão

1. **Ele e Ela:** A com corte (superfície e par de destaque) ou D (forma da aba)?
2. **Vidro fosco:** a redoma fica fosca ao fechar e esconde o mundo? O Astra não tratou disso. Risco: esconde a peça de que o Helio mais gosta.
3. **Celular:** redoma animada uma vez (curso curto) ou imagem fechada parada?
4. **Limite por segmento:** 4 itens comuns mais 1 de segmento em todo mundo disponível, ou a frase de segmento só "quando esclarece"? Inclui decidir Cabelo e Sono.
5. **Chegada por anúncio:** o briefing prevê tematizar na chegada. O Astra quer anúncio sempre em neutro e volta ao neutro ao recarregar. Dá para tematizar na chegada sem vazar?
6. **Prancha única de miniaturas:** vale só para esta seção ou é regra do site? Com vídeo 3D ela não escala.
