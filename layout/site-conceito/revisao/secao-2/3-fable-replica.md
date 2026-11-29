# Seção 2 · Tratamentos: réplica do Fable à revisão do Astra

Base: `1-fable-revisao.md` (minha) e `2-astra-r1.md` (do Astra). As duas foram escritas sem uma ver a outra.

## 1. Onde concordamos

| # | Ponto | Observação |
|---|---|---|
| C1 | O clique hoje não escolhe nada. Um toque deve aplicar o mundo na página inteira, sem sair do lugar | Mesmo diagnóstico, mesma evidência (`pagina.js` 317) |
| C2 | Depois da escolha: uma cápsula grande, quatro alternativas pequenas e um botão que volta aos cinco | Só o nome do botão muda. Fico com o dele: "Ver todos os cuidados" |
| C3 | "Em breve" não pode ter a seta dos disponíveis nem ser o painel em destaque. Tocar nele não muda o site | Mesma evidência (Energia aberta nas duas capturas de 1440 px) |
| C4 | Na carga, só os quadros fechados. Um vídeo por vez | Mesma conta: 3,66 MB de vídeo contra 116 kB de imagem |
| C5 | O carrossel do celular esconde 4 de 5 opções. Os cinco nomes precisam aparecer sem arraste lateral | Discordamos do desenho (ver D2) |
| C6 | `aria-pressed` para mundo escolhido, `aria-expanded` só para detalhe que abre. Uma ficha única por mundo (nome, símbolo, cor, texto, situação) | Igual nas duas revisões |
| C7 | Texto pequeno nunca direto sobre a cor do mundo. Violeta reprova branco e tinta | Ele mediu 4,37 e 4,32. Eu medi o mesmo, e 4,06 com a cor real do vídeo |

## 2. O que o Astra viu e eu não

| # | Achado dele | O que faço com isso |
|---|---|---|
| V1 | O atalho do Topo e os painéis desta seção são duas escolhas desligadas (`pagina.js` 296 e 317) | Aceito. Uma ação só, usada pelos dois lugares |
| V2 | Baixar só `cap-vida.mp4` depois do toque revela a escolha. O evento `redepill:capsula-toggle` também carrega o segmento | Aceito o alerta, não o remédio dele (ver D4). Qualquer script na página lê a lista de arquivos baixados e o `data-mundo` |
| V3 | Títulos em forma de pergunta: "Como têm sido suas noites?" | Aceito. São melhores que os meus: não prometem nada e não presumem tratamento. Acrescento o nome do mundo como rótulo acima, porque dois deles não dizem o nome |
| V4 | "Avaliação hormonal, com exame" descreve um serviço que não existe ainda | Aceito tirar a descrição do serviço futuro. Discordo de ficar só no aviso (ver D5) |
| V5 | A demonstração no neutro deve ser Sono e mente, como no quadro, nunca um "Em breve" | Aceito. Troco "a 1ª cápsula respira" por "a de Sono e mente respira" |
| V6 | Nome dos cuidados em 20 px e título com teto de 52 px | Aceito os 20 px. O título hoje vai até 64 px (`pagina.css` 334) e cabe numa linha na captura. Aceito 52 px se a frase de apoio voltar ao lado |

## 3. O que eu vi e ele não

1. **Imagens antigas ainda carregam.** As 5 `r-*.jpg` (2,07 MB) seguem no HTML, só com `opacity: 0` (`capsulas-3d.css` 19–22).
2. **Por que o vídeo pesa.** Os 41 quadros são todos completos (`-g 1`, 4,3 Mbps). Um arquivo "abre e fecha" tocado com `play()` deve pesar perto de um terço. Não codifiquei.
3. **Defeito de foco.** Clique com mouse deixa a cápsula aberta e o painel abaixado (`capsulas-3d.js` 107–108 e 148–156 contra `pagina.css` 406).
4. **Cápsulas desiguais e três valores de cor por mundo.** Energia flutua fechada. O coral virou salmão (`#f86a62`).
5. **Arraste.** Inclina 15° um vídeo plano e cancela cliques com 8 px de tremor (`capsulas-3d.js` 176–211).

## 4. Onde discordo

| # | Tema | Astra | Fable | Meu motivo |
|---|---|---|---|---|
| D1 | Ele e Ela | **B**, tipografia dos títulos | **A corrigida**: a linha pinta o que é sólido (rótulo, botão, metade opaca) | Esta seção tem um título só. Com B, os 5 painéis, os rótulos e os botões ficam idênticos nas duas linhas. A palavra em serifa itálica pede uma segunda fonte e encosta na trava de serifa. A parte de A que é só CSS custa o mesmo que B |
| D2 | Celular no neutro | Uma cápsula grande (240 px) e 5 botões de nome em linhas | 5 faixas de 96 px, cada uma com miniatura, cor e nome | No desenho dele só se vê um mundo por vez. A cor e a miniatura são o que diferencia os mundos antes de ler. O dele é mais baixo (cerca de 400 px contra 512) |
| D3 | Chegada por anúncio | Sempre em neutro | Já no mundo do anúncio, por código que não diz o nome (ex.: `?c=a3`), apagado do endereço antes de qualquer etiqueta rodar | Quem serviu o anúncio de cabelo já sabe que a pessoa clicou em cabelo. Chegar no neutro quebra a promessa do anúncio e não esconde nada de quem já sabe |
| D4 | Guardar a escolha e baixar o vídeo | Só na memória. Recarregar volta ao neutro. Antes do consentimento, mesmos quadros para todos | `sessionStorage` (vale só naquela aba, não vai ao servidor). Vídeo do mundo escolhido sob demanda | O limite real não é o endereço nem o armazenamento. É **ter ou não script de terceiro rodando na página**. Se tiver, ele lê `data-mundo`, o texto e a lista de arquivos. Se não tiver, nada vaza. Servir Sono para quem escolheu Cabelo mata a ideia do Helio |
| D5 | "Em breve" | Só aviso de indisponível | Aviso mais "Avise-me", se a advogada aprovar | Lista de espera mede a procura por Peso e Energia antes de investir. Sem ela, o toque termina num beco |
| D6 | Foco depois de escolher | Leva o foco ao novo título | Foco fica onde estava. Uma região viva anuncia a mudança | Se a escolha vier do atalho do Topo, mover o foco joga a pessoa para a seção 2 sem pedir |
| D7 | Vídeo 3D fora da seção 2 | Só nesta seção. No resto, recortes parados | Um clipe por mundo, reusado no Topo e no Fechamento | No Topo a imagem parada é o que conta para o LCP. O vídeo entra depois, com a rede ociosa. O arquivo já está no navegador quando a pessoa chega aqui |

## 5. Questões que ainda pedem decisão

1. **Ele e Ela: A corrigida ou B?** Qual das duas aparece em todos os componentes desta seção, e qual é mais barata de manter em 5 mundos?
2. **Celular no neutro:** 5 faixas com miniatura ou uma cápsula com 5 botões de nome?
3. **Anúncio:** chega em neutro ou já no mundo, por código que não diz o nome?
4. **Privacidade antes do consentimento:** basta proibir script de terceiro nas páginas com mundo, ou é preciso também servir os mesmos arquivos para todos e não guardar a escolha?
5. **"Em breve":** só aviso, ou aviso com "Avise-me"?
6. **Vídeo 3D:** só na seção 2, ou um clipe por mundo reusado em Topo e Fechamento?
