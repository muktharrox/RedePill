# Briefing do conteúdo · Estudo de referências do RedePill (PDF)

## O pedido do Helio (29/11/2026)

> "Em cima dessas pesquisas e análises, gere um PDF com layout premium, categorizado, com imagens 4K geradas pelo Gemini, explicando cada item que você acha interessante e defendendo eles, por que funciona e por que não funciona, e uma seção do que podemos aproveitar para nosso negócio em cima das pesquisas e análises."

## Quem lê

O Helio e os sócios do RedePill (Renato, que cuida da parte médica; Malu, marca e marketing). Pessoas de negócio, não técnicas. O Helio tem TDAH: lê tabelas, listas e blocos curtos, não parágrafos longos.

## O que é o RedePill (resumo)

Assinatura brasileira de telemedicina, nome provisório. Duas linhas, Ele e Ela. Cinco cuidados: Cabelo, Vida sexual, Sono e mente (lançamento) e Energia e hormônios, Peso (em breve). Avaliação R$ 79, depois R$ 150 por mês (provisório). O médico decide; a IA só organiza as respostas. Base: `docs/briefing.md`, `docs/compilado-negocio.md`, `layout/plano/plano-final.md`.

## Fontes

Os arquivos de cada capítulo estão no pedido do seu agente. Regras:
- Use só o que está nas fontes. Não invente número, empresa, preço, prazo, resultado nem citação.
- Toda afirmação de fato leva a fonte entre parênteses no fim, curta: `(pesquisa 01)`, `(análise 03)`, `(compilado 4.5)`. Se a própria fonte cita um site ou estudo, você pode repetir o nome dele.
- Se a fonte diz que algo não foi verificado, diga também.
- Valores em dólar ou libra ficam na moeda original. Não converta.

## Formato de saída (Markdown, um arquivo por capítulo)

```
# <Número>. <Título do capítulo>
> <Subtítulo de uma linha: a pergunta que o capítulo responde>

## Em uma página
<5 a 7 linhas: o que é este grupo de referências e a conclusão principal para o RedePill>

## Os números que importam
| Número | O que significa | Fonte |
(3 a 6 linhas, só números que estão nas fontes)

## Item: <nome curto e concreto>
**Quem faz:** <empresas>
**O que é:** <2 a 3 linhas>
**Por que funciona:** <2 a 4 tópicos, com evidência>
**Por que pode não funcionar:** <2 a 4 tópicos: risco, limite, custo, regra brasileira que impede>
**No Brasil:** <1 a 2 linhas: regra, mercado ou hábito que muda a conta>
**Veredito para o RedePill:** ADOTAR | ADAPTAR | TESTAR | EVITAR, e uma linha de motivo
**Fonte:** <arquivo e trecho>

(repita para 8 a 12 itens, do mais importante para o menos importante)

## O que este capítulo ensina ao RedePill
1. a 5. <lições concretas, cada uma com uma ação>

## Perguntas em aberto
<até 3 perguntas que este capítulo levanta e as fontes não respondem>
```

"Item" é uma prática, modelo, decisão ou jogada concreta, não uma empresa. Exemplo bom: "Assinatura que não garante receita". Exemplo ruim: "Hims".

Escolha os itens que você acha mais interessantes e **defenda** cada um: diga claramente por que vale a pena e por que pode dar errado. Não fique em cima do muro: cada item tem um veredito.

## Como escrever

- Português do Brasil, frases curtas, palavras do dia a dia. Termo técnico explicado na primeira vez em poucas palavras.
- Sem travessão longo. Sem jargão de consultoria ("alavancar", "sinergia", "jornada").
- Sem promessa de resultado de saúde. Pode falar de remédio pelo nome quando a fonte fala (é documento interno), mas sem recomendar tratamento.
- Tamanho: entre 2.500 e 4.000 palavras por capítulo.

## Regras de trabalho

- Leia as fontes com a ferramenta de leitura. Escreva só o seu arquivo em `docs/entregas/estudo/conteudo/`.
- Não edite nada fora dessa pasta. Não gere imagens. Não faça commit.
