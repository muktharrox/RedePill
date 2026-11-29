# Seção 2 · Tratamentos: consenso Fable e Astra

Base: `1-fable-revisao.md`, `2-astra-r1.md`, `3-fable-replica.md`, `4-astra-r2.md`.
Nada aqui foi testado em navegador nem em celular real. As contas de peso são dos arquivos em disco.

Dois termos:
- **Espiar:** passar o cursor ou focar. A cápsula abre. Nada mais muda.
- **Escolher:** clicar, tocar ou dar Enter. O site inteiro entra no mundo.

## Quem cedeu o quê

| Tema | Quem cedeu | Ficou |
|---|---|---|
| Ele e Ela | Astra largou B | A corrigida, com prova em Cabelo antes de produzir o resto |
| Celular no neutro | Astra largou "uma cápsula e 5 botões" | 5 faixas com miniatura e nome |
| Foco depois de escolher | Astra largou "sempre no título" | Foco fica no botão. Só vai ao título se o botão sumir |
| Arquivos antes do consentimento | Fable largou "um vídeo sob demanda" e os clipes grandes de 1080 px | Mesmo pacote de arquivos para todos |
| Títulos dos mundos | Fable largou os dele | Perguntas do Astra, com o nome do mundo como rótulo |
| Contas | Fable corrigiu três: "6 MB", "branco não passa em nenhum", "cabem numa tela" | Ver itens a.3, f e d.7 |

## a. Crítica da seção atual

**Fica:** a abertura da cápsula em vídeo, o abrir e fechar de qualquer ponto, a imagem parada para quem pausa o movimento, o rótulo sólido com o nome, a pergunta do funil como título e a frase "O médico avalia o seu caso e decide o tratamento."

| # | Problema | Evidência | Correção |
|---|---|---|---|
| 1 | O clique não escolhe nada. Mostra uma frase e para. O atalho do Topo é outra escolha, desligada desta | `pagina.js` 296 e 317–322 | Uma ação só para Topo e painéis: escolher o mundo na página inteira, sem rolar |
| 2 | "Em breve" tem a mesma seta e o mesmo destaque. Nas capturas, o painel aberto é Energia | `index.html` 170–191, `palco-2-1440-ele.png` e `-ela.png` | Sem seta de avanço. Espiar abre só uma fresta. Tocar abre um aviso. A demonstração no neutro é Sono e mente |
| 3 | A seção pede 3,66 MB de vídeo e 165 kB de quadros abertos já na carga da página | `capsulas-3d.js` 42–48 e 62 | Na carga, só imagens. Vídeo depois (ver d.1) |
| 4 | No celular aparece um nome inteiro e um pedaço do segundo | `pagina.css` 764–766, `palco-2-390-ele.png` | 5 faixas empilhadas, sem arraste lateral |
| 5 | Três valores de cor por mundo. O coral virou salmão. Energia flutua sobre a sombra mesmo fechada | Briefing `#FF4D6D`, `pagina.css` 70, `capsulas-3d.css` 7, `cap-energia-fechado.jpg` | Cor do briefing como alvo da arte e do painel. Corrigir a sombra de Energia na arte |
| 6 | Falta a frase de apoio do quadro. O título é parágrafo, não título | Prompt, linha 3. `index.html` 134 | `h2` com teto de 52 px e "Cada cuidado começa com uma avaliação." ao lado. Nomes dos cuidados em 20 px |
| 7 | Foco: depois de fechar com o mouse, a cápsula pode ficar aberta com o painel abaixado (lido no código) | `capsulas-3d.js` 107–108, 148–156. `pagina.css` 406 | Mesma regra de foco visível nos dois arquivos |
| 8 | Leitor de tela lê a descrição antes do nome. Em Energia, lê "Em breve" antes | `index.html` 143–144 e 171 | Nome, depois situação. Descrição associada à parte |
| 9 | Arrastar inclina 15° um vídeo plano e pode cancelar o clique | `capsulas-3d.js` 176–211 | Tirar o arraste. Manter a inclinação leve do cursor |

Fora da seção, mas pesa: as 5 imagens `r-*.jpg` somam 2,07 MB e são usadas na abertura, no Topo e aqui (invisíveis). Vale reduzir no site final.

**A técnica de vídeo aguenta ir para as outras seções?** Não como está. Cada clipe tem 41 quadros completos (4,3 megabits por segundo) para poder voltar. Vídeo em 8 seções × 5 mundos seriam 40 clipes, perto de 29 MB. Decisão: no lançamento, vídeo só nesta seção. As outras usam imagens paradas dos mesmos mundos.

## b. A seção nos mundos

Depois da escolha, no computador: o painel escolhido ocupa 8 de 12 colunas (cápsula aberta à esquerda; rótulo, pergunta, apoio e "Começar avaliação" à direita). Os outros quatro viram uma fila de troca em 4 colunas, só imagem. "Ver todos os cuidados" volta ao neutro.

| Estado | Cor e fundo | Peça 3D | Movimento (uma vez, por cima da imagem) | Rótulo, título e apoio |
|---|---|---|---|---|
| Neutro | Papel da linha (névoa ou creme). 5 painéis nas cores próprias | 5 cápsulas fechadas | Painéis sobem em sequência. Sono e mente abre 35% e fecha, uma vez | "O que você quer resolver primeiro?" · "Cada cuidado começa com uma avaliação." |
| Cabelo | Painel verde. Fundo com 10% de verde | Aberta: capim, pente, riacho | Vento: 5 folhas cruzam em 6 s | CABELO · "Quer conversar sobre queda de cabelo?" · "Na consulta online com médico, você conta quando percebeu a queda." |
| Vida sexual | Painel coral. Fundo com 10% de coral | Aberta: coração de vidro | Pulso: o brilho bate duas vezes | VIDA SEXUAL · "O que mudou na sua vida sexual?" · "Você conversa com o médico sobre desejo ou desempenho." |
| Sono e mente | Painel violeta. Fundo com 10% de violeta | Aberta: lua, nuvens, estrelas | Deriva: uma nuvem passa devagar e para | SONO E MENTE · "Como têm sido suas noites?" · "Conte ao médico como estão seu sono e seu dia a dia." |
| Energia e hormônios | O site não entra neste mundo. Âmbar só no painel | Fresta de 40% | Subida: o brilho do sol sobe 8 px | "Energia e hormônios · Em breve" · "Este cuidado ainda não está disponível para avaliação." |
| Peso | O site não entra neste mundo. Turquesa só no painel | Fresta de 40% | Percurso: um tracejado avança no pé do painel | "Peso · Em breve" · "O acompanhamento de peso ainda não está disponível." |

Regras: nenhum título promete resultado. Nenhum texto pequeno fica direto sobre a cor do mundo. O aviso de "Em breve" não descreve o serviço futuro.

## c. Ele e Ela

**Candidata A, corrigida.** Regra: o mundo pinta o vidro e o fundo. A linha pinta o que é sólido.

| Peça nesta seção | Ele | Ela | Custo |
|---|---|---|---|
| Rótulo em pílula (5 vezes) | Fundo tinta, nome branco | Fundo creme, nome ameixa | CSS |
| Bolinha da seta e botão "Começar avaliação" | Lima com seta tinta (14,3:1) | Tangerina com seta ameixa (5,3:1) | CSS |
| Fundo da seção e título | Névoa, título tinta | Creme, título ameixa-escuro | Já existe |
| Metade opaca da cápsula | Cerâmica tinta | Cerâmica creme (perto da atual) | Vídeos e imagens novos para Ele |

Correções à candidata A do briefing:
1. Lima e tangerina nunca encostam na cor do mundo (lima: 1,3 a 3,5:1; tangerina: 1,0 a 2,0:1).
2. Tangerina não é cor de texto sobre creme (2,2:1). O texto de Ela é ameixa.
3. **Prova antes de produzir:** fazer só Cabelo com a cerâmica tinta. Se ficar bom, fazer os outros quatro. Se não, A fica só na interface.

B não foi escolhida porque só muda o título: os 5 painéis ficariam iguais nas duas linhas. B respeita as travas e custa menos (um conjunto de vídeos serve às duas linhas). C não muda nada aqui, porque a seção não tem foto.

## d. Interação

**Carga e arquivos**
1. Todo mundo recebe o mesmo pacote: 15 imagens (fechada, fresta e aberta dos 5 mundos). Os 5 vídeos vêm juntos ou não vêm: só com a seção perto da tela, a primeira tela pronta, conexão boa e movimento ligado. Nunca um vídeo escolhido a dedo. Meta: até 300 kB por clipe depois de recodificar (a testar).

**Computador**
2. Espiar: o painel sobe 14 px, a cápsula abre em 1,1 s e inclina até 7,5°. Ao sair, fecha em 0,8 s.
3. Escolher (clique, Enter ou Espaço): a cápsula termina de abrir. A cor se espalha em círculo a partir do painel (600 ms). O painel cresce e os outros deslizam para a fila (450 ms). A página não rola.
4. O cabeçalho ganha a etiqueta do mundo: símbolo, nome e "Trocar".
5. Trocar: clique num mundo da fila. "Ver todos os cuidados" volta ao neutro.
6. Em breve: espiar abre a fresta. Tocar abre o aviso com "Ver cuidados disponíveis". Fechar ou Esc devolve o foco ao painel. O mundo anterior continua.

**Celular**
7. Neutro: 5 faixas empilhadas a partir de 96 px, com miniatura, nome inteiro e seta. A altura cresce se o texto crescer. Disponíveis primeiro. Rolagem só vertical.
8. Toque: a faixa cresce para cerca de 400 px e a cápsula abre. Sem vídeo carregado, troca suave entre as imagens fechada e aberta. Sem inclinação.

**Teclado e leitor de tela**
9. Cada painel é um botão com `aria-pressed`. O aviso de "Em breve" usa `aria-expanded`.
10. Ao escolher, um anúncio único: "Cabelo escolhido. A página agora fala de cabelo." O foco fica no botão. Se o botão sumir no novo desenho, vai para o título da seção.

**Movimento reduzido ou pausado**
11. Nenhum vídeo é baixado. Troca direta de imagem. Cor muda de uma vez. Sem respiro, folhas ou estrelas.

**Depois**
12. "Começar avaliação" leva ao cadastro com o cuidado visível e editável (passo 2 do funil já respondido).

## e. Recursos novos a produzir

| Recurso | Descrição | Formato |
|---|---|---|
| 5 clipes recodificados | "Abre e fecha" para tocar sem voltar quadro a quadro. Meta de 300 kB | MP4, 540 × 960 |
| Prova de Ele em Cabelo | 1 clipe e 3 imagens com cerâmica tinta | MP4 e AVIF |
| 15 imagens paradas | Fechada, fresta e aberta por mundo, em dois tamanhos | AVIF com JPG de reserva |
| 5 símbolos de mundo | Pente, coração, lua, sol, estrada. Legíveis a 24 px | SVG |
| Correção de arte | Cor de fundo dos clipes igual à do briefing. Sombra de Energia | Nos 5 clipes |

## f. Riscos

| Tipo | Risco | Cuidado |
|---|---|---|
| Regulação | Título virar promessa. "Peso · Em breve" sugerir caneta | Perguntas, não resultados. Aviso sem descrever o serviço |
| Privacidade | A escolha do mundo é interesse em saúde. O plano diz: só no navegador até o consentimento | Fora do endereço, dos pedidos de mídia e da medição. Sem script de terceiro nas páginas com mundo. O evento `redepill:capsula-toggle` não pode ir para ferramenta de medição |
| Desempenho | Recodificação não chegar a 300 kB. Engasgo em iPhone e Android simples | Testar um clipe antes. Plano B: só imagens no celular |
| Acessibilidade | Branco e tinta reprovam no violeta do briefing (4,37 e 4,32:1). Branco reprova nos outros quatro (1,8 a 3,2:1) | Texto sempre sobre rótulo sólido |
| Produção | Cerâmica tinta ficar com cara de luxo sobre âmbar | Decidir pela prova em Cabelo e por um teste em Energia |

## g. Sugestões para o sistema de temas

1. **Uma ação de escolha** para Topo, painéis e funil, com `data-mundo` e `data-linha` na raiz.
2. **Uma ficha por mundo:** nome, nome curto, símbolo, cor, textos e situação. Hoje há "Sono", "Sono e mente" e "Sono e cabeça".
3. **Só mundo disponível tematiza o site.** "Em breve" tem prévia local.
4. **Papéis de cor fixos:** mundo = fundo e vidro; linha = sólido e detalhe. Cada mundo ganha cor cheia, versão escura para texto e névoa de 10%.
5. **Orçamento de 3D:** vídeo só na porta de escolha. Assinatura de movimento em CSS, por cima de imagem, uma vez, desligável.

Também: trocar de linha preserva o mundo. Voltar ao neutro limpa a escolha. Página própria por segmento (para o Google) fica fora desta proposta.

## h. Perguntas para o Helio

1. **Quem clica num anúncio de cabelo chega já no mundo Cabelo ou no neutro?** (ver divergência 1; pede opinião da advogada)
2. **A cápsula de Ele pode ter a metade escura?** Aprova fazer a prova só em Cabelo?
3. **"Em breve" pode pedir contato ("Avise-me")?** Ou fica só o aviso?

## Divergências que sobraram

| # | Tema | Fable | Astra | Situação |
|---|---|---|---|---|
| 1 | Chegada por anúncio | Já no mundo do anúncio, por código que não diz o nome, apagado do endereço. O plano já prevê anúncio "por dor" com UTM (plano, linha 33) | Sempre em neutro, na linha certa, a um toque da escolha. O código chega ao servidor antes do consentimento | **Aberta.** Vai para o Helio e a advogada |
| 2 | Guardar a escolha | `sessionStorage`: vale só naquela aba e não vai ao servidor. Recarregar mantém o mundo | Só na memória. Recarregar volta ao neutro | **Aberta**, impacto pequeno |
| 3 | "Avise-me" em "Em breve" | Perguntar ao Helio já. Mede a procura por Peso e Energia | Só aviso no lançamento. Contato fica para depois, com consentimento próprio | **Quase fechada:** os dois exigem a advogada. Difere o momento |
| 4 | Vídeo fora da seção 2 | Depois do lançamento, reusar o mesmo arquivo no Fechamento e no Topo (com a imagem parada como primeira pintura) | Só reavaliar o Fechamento depois de medir o 4G. Topo fica em imagem | **Fechada para o lançamento**, aberta para depois |
