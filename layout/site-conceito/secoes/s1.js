/* Seção 1 · Topo · dono: agente da seção 1.
   Os atalhos escolhem o mundo do site inteiro (RP.escolherMundo). Tocar de novo no atalho marcado volta ao neutro.
   Cursor e foco só destacam. A cor e a peça vêm do CSS (html[data-mundo]); aqui só texto, estado e gesto. */
RP.secao(1, (raiz) => {
  "use strict";
  const $ = (s) => raiz.querySelector(s);
  const $$ = (s) => [...raiz.querySelectorAll(s)];

  const TEXTOS = {
    neutro: { titulo: "Cuidado médico online para o que mudou em você", apoio: "Avaliação online e receita digital quando o médico indicar." },
    cabelo: { titulo: "A queda de cabelo preocupa você?", apoio: "Conte ao médico há quanto tempo nota queda ou afinamento e o que já tentou." },
    // "Vida sexual" nunca em título grande: o nome fica na pílula
    vida: { titulo: "Notou alguma mudança que incomoda você?", apoio: "Relate o que mudou em consulta online com médico, com sigilo." },
    sono: { titulo: "Como têm sido suas noites?", apoio: "Conte ao médico como andam seu sono, seu foco e seu descanso." },
    energia: { titulo: "Sente queda de energia no dia a dia?", apoio: "Conte ao médico como andam sua energia, seu sono e seu humor." },
    peso: { titulo: "Seu peso mudou e você busca orientação médica?", apoio: "Conte ao médico o que mudou e o que você já tentou." },
  };
  const ROTULO_PECA = {
    neutro: "As três cápsulas: cabelo, vida sexual, sono e mente",
    cabelo: "Cápsula do cabelo: capim alto, riacho e um pente",
    vida: "Cápsula da vida sexual: um coração de vidro sobre dunas rosadas",
    sono: "Cápsula do sono e mente: lua crescente entre nuvens",
    energia: "Cápsula de energia e hormônios: sol nascendo atrás de morros, com um caminho de terra",
    peso: "Cápsula do peso: estrada clara entre colinas verdes",
  };

  const titulo = $("[data-s1-titulo]");
  const apoio = $("[data-s1-apoio]");
  const crise = $("[data-s1-crise]");
  const visual = $("[data-s1-visual]");
  const leque = $("[data-s1-leque]");
  const atalhos = $$("[data-s1-atalho]");
  const caps = $$("[data-s1-cap]");

  // Selo "Em breve" do atalho: segue a ficha do mundo (RP.MUNDOS[id].disponivel), nunca o nome
  atalhos.forEach((b) => {
    const selo = b.querySelector(".s1-atalho-breve");
    const ficha = RP.MUNDOS[b.dataset.s1Atalho];
    if (selo) selo.hidden = !ficha || ficha.disponivel !== false;
  });

  function pintar(m) {
    const t = TEXTOS[m] || TEXTOS.neutro;
    titulo.textContent = t.titulo;
    apoio.textContent = t.apoio;
    crise.hidden = m !== "sono";
    visual.setAttribute("aria-label", ROTULO_PECA[m] || ROTULO_PECA.neutro);
    atalhos.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.s1Atalho === m)));
    medirTitulo();
  }

  // Título que passaria de 3 linhas (no computador, com a letra de Ela, por exemplo): corpo menor, até caber em 3
  function medirTitulo() {
    titulo.classList.remove("s1-titulo-longo");
    const linhas = () => { const r = document.createRange(); r.selectNodeContents(titulo);
      return new Set([...r.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top))).size; };
    if (linhas() > 3) titulo.classList.add("s1-titulo-longo");
  }

  // Gesto do mundo: toca uma vez, só com movimento. Um toque novo interrompe o anterior.
  let gestoT = 0;
  function gesto(m) {
    caps.forEach((c) => c.classList.remove("s1-gesto-on"));
    clearTimeout(gestoT);
    if (RP.semMov() || m === "neutro") return;
    const c = caps.find((x) => x.dataset.s1Cap === m);
    if (!c) return;
    gestoT = setTimeout(() => { void c.offsetWidth; c.classList.add("s1-gesto-on"); }, 180);
  }

  atalhos.forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.s1Atalho;
    RP.escolherMundo(RP.mundo() === id ? "neutro" : id, "s1");
  }));

  window.addEventListener("redepill:mundo", (e) => { pintar(e.detail.mundo); gesto(e.detail.mundo); });
  window.addEventListener("redepill:movimento", (e) => { if (e.detail.pausado) { clearTimeout(gestoT); caps.forEach((c) => c.classList.remove("s1-gesto-on")); } });

  // Cápsula viva: no computador com movimento, o laço do Flow do mundo escolhido toca por cima do pôster (pagina.js)
  if (typeof RP.capsulaViva === "function") RP.capsulaViva(1, visual, (m) => raiz.querySelector(`[data-s1-cap="${m}"] .viva`));

  // Pré-carga das 5 cápsulas grandes em tempo ocioso
  const preCarregar = () => caps.forEach((c) => { const i = c.querySelector("img"); if (i) i.loading = "eager"; });
  if ("requestIdleCallback" in window) requestIdleCallback(preCarregar, { timeout: 2500 }); else setTimeout(preCarregar, 1200);

  // Entrada do leque: uma vez, 420 ms. Depois imóvel.
  RP.aoVer(leque, () => { if (!RP.semMov() && RP.mundo() === "neutro") leque.classList.add("s1-entra"); }, { uma: true, limiar: 0.3 });

  pintar(RP.mundo());
  window.addEventListener("redepill:linha", medirTitulo);
  if (typeof RP.aoMedir === "function") RP.aoMedir(medirTitulo);
});
