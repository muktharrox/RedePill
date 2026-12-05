/* Seção 8 · Fechamento · dono: agente da seção 8.
   1. Sanfona das dúvidas: painel fechado com hidden + aria-expanded; várias podem ficar abertas.
   2. Chamada final: título, apoio e botão seguem o mundo (a cor vem dos tokens, pelo CSS).
   3. Arte: entrada única do leque e gesto do mundo uma vez. Nada com RP.semMov() nem no celular.
   Com mundo, a cápsula grande é a cápsula viva do Topo (laço do Flow no computador com movimento; pôster no resto). */
RP.secao(8, (raiz) => {
  "use strict";
  const celular = matchMedia("(max-width: 600px)");
  const quieto = () => RP.semMov() || celular.matches;
  const SAIDA = "cubic-bezier(0.16, 1, 0.3, 1)";

  /* ---------- 1. Sanfona ---------- */
  const perguntas = [...raiz.querySelectorAll(".s8-q")];
  function marcar(b, aberta) {
    const painel = document.getElementById(b.getAttribute("aria-controls"));
    b.setAttribute("aria-expanded", String(aberta));
    painel.hidden = !aberta;
    return painel;
  }
  // No HTML todas vêm abertas (legível sem JavaScript). Aqui só a primeira fica aberta.
  perguntas.forEach((b, i) => marcar(b, i === 0));
  perguntas.forEach((b) => b.addEventListener("click", () => {
    const abrir = b.getAttribute("aria-expanded") !== "true";
    const painel = document.getElementById(b.getAttribute("aria-controls"));
    painel.getAnimations().forEach((a) => a.cancel());
    if (abrir) {
      marcar(b, true);
      if (!RP.semMov() && painel.animate) {
        const h = painel.scrollHeight;
        painel.animate([{ height: "0px", opacity: 0 }, { height: h + "px", opacity: 1 }], { duration: 380, easing: SAIDA });
      }
    } else if (!RP.semMov() && painel.animate) {
      b.setAttribute("aria-expanded", "false");
      const h = painel.scrollHeight;
      const a = painel.animate([{ height: h + "px", opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 240, easing: SAIDA });
      a.onfinish = () => { if (b.getAttribute("aria-expanded") === "false") painel.hidden = true; };
    } else {
      marcar(b, false);
    }
  }));

  /* ---------- 2. Textos da chamada por mundo ---------- */
  const TEXTOS = {
    neutro: ["Comece pela avaliação.", "Você começa por um questionário, antes da consulta online com médico."],
    cabelo: ["Cabelo: comece pela avaliação.", "Conte no questionário há quanto tempo você notou a mudança."],
    vida: ["Comece pela avaliação, com sigilo.", "Responda no seu tempo, antes da consulta online com médico."],
    sono: ["Sono e mente: comece pela avaliação.", "Conte como estão suas noites e seus dias."],
    energia: ["Energia e hormônios chega em breve.", "Hoje a avaliação está aberta para Cabelo, Vida sexual e Sono e mente."],
    peso: ["Peso chega em breve.", "Hoje a avaliação está aberta para Cabelo, Vida sexual e Sono e mente."],
  };
  const tit = raiz.querySelector("[data-s8-tit]");
  const apoio = raiz.querySelector("[data-s8-apoio]");
  const botao = raiz.querySelector(".s8-btn");
  const arte = raiz.querySelector("[data-s8-arte]");
  const ROTULO_NEUTRO = arte.getAttribute("aria-label");
  function pintar(m) {
    const [t, a] = TEXTOS[m] || TEXTOS.neutro;
    tit.textContent = t;
    apoio.textContent = a;
    botao.classList.toggle("btn-mundo", m !== "neutro" && !!TEXTOS[m]);
    // O botão (data-cta="avaliar") e a linha de preço de "Em breve" ficam com a fundação e o CSS (html[data-disponivel]).
    const ficha = RP.MUNDOS[m];
    arte.setAttribute("aria-label", m === "neutro" || !ficha ? ROTULO_NEUTRO
      : `Cápsula de ${ficha.nome}.${ficha.disponivel === false ? " Chega em breve." : ""}`);
  }
  pintar(RP.mundo());

  /* ---------- 3. Arte: entrada única e gesto do mundo ---------- */
  const caps = [...arte.querySelectorAll(".s8-cap")];
  const brilho = arte.querySelector(".s8-brilho");
  let visivel = false, entrou = false, gestoPendente = null;

  function entrada() {
    entrou = true;
    if (quieto()) return;
    // Ordem do leque: as da frente primeiro, depois as "Em breve"
    caps.forEach((c) => {
      const i = Number(getComputedStyle(c).getPropertyValue("--i")) || 0;
      c.animate([{ opacity: 0, translate: "0 12px" }, { opacity: 1, translate: "0 0" }],
        { duration: 400, delay: i * 90, easing: SAIDA, fill: "backwards" });
    });
  }

  /* Cápsula viva: com mundo escolhido, a cápsula grande é o primeiro quadro do laço do Topo (pôster) e,
     no computador com movimento, o próprio laço (pagina.js). O leque do neutro fica com os recortes. */
  function marcarViva(m) {
    caps.forEach((c) => {
      const vivo = c.dataset.m === m;
      c.classList.toggle("s8-vivo", vivo);
      // O pôster é loading="lazy" e fica em display: none até o mundo ser escolhido: só então é pedido
    });
  }
  if (typeof RP.capsulaViva === "function") RP.capsulaViva(8, arte, (m) => arte.querySelector(`.s8-cap[data-m="${m}"] .s8-viva`));

  function gesto(m) {
    gestoPendente = null;
    if (quieto() || !TEXTOS[m] || m === "neutro") return;
    const capEl = arte.querySelector(`.s8-cap[data-m="${m}"]`);
    const cap = capEl && (capEl.querySelector(".s8-vivo .s8-viva") || capEl.querySelector("img"));
    if (!cap || !cap.animate) return;
    const atraso = 200; // depois da troca de 180 ms
    const g = GESTOS[m];
    if (g) g(cap, atraso);
  }
  // Tabela de gestos por mundo (uma vez cada)
  const GESTOS = {
    cabelo: (cap, atraso) => cap.animate([{ rotate: "0deg" }, { rotate: "3deg", offset: 0.3 }, { rotate: "-1.5deg", offset: 0.65 }, { rotate: "0deg" }],
      { duration: 1600, delay: atraso, easing: "ease-in-out" }),
    vida: (cap, atraso) => brilho.animate([{ opacity: 1, scale: 1 }, { opacity: 1, scale: 1.14, offset: 0.4 }, { opacity: 1, scale: 1 }],
      { duration: 1800, delay: atraso, easing: "ease-in-out" }),
    sono: (cap, atraso) => cap.animate([{ translate: "0 0" }, { translate: "0 -6px", offset: 0.45 }, { translate: "0 0" }],
      { duration: 2400, delay: atraso, easing: "cubic-bezier(0.37, 0, 0.63, 1)" }),
    // Energia: a luz sobe, como nascer do sol (o brilho cresce de baixo para cima)
    energia: (cap, atraso) => brilho.animate([{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)" }],
      { duration: 1400, delay: atraso, easing: SAIDA, fill: "backwards" }),
    // Peso: desliza 6 px para o lado e volta, em velocidade constante
    peso: (cap, atraso) => cap.animate([{ translate: "0 0" }, { translate: "6px 0", offset: 0.5 }, { translate: "0 0" }],
      { duration: 1600, delay: atraso, easing: "linear" }),
  };

  const io = new IntersectionObserver((ents) => {
    for (const e of ents) {
      visivel = e.isIntersecting;
      if (!visivel) continue;
      if (!entrou) entrada();
      if (gestoPendente) gesto(gestoPendente);
    }
  }, { threshold: 0.3 });
  io.observe(arte);

  marcarViva(RP.mundo());
  window.addEventListener("redepill:mundo", (e) => {
    const m = e.detail.mundo;
    pintar(m);
    marcarViva(m);
    if (m === "neutro") { gestoPendente = null; return; }
    if (visivel) gesto(m); else gestoPendente = m;
  });
  // Pausar no meio de um gesto: tudo vai para o lugar final na hora
  window.addEventListener("redepill:movimento", (e) => {
    if (!e.detail.pausado) return;
    arte.querySelectorAll("*").forEach((el) => el.getAnimations().forEach((a) => a.finish()));
    caps.forEach((c) => c.getAnimations().forEach((a) => a.finish()));
  });
});
