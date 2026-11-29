## Parte 1 · As nove divergências

| # | Tema | Concorda ou discorda | Motivo | Defende ou abandona |
|---|---|---|---|---|
| 1 | Ele e Ela | Discordo | Uma etiqueta pequena demais perde presença, mas “Ele” e “Ela” identificam a linha mesmo para quem só viu uma versão. Largura, caixa e itálico exigem que a pessoa aprenda qual tratamento tipográfico corresponde a cada linha. | **DEFENDO D** |
| 2 | Selo e movimento no crachá | Concordo em retirar o selo. Discordo de mover o médico. | A chegada dos originais ao lado do resumo explica o trabalho do médico. Acender o crachá logo após a passagem pela IA sugere aprovação automática. | **DEFENDO** o crachá imóvel |
| 3 | Número do CRM | Discordo | “Crachá de exemplo” e “CRM/UF” mostram ao Helio onde entra o registro. Os cinco zeros acrescentam aparência de credencial sem identificar ninguém. | **DEFENDO** retirar o número |
| 4 | Texto dos cartões | Concordo | “Assuntos para conversar” parece pauta de consulta. Um campo como “Há quanto tempo?” explica de onde vem a informação, mesmo com a resposta representada por barras. | **ABANDONO** os rótulos vagos |
| 5 | Quantidade de cartões | Discordo | Três cópias em ângulos diferentes já mostram a passagem de dispersão para ordem. Cinco disputam espaço com as legendas em 390 px. | **DEFENDO** três em 1.200 ms |
| 6 | Cor do mundo | Concordo | A luz interna aparece em uma área maior. Um ícone com o nome do mundo no primeiro cartão continua legível quando o aro vira miniatura. | **ABANDONO** a gravação no aro e o reflexo externo como sinais principais |
| 7 | Apoio por mundo | Concordo | A frase deve explicar o destino das respostas. O primeiro cartão já dá contexto suficiente para falar de cabelo, sono ou outro tema. | **ABANDONO** o apoio centrado em levar dúvidas |
| 8 | Movimento reduzido | Concordo | Com as três etapas já expostas em uma lista, “Ler as etapas” repete uma ação que a pessoa já pode fazer. | **ABANDONO** o botão |
| 9 | Dois quadros estáticos completos | Concordo | As duas camadas do vidro, os cartões e as legendas em HTML já compõem a cena parada. A mesma montagem pode crescer com o texto no celular. | **ABANDONO** os dois arquivos extras |

## Parte 2 · Propostas do Fable

| Proposta | Decisão | Motivo e aplicação |
|---|---|---|
| Três estações numeradas | **Aceito** | Usaria uma lista ordenada com “1 Suas respostas”, “2 A IA organiza” e “3 O médico decide”. A segunda legenda fica junto ao vidro. Na terceira, originais e resumo ficam ao alcance do médico. |
| Linha sobre o limite da IA | **Aceito com ajuste** | Logo após os direitos, escreveria “A IA não prescreve. É o médico quem conversa com você sobre o diagnóstico e o tratamento.” A frase vale tanto para resumo quanto para sugestões internas. |
| Tabela de contraste e violeta claro | **Aceito com ajuste** | O critério de 4,5:1 vale para texto comum. O violeta claro `#9B85FF` alcança **6,47:1 sobre tinta** e apenas **2,92:1 sobre branco**. Reservaria essa variante para o fundo escuro. |
| Movimento só na luz da cápsula | **Aceito com ajuste** | Um gesto de luz por execução basta para reconhecer o mundo. A trajetória e o tempo de leitura dos cartões devem ser iguais nos cinco mundos. |
| Tipo de seção “bastidor” | **Aceito** | Usaria tinta `#101114` nas duas linhas e em todos os mundos quando o bloco explica como o serviço funciona por dentro. A regra pode valer para um cartão, como o de sigilo, sem escurecer toda a seção de confiança. [Cartão de sigilo](C:/Projetos/RedePill/layout/site-conceito/index.html:378) |
| Dois tokens de cor por mundo | **Aceito** | `--mundo` colore luz e preenchimento. `--mundo-texto` muda conforme o fundo. Para a primeira versão, texto em `#101114` sobre branco resolve os cinco mundos sem exigir cinco novas cores escuras. |

**Contrastes recalculados** para as cores do briefing. Nenhuma das cinco atinge 4,5:1 sobre branco. [Paleta dos mundos](C:/Projetos/RedePill/layout/site-conceito/revisao/BRIEFING.md:26)

| Fundo | Cabelo `#2DBE60` | Vida sexual `#FF4D6D` | Sono `#7A5CFF` | Energia `#FFB703` | Peso `#12B5A6` |
|---|---:|---:|---:|---:|---:|
| Tinta `#101114` | 7,77:1 | 5,87:1 | 4,32:1 | 10,81:1 | 7,36:1 |
| Branco `#FFFFFF` | 2,43:1 | 3,21:1 | 4,37:1 | **1,75:1** | 2,57:1 |

**Correções factuais e limites da evidência**

| Ponto | O que a fonte sustenta |
|---|---|
| Luz e legenda | O túnel já tem luz radial animada. Ela é discreta nas capturas. Também existe a legenda “Resumo organizado pela IA”, mas ela fica sob a pilha. Falta identificar a ação **no vidro**. [Luz no CSS](C:/Projetos/RedePill/layout/site-conceito/pagina.css:492) · [Duas zonas no HTML](C:/Projetos/RedePill/layout/site-conceito/index.html:238) |
| Altura e fim da animação | Os 730 px da primeira revisão contam só as quatro linhas. Com três intervalos de 12 px, a cena mede **766 px**, como a réplica já corrige. O disparo ocorre a 50% de visibilidade. Se o fim fica fora da tela depende da rolagem. Não verifiquei isso em movimento nem a previsão de 720 px para a seção redesenhada. [Grade](C:/Projetos/RedePill/layout/site-conceito/pagina.css:781) · [Disparo](C:/Projetos/RedePill/layout/site-conceito/pagina.js:411) |
| Contraste do âmbar | Sobre branco, o valor bruto é aproximadamente 1,746:1. Com uma casa decimal, dá **1,7:1**. A tabela do Fable registra 1,8:1. A decisão de uso é a mesma. [Tabela original](C:/Projetos/RedePill/layout/site-conceito/revisao/secao-4/1-fable-revisao.md:42) |
| Energia na abertura | Corrijo também a formulação da minha R1, acolhida na réplica. “Energia” inicia selecionada **no disco e nos atalhos do topo**. A função citada não aplica um mundo à página inteira. [Função](C:/Projetos/RedePill/layout/site-conceito/pagina.js:296) · [Chamada inicial](C:/Projetos/RedePill/layout/site-conceito/pagina.js:649) |
| Lista e crachá | A lista numerada é uma proposta. Hoje a cena usa quatro `div`. O Fable acertou na comparação dos crachás. “Exemplo” aparece na seção 7. Na seção 4, o número vem sem essa indicação. [Cena e crachá da seção 4](C:/Projetos/RedePill/layout/site-conceito/index.html:236) · [Crachá da seção 7](C:/Projetos/RedePill/layout/site-conceito/index.html:366) |
| Escopo e anúncios | Hipóteses, alertas e sugestões são um desenho a validar. O plano da V1 fala em resumo. A captura de cliques por ferramentas de anúncio é um risco a testar. Não verifiquei tráfego de anúncios nem o fluxo real de recusa. [Desenho do copiloto](C:/Projetos/RedePill/docs/compilado-negocio.md:763) · [Ressalva do compilado](C:/Projetos/RedePill/docs/compilado-negocio.md:768) · [Plano da V1 e privacidade](C:/Projetos/RedePill/layout/plano/plano-final.md:13) |

## Parte 3 · Posição final nas seis questões

| # | Questão | Decisão para o conceito |
|---|---|---|
| 1 | B ou D? | **D para o site todo.** Para atender ao “marcante”, usaria uma etiqueta de pelo menos **64 × 32 px**, texto de **18 px**, sempre na mesma posição junto ao rótulo da seção. “Ele” em tinta `#101114` sobre lima `#C8F031`. “Ela” em tinta sobre tangerina `#FF8A3D`. A pessoa reconhece a linha pelo nome em uma única visita. |
| 2 | Demonstrar a recusa? | **Cortar o seletor “Com IA / Sem IA”.** Junto ao direito de recusa, manter apenas **“Como seguir sem IA”**, que abre a explicação “Na avaliação, antes de usar a IA, você pode escolher ‘Seguir sem IA’. Suas respostas vão direto ao médico.” A abertura só explica. A escolha real acontece na avaliação, antes de qualquer envio ao copiloto. Publicar esse texto após verificar o percurso completo. [Fluxo previsto](C:/Projetos/RedePill/docs/compilado-negocio.md:772) |
| 3 | O que acontece no médico? | **O crachá fica imóvel.** Nos últimos **300 ms**, o resumo encosta nele. Uma cópia marcada “Respostas originais” chega por fora do vidro. A legenda “O médico confere o resumo e lê suas respostas” permanece visível. Assim, o movimento mostra a entrega dos dois documentos. No conceito, manter silhueta cinza, “Crachá de exemplo” e “CRM/UF”. [Originais ao lado do resumo](C:/Projetos/RedePill/docs/compilado-negocio.md:850) |
| 4 | Quais cartões e quantos? | **Três**, sob “Exemplo ilustrativo”. No neutro, “Objetivo da consulta”, “Há quanto tempo?” e “Medicamentos em uso”. No mundo escolhido, o primeiro passa a “Objetivo: cabelo”, por exemplo. As respostas são barras fixas, sem dados pessoais. Energia e Peso recebem “Em breve”. A **390 px**, usar três linhas com miniatura e legenda de **16 px**, mirando **260–300 px** de cena e permitindo crescimento com zoom. |
| 5 | Como entram cor e movimento? | **Luz interna por CSS**, ícone de **24 px** e nome do mundo junto ao primeiro cartão. Em **1.200 ms**, Cabelo faz uma ondulação, Vida sexual um pulso suave, Sono uma deriva lenta, Energia uma subida e Peso um percurso uniforme. No neutro, luz branca estável. Com pausa ou movimento reduzido, entram de imediato as três etapas completas, com a luz parada e sem “Repetir”. |
| 6 | “Organiza” é verdadeiro? | **Manter “A IA organiza. O médico decide.”** O verbo descreve uma função comum aos dois escopos. Para o conceito, usar a linha de limite da Parte 2. Antes do uso real, o aviso deve nomear o que estiver ativo. **Só resumo:** “A IA prepara um resumo das suas respostas para o médico conferir.” **Com apoio clínico:** “Além do resumo, a IA apresenta ao médico hipóteses, alertas e sugestões. O médico compara essas informações com suas respostas e decide.” [Plano da V1](C:/Projetos/RedePill/layout/plano/plano-final.md:13) · [Escopo ampliado](C:/Projetos/RedePill/docs/compilado-negocio.md:763) · [Comunicação ao paciente](C:/Projetos/RedePill/docs/compilado-negocio.md:877) |