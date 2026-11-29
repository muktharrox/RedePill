/* Seção 4 · IA e médico · dono: agente da seção 4.
   Cena em 3 estações: 3 cópias dos cartões saem com 200 ms de intervalo, cruzam o vidro em cerca de 1 s,
   saem alinhadas, viram o resumo e encostam no crachá (cerca de 2 s no total). A luz faz o gesto do mundo uma vez.
   Dispara uma vez por visita, com 50% da cena na tela. Sem movimento: quadro final de imediato, sem "Repetir".
   Estado em .s4-cena[data-estado]: "inicio", "voando" ou "final". Só transform e opacity se movem. */
RP.secao(4, (raiz) => {
  "use strict";
  const $ = (s, el = raiz) => el.querySelector(s);
  const $$ = (s, el = raiz) => [...el.querySelectorAll(s)];
  const cena = $("[data-s4-cena]");
  if (!cena) return;
  const originais = $$("[data-s4-original]", cena);
  const folhas = $$("[data-s4-folha]", cena);
  const copias = $$(".s4-copia", cena);
  const luz = $("[data-s4-luz]", cena);
  const vidro = $(".s4-vidro-tras", cena);
  const btn = $("[data-s4-repetir]");

  const APOIO = {
    cabelo: "Você conta como está o seu cabelo. O médico lê tudo e decide.",
    vida: "Você responde com sigilo. O médico lê tudo e decide.",
    sono: "Você conta como tem dormido e como anda a cabeça. O médico lê tudo e decide.",
  };

  /* ---------- Mundo e linha: rótulo, linha de apoio, ícone do 1º cartão, selo ---------- */
  function pintarMundo() {
    const m = RP.mundo();
    const f = RP.MUNDOS[m] || RP.MUNDOS.neutro;
    $("[data-s4-mundo]").textContent = m === "neutro" ? "" : ` · ${f.nome}`;
    const apoio = $("[data-s4-apoio]");
    apoio.textContent = APOIO[m] || "";
    apoio.hidden = !APOIO[m];
    const uso = $("[data-s4-icone] use", cena);
    if (uso) uso.setAttribute("href", `#${f.icone}`);
  }
  function pintarLinha() { $("[data-s4-linha]").textContent = RP.linha() === "ela" ? "Ela" : "Ele"; }
  pintarMundo();
  pintarLinha();
  addEventListener("redepill:mundo", pintarMundo);
  addEventListener("redepill:linha", pintarLinha);

  /* ---------- Estados ---------- */
  let anims = [];
  let fimT = 0;
  function cancelar() {
    clearTimeout(fimT);
    anims.forEach((a) => a.cancel());
    anims = [];
  }
  function marcar(estado) {
    cena.dataset.estado = estado;
    cena.classList.toggle("s4-inicio", estado === "inicio");
    cena.classList.toggle("s4-voando", estado === "voando");
  }
  function final() {
    cancelar();
    folhas.forEach((f) => f.classList.remove("s4-espera"));
    marcar("final");
  }
  function inicio() {
    cancelar();
    folhas.forEach((f) => f.classList.remove("s4-espera"));
    marcar("inicio");
  }
  function botao() { if (btn) btn.hidden = RP.semMov(); }

  /* ---------- Geometria (coordenadas da cena) ---------- */
  function caixa(el) {
    const rc = cena.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { x: r.left - rc.left + r.width / 2, y: r.top - rc.top + r.height / 2, w: r.width, h: r.height };
  }
  const tf = (p) => `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) rotate(${(p.r || 0).toFixed(1)}deg) scale(${(p.s || 1).toFixed(3)})`;

  /* Gesto da luz: um por mundo, sempre 2 s. Neutro sobe de 30% para 65%. */
  function gestoLuz() {
    const m = RP.mundo();
    const op = [0.3, 0.3, 0.65, 0.5];
    const off = [0, 0.2, 0.6, 1];
    let quadros;
    if (m === "cabelo") quadros = [{ transform: "translateX(-34%)" }, { transform: "translateX(-34%)" }, { transform: "translateX(10%)" }, { transform: "translateX(0)" }];
    else if (m === "vida") quadros = [{ transform: "scale(0.86)" }, { transform: "scale(0.86)" }, { transform: "scale(1.14)" }, { transform: "scale(1)" }];
    else if (m === "sono") quadros = [{ transform: "translate(-9%, 6%)" }, { transform: "translate(-7%, 5%)" }, { transform: "translate(5%, -3%)" }, { transform: "translate(0, 0)" }];
    else quadros = [{}, {}, {}, {}];
    return luz.animate(quadros.map((q, i) => ({ ...q, opacity: op[i], offset: off[i] })), { duration: 2000, easing: "ease-in-out" });
  }

  function tocar() {
    cancelar();
    if (RP.semMov() || !cena.animate) { final(); return; }
    folhas.forEach((f) => f.classList.add("s4-espera"));
    marcar("voando");

    const t = caixa(vidro);
    const vertical = t.h > t.w;
    const comp = vertical ? t.h : t.w;
    const esp = vertical ? t.w : t.h;
    const ao = (d, lado) => (vertical ? { x: t.x + lado, y: t.y + d } : { x: t.x + d, y: t.y + lado });

    copias.forEach((c, i) => {
      const fo = folhas[i];
      const w0 = fo.offsetWidth, h0 = fo.offsetHeight;
      c.style.width = `${w0}px`;
      c.style.height = `${h0}px`;
      c.style.marginLeft = `${-w0 / 2}px`;
      c.style.marginTop = `${-h0 / 2}px`;
      const o = originais[i];
      const oc = caixa(o);
      const rO = parseFloat(getComputedStyle(o).getPropertyValue("--r")) || 0;
      const sO = o.offsetWidth / w0;
      const sIn = Math.min(0.9, (esp * 0.38) / h0);
      const lado = (i - 1) * esp * 0.1;
      const ent = ao(-comp * 0.36, lado);
      const sai = ao(comp * 0.36, lado);
      const fc = caixa(fo);
      const alinhada = { x: (sai.x + fc.x) / 2, y: (sai.y + fc.y) / 2 };
      if (vertical) alinhada.x = t.x; else alinhada.y = t.y;
      const a = c.animate([
        { transform: tf({ ...oc, r: rO, s: sO }), opacity: 0, offset: 0 },
        { transform: tf({ ...oc, r: rO, s: sO }), opacity: 1, offset: 0.06 },
        { transform: tf({ ...ent, r: 0, s: sIn }), opacity: 1, offset: 0.22 },
        { transform: tf({ ...sai, r: 0, s: sIn }), opacity: 1, offset: 0.8 },
        { transform: tf({ ...alinhada, r: 0, s: (sIn + 1) / 2 }), opacity: 1, offset: 0.9 },
        { transform: tf({ x: fc.x, y: fc.y, r: 0, s: 1 }), opacity: 1, offset: 1 },
      ], { duration: 1600, delay: i * 200, easing: "cubic-bezier(0.45, 0, 0.25, 1)" });
      a.onfinish = () => fo.classList.remove("s4-espera");
      anims.push(a);
    });
    anims.push(gestoLuz());
    fimT = setTimeout(() => { if (cena.dataset.estado === "voando") final(); }, 2050);
  }

  /* ---------- Disparo, repetir, pausa e medidas ---------- */
  botao();
  if (RP.semMov()) final();
  else {
    inicio();
    RP.aoVer(cena, () => { if (cena.dataset.estado === "inicio") tocar(); }, { uma: true, limiar: 0.5 });
  }
  if (btn) btn.addEventListener("click", () => {
    inicio();
    void cena.offsetWidth;
    requestAnimationFrame(() => tocar());
  });
  addEventListener("redepill:movimento", () => {
    botao();
    if (RP.semMov()) final();
  });
  // Ao girar a tela ou redimensionar, o voo é cancelado e fica o quadro final
  RP.aoMedir(() => { if (cena.dataset.estado === "voando") final(); });
});
