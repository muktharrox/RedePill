/* Seção 3 · Como funciona · dono: agente da seção 3.
   Computador: a cápsula do mundo anda em pé pelo trilho, da estação 1 à 4, conforme a rolagem
   (cerca de 650 px de rolagem, com pausa em cada estação). Na chegada, a redoma sobe e ganha contorno,
   e a cápsula faz o gesto do mundo uma vez.
   Celular: a cápsula fica parada no topo; a luz do mundo desce pelo trilho.
   Com RP.semMov(): tudo parado na estação 1. Sem JavaScript: a cápsula fica na estação 1 (posição do CSS). */
RP.secao(3, (raiz) => {
  "use strict";
  const limitar = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const trajeto = raiz.querySelector("[data-s3-trajeto]");
  const passos = [...raiz.querySelectorAll(".s3-passo")];
  const viajante = raiz.querySelector("[data-s3-viajante]");
  const gesto = raiz.querySelector("[data-s3-gesto]");
  if (!trajeto || passos.length !== 4 || !viajante || !gesto) return;

  const celular = matchMedia("(max-width: 767px)");
  const CURSO = 650;          // px de rolagem para ir da estação 1 à 4
  let paradas = [0, 0, 0, 0]; // deslocamento da cápsula em cada estação (px)
  let visivel = false, pendente = false, atual = -1;

  function medir() {
    const bases = passos.map((li) => li.querySelector(".s3-base").getBoundingClientRect());
    paradas = bases.map((b) => b.right - bases[0].right);
  }

  const suave = (e) => e * e * (3 - 2 * e);

  // Computador: posição de 0 a 3, com pausa em cada estação
  function posComputador() {
    const r = trajeto.getBoundingClientRect();
    const p = limitar((innerHeight * 0.72 - r.top) / CURSO);
    const t = p * 3;
    const k = Math.min(2, Math.floor(t));
    return k + suave(limitar((t - k - 0.15) / 0.7));
  }
  // Celular: a luz acompanha uma linha a 62% da altura da tela
  function posCelular() {
    const b = passos.map((li) => li.querySelector(".s3-base").getBoundingClientRect());
    const y0 = b[0].top + b[0].height / 2, y3 = b[3].top + b[3].height / 2;
    const p = limitar((innerHeight * 0.62 - y0) / Math.max(1, y3 - y0));
    return p * 3;
  }

  function fazerGesto() {
    gesto.classList.remove("s3-faz");
    void gesto.offsetWidth;
    gesto.classList.add("s3-faz");
  }
  gesto.addEventListener("animationend", () => gesto.classList.remove("s3-faz"));

  function pintar() {
    const parado = RP.semMov();
    const cel = celular.matches;
    const s = parado ? 0 : (cel ? posCelular() : posComputador());
    if (cel) {
      passos.forEach((li, k) => li.style.setProperty("--s3-f", parado ? "0" : limitar(s - k).toFixed(3)));
      viajante.style.setProperty("--s3-dx", "0px");
    } else {
      const k = Math.min(2, Math.floor(s));
      const dx = paradas[k] + (paradas[k + 1] - paradas[k]) * (s - k);
      viajante.style.setProperty("--s3-dx", `${dx.toFixed(1)}px`);
    }
    const aqui = Math.min(3, Math.floor(s + 0.02));
    passos.forEach((li, k) => {
      li.classList.toggle("s3-alcancou", k <= aqui);
      li.classList.toggle("s3-aqui", k === aqui);
    });
    if (aqui !== atual) {
      if (atual !== -1 && !parado && !cel) fazerGesto();
      atual = aqui;
      trajeto.dataset.s3Estacao = String(aqui + 1);
    }
  }

  function pedir() {
    if (pendente) return;
    pendente = true;
    requestAnimationFrame(() => { pendente = false; pintar(); });
  }

  // Só escuta a rolagem enquanto o trajeto está na tela
  new IntersectionObserver((ents) => {
    const v = ents[0].isIntersecting;
    if (v === visivel) return;
    visivel = v;
    if (v) { addEventListener("scroll", pedir, { passive: true }); pedir(); }
    else removeEventListener("scroll", pedir);
  }, { rootMargin: "120px 0px" }).observe(trajeto);

  addEventListener("redepill:movimento", () => { gesto.classList.remove("s3-faz"); pintar(); });
  celular.addEventListener("change", () => { medir(); pintar(); });
  RP.aoMedir(() => { medir(); pintar(); });
  medir();
  pintar();
});
