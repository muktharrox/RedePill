# Briefing para planejar o site do MVP RedePill

Você é um de três planejadores (Astra 6.2 da OpenAI, Claude Fable 5.2 e Gemini 4 Carbon). Cada um escreve a sua proposta sem ver as outras. Depois o Claude Opus junta as três num plano final, e o Gemini 4 Neon gera imagens conceituais do layout a partir dele.

**Esta rodada é só de planejamento. Não crie código e não altere arquivos fora do que for pedido.**

## Leia antes

1. `layout/00-apanhado.md`: resumo do negócio, limites jurídicos e sites de referência (com links).
2. `docs/briefing.md`: briefing completo da reunião de fundação.
3. Se tiver acesso à web, abra os sites de referência (Hims, Hers, Manual, Omens, Growth) para ver estrutura e tom. Se não tiver, use o que sabe e diga isso.

## O que é o site

O site de lançamento de uma telemedicina por assinatura brasileira. Ele vende a assinatura e leva o visitante até a anamnese online. É uma plataforma com **duas linhas: Ele e Ela**. A base é a mesma, mas a linguagem é diferente.

- **Ele:** 25 a 45 anos, academia, compra suplemento da Growth, segue Renato Cariani e Toguro. Quer energia, libido, cabelo, emagrecer, dormir melhor.
- **Ela:** 40 a 55 anos, perimenopausa ou menopausa: libido baixa, ganho de peso, sono ruim. Sente que ninguém a escuta.
- **Classe média e popular.** Visual acessível, colorido, fitness. **Nada de luxo.** Referências de marca: Fit Feed, Growth Supplements, Hims & Hers.

## Restrições reais

1. **Prazo:** lançamento na 2ª quinzena de dezembro/2026. O site + funil precisa ficar pronto em cerca de 1 a 2 semanas, feito por um dev (Hélio) com agentes de IA.
2. **Nome e logo provisórios.** "RedePill" é nome de trabalho. A designer (Malu) ainda vai criar a marca. O layout precisa aceitar troca de nome, logo e cores sem refazer.
3. **Preço em aberto** (R$ 90, R$ 120 ou R$ 150 por mês).
4. **Formato da consulta em aberto** (vídeo, chat ou assíncrona: depende da advogada). O site diz "consulta online com médico" sem prometer o formato.
5. **Jurídico e CFM:**
   - Proibido prometer anabolizante, "shape", ganho de massa ou estética de físico (Res. CFM 2.333/2023). Falar de saúde, energia, sono, libido, hormônio com indicação clínica.
   - A IA não pode se passar por médico. Mensagem: "assistente de IA organiza o seu caso, médico responsável decide".
   - Publicidade médica: sem promessa de resultado e sem antes/depois sensacionalista. CRM do diretor técnico no rodapé.
   - LGPD: dado de saúde é sensível. Consentimento explícito antes da anamnese.
6. **Imagens:** fotos e ilustrações saem de gerador de imagem (máx. 1536 px por lado). Vídeo gerado por IA é pago e só com autorização.
7. **Celular primeiro:** a maior parte do tráfego virá de Instagram, TikTok e anúncios. Precisa abrir rápido em 4G.

## O que entregar (em português, em Markdown)

### A. Arquitetura
1. Mapa de páginas do MVP: o que é página, o que é seção, como Ele e Ela se separam (domínio, subpasta, alternador, duas landings?). Justifique.
2. O funil, do anúncio até a anamnese e o pagamento: cada passo, em uma linha. Onde entra o consentimento LGPD e o pagamento.
3. Para cada página principal, a lista de seções em ordem, com o objetivo de cada uma (1 linha) e o texto do título principal (headline) em português.

### B. Direção visual
1. **Duas ou três direções de arte** com nome curto. Para cada uma: paleta (hex), tipografia (fontes do Google Fonts), tipo de fotografia ou ilustração, um elemento gráfico próprio, e como fica a diferença entre Ele e Ela.
2. Diga qual direção você recomenda e por quê.

### C. Conteúdo e conversão
1. As 5 objeções mais prováveis do visitante e como o site responde a cada uma.
2. Prova e confiança que dá para ter no lançamento sem inventar depoimento (o produto ainda não tem clientes).

### D. Tecnologia
1. Stack recomendada para site + anamnese + pagamento recorrente + área do paciente mínima, que um dev entregue em 1 a 2 semanas. Cite hospedagem, gateway de pagamento brasileiro com recorrência e Pix, e onde fica o dado de saúde.
2. O que fica **fora** do MVP.

### E. Telas para imagem conceitual
Liste de **5 a 7 telas** que valem uma imagem conceitual (ex.: home Ele no celular, home Ela no desktop, passo da anamnese, preço). Para cada tela, escreva um **prompt em inglês** pronto para um gerador de imagem, descrevendo o mockup de interface: dispositivo, proporção, layout, cores em hex, tipografia, fotos, e os textos visíveis **em português** entre aspas (curtos, no máximo 6 palavras por bloco, para o gerador acertar as letras).

Seja concreto. Prefira tabelas e listas curtas. No fim, liste em até 5 itens o que você faria diferente dos outros planejadores e por quê.
