/* Seção 3 · Como funciona · dono: agente da seção 3.
   Computador: a cápsula do mundo desliza pelo trilho, em linha reta, da redoma 1 à 4, conforme a rolagem
   (cerca de 650 px de rolagem). Em cada trecho ela acelera e freia suave, entra na redoma e para ao lado
   do objeto, atrás do vidro. Sem salto, sem quique, sem mudar de tamanho: só o deslocamento horizontal.
   Na chegada, a luz do mundo acende dentro da redoma e fica; o número do passo ganha um círculo.
   Celular: a cápsula fica parada dentro da redoma 1; a luz acende em cada redoma com a rolagem.
   Com RP.semMov(): tudo parado na redoma 1. Sem JavaScript: a cápsula fica na redoma 1 (posição do CSS). */
RP.secao(3, (raiz) => {
  "use strict";
  const limitar = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const trajeto = raiz.querySelector("[data-s3-trajeto]");
  const cena = raiz.querySelector("[data-s3-cena]");
  const passos = [...raiz.querySelectorAll(".s3-passo")];
  const luzes = [...raiz.querySelectorAll("[data-s3-luz]")];
  if (!trajeto || !cena || passos.length !== 4 || luzes.length !== 4) return;

  // Paradas da cápsula, em fração da largura da cena (centro da redoma + 5,4 %). Ver s3.css.
  const PARADAS = [0.179, 0.429, 0.679, 0.929];
  const CURSO = 650;            // px de rolagem para ir da redoma 1 à 4
  const celular = matchMedia("(max-width: 767px)");
  let visivel = false, pendente = false;

  // Suave na saída e na chegada (acelera e freia), sem passar do ponto
  const suave = (e) => e * e * (3 - 2 * e);

  // Computador: posição de 0 a 3. Em cada trecho, 15 % parado no começo e no fim.
  function posComputador() {
    const r = trajeto.getBoundingClientRect();
    const t = limitar((innerHeight * 0.72 - r.top) / CURSO) * 3;
    const k = Math.min(2, Math.floor(t));
    return k + suave(limitar((t - k - 0.15) / 0.7));
  }
  // Celular: uma linha a 62 % da altura da tela desce pela coluna de redomas
  function posCelular() {
    const b = passos.map((li) => li.querySelector(".s3-estacao").getBoundingClientRect());
    const y0 = b[0].top + b[0].height / 2, y3 = b[3].top + b[3].height / 2;
    return limitar((innerHeight * 0.62 - y0) / Math.max(1, y3 - y0)) * 3;
  }

  function pintar() {
    const parado = RP.semMov();
    const cel = celular.matches;
    const s = parado ? 0 : (cel ? posCelular() : posComputador());
    const k = Math.min(2, Math.floor(s));
    const p = cel ? PARADAS[0] : PARADAS[k] + (PARADAS[k + 1] - PARADAS[k]) * (s - k);
    cena.style.setProperty("--s3-p", p.toFixed(4));
    const aqui = Math.min(3, Math.floor(s + 0.02));
    passos.forEach((li, i) => {
      li.classList.toggle("s3-alcancou", i <= aqui);
      li.classList.toggle("s3-aqui", i === aqui);
    });
    luzes.forEach((l, i) => l.classList.toggle("s3-acesa", i <= aqui));
    trajeto.dataset.s3Estacao = String(aqui + 1);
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

  addEventListener("redepill:movimento", pintar);
  celular.addEventListener("change", pintar);
  RP.aoMedir(pintar);
  pintar();
});
