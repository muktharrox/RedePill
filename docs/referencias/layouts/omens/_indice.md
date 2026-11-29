# Omens, acervo de layout

Site oficial: https://omens.com.br (confirmado pelo título da home: "Omens: saúde masculina online com urologistas e dermatologistas"; contato@omens.com.br e Reclame Aqui da Omens Serviços Online e Software Ltda. aparecem no rodapé).

## Capturas

| Arquivo | URL de origem | Data | O que mostra |
|---|---|---|---|
| 01-home-desktop.png | https://omens.com.br/ | 28/11/2026 | Home em 1440 px, headless. Hero com foto de rosto em close, título "Saúde e bem-estar masculino com qualidade, praticidade e sem tabus", atalhos e "consultas a partir de R$ 79". Banner de cookies no rodapé. |
| 02-home-mobile.png | https://omens.com.br/ | 28/11/2026 | Home em 390 px. Cortada à direita (limitação do headless). Mostra o hero e o aviso de cookies. |
| 03-tratamento-calvicie-desktop.png | https://omens.com.br/calvicie | 28/11/2026 | Página de calvície. Primeira dobra é só foto, e o título "Calvície: interrompa a queda e fortaleça o crescimento dos seus cabelos" aparece no pé da captura. |
| 04-tratamento-emagrecimento-desktop.png | https://omens.com.br/emagrecimento | 28/11/2026 | Página de emagrecimento. Título "Emagrecimento com acompanhamento médico online", marca "omens+FIT", frase "Atinja sua melhor versão em apenas 6 meses", três cards na base (Comece agora sua jornada, Reembolsável pelo plano de saúde, Cancele quando quiser). |
| 05-tratamento-saude-sexual-desktop.png | https://omens.com.br/saude-sexual | 28/11/2026 | Página de saúde sexual. Título "Saúde sexual masculina: consulta online com urologista" no meio da captura; a foto domina. |
| 06-questionario-desktop.png | https://omens.com.br/consultar | 28/11/2026 | Tela de entrada da consulta, antes do questionário. "Seja bem vindo! Como funciona sua consulta online com a Omens?", com três passos (Preencha o questionário, Realize a consulta médica on-line, Receba seu tratamento em casa) e botão "Agendar consulta". Nada foi preenchido. |
| img-og-home.webp | https://omens.com.br/omens-social-og.webp | 28/11/2026 | Imagem de compartilhamento (og:image) da home. |
| img-selo-reclame-aqui.webp | https://omens.com.br/landings/reclame-aqui-otimo.webp | 28/11/2026 | Selo "Reclame Aqui ótimo" (4 KB). |
| img-03.webp | https://omens.com.br/landings/video-call-man.webp | 28/11/2026 | Homem em chamada de vídeo (consulta online). |
| img-04.webp | https://omens.com.br/landings/dermatology/aline.webp | 28/11/2026 | Retrato da dermatologista Aline Erthal. |
| img-05.webp | https://omens.com.br/landings/dr-joao.webp | 28/11/2026 | Retrato do médico Dr. João Brunhara. |
| img-06.svg | https://omens.com.br/landings/press/o-tempo-mint.svg | 28/11/2026 | Logo "O Tempo" (imprensa). |
| img-07.webp | https://omens.com.br/landings/press/futuro-da-saude-mint.webp | 28/11/2026 | Logo "Futuro da Saúde" (imprensa). |
| img-08.svg | https://omens.com.br/landings/press/terra-mint.svg | 28/11/2026 | Logo "Terra" (imprensa). |
| img-09.svg | https://omens.com.br/landings/press/g1-mint.svg | 28/11/2026 | Logo "g1" (imprensa). |
| img-10.svg | https://omens.com.br/landings/press/exame-mint.svg | 28/11/2026 | Logo "Exame" (imprensa). |

## Ordem das seções da home (desktop, de cima para baixo)

Verificada só até a primeira dobra, porque a captura de 6000 px é grande demais para conferir cada faixa.

1. Barra de navegação: logo "omens", menu (Saúde sexual, Pele & Cabelo, Perda de Peso, Produtos, Psicologia, Profissionais, Blog, Dúvidas), botão amarelo "Agendar uma consulta", ícones de perfil e WhatsApp.
2. Hero em foto de rosto masculino em close, com título "Saúde e bem-estar masculino com qualidade, praticidade e sem tabus" e a linha "Recupere sua auto-estima com consultas a partir de R$ 79".
3. Quatro atalhos em cards arredondados, com seta: Ejaculação precoce, Cuidados com a pele e cabelo, Problemas de ereção, Libido em baixa.
4. Demais seções (selos, médicos, imprensa, FAQ): não verificadas nesta captura. Há no HTML os logos de imprensa e o selo Reclame Aqui, que foram baixados como imagens.
5. Rodapé com política de privacidade e termos. Banner de cookies fixo na base da tela.

## Paleta e fontes

Cores extraídas do HTML salvo (contagem de ocorrências, não necessariamente cor dominante):

- `#ADEDD6` (verde-menta, 13 ocorrências, usado em destaque).
- `#25241E` (texto escuro).
- `#ECE9DA` (fundo creme).
- `#B7B08B` (bege).
- `#368081` (teal).
- `#FFE165` (amarelo do botão principal).
- `#E53E3E` (vermelho, provavelmente erro ou alerta).
- `#D9D9D9` (cinza neutro).

Fontes: Manrope (variável `--font-manrope`) no corpo. Títulos usam a fonte de heading do Chakra UI (`--chakra-fonts-heading`).

## Componentes que valem copiar

- Botão amarelo de CTA no topo, com texto curto ("Agendar uma consulta"), `01-home-desktop.png`.
- Cards de atalho em bloco, com seta à direita e título em duas linhas, `01-home-desktop.png`.
- Faixa de preço "a partir de R$ 79" embaixo do título do hero, `01-home-desktop.png`.
- Três cards de garantia na base da página de emagrecimento ("Comece agora", "Reembolsável pelo plano de saúde", "Cancele quando quiser"), `04-tratamento-emagrecimento-desktop.png`.
- Bloco de passos numerados (1, 2, 3) com ícone em círculo preto, `06-questionario-desktop.png`.
- Faixa de logos de imprensa em cinza-verde (img-06 a img-10).
- Selo Reclame Aqui (`img-selo-reclame-aqui.webp`).

## Nota

Material de terceiros, protegido por direito autoral. Uso interno, só como referência de layout. Não reutilizar no produto.

## Não foi possível capturar, e por quê

- Página de "Como funciona" dedicada: não há URL própria no site. Os passos aparecem na tela de entrada (`06-questionario-desktop.png`).
- Preços ou planos: não há página de preços. O preço "a partir de R$ 79" aparece só na home e na página de emagrecimento.
- Primeira tela do questionário: a tela `06-questionario-desktop.png` é a de entrada, com os três passos. O questionário de fato (pergunta 1) fica depois do botão "Agendar consulta" e não foi aberto.
- Home mobile sem corte: não resolvido (mesma limitação do headless nos outros sites).
- Home desktop completa: a captura de 6000 px tem o restante da página, mas não foi revisada faixa a faixa.
