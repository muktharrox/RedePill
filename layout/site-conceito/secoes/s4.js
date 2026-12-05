/* Seção 4 · IA e médico · dono: agente da seção 4.
   Cena em 3 estações com peças 3D (midia/s4-cartao, s4-vidro, s4-cracha, s4-pilha): 3 cópias dos cartões saem com
   200 ms de intervalo, entram no vidro, giram de leve, saem alinhadas e pousam na pilha sob o crachá (cerca de 2 s).
   A luz faz o gesto do mundo uma vez. No quadro final, dois cartões ficam parados dentro do vidro.
   Dispara uma vez por visita, com 50% da cena na tela. Sem movimento: quadro final de imediato, sem "Repetir".
   Estado em .s4-cena[data-estado]: "inicio", "voando" ou "final". Só transform e opacity se movem. */
RP.secao(4, (raiz) => {
  "use strict";
  const $ = (s, el = raiz) => el.querySelector(s);
  const $$ = (s, el = raiz) => [...el.querySelectorAll(s)];
  const cena = $("[data-s4-cena]");
  if (!cena) return;
  const originais = $$("[data-s4-original]", cena);
  const copias = $$("[data-s4-voo] .s4-copia", cena);
  const pouso = $("[data-s4-pouso]", cena);
  const luz = $("[data-s4-luz]", cena);
  const vidro = $(".s4-vidro-tras", cena);
  const btn = $("[data-s4-repetir]");

  const APOIO = {
    cabelo: "Você conta como está o seu cabelo. O médico lê tudo e decide.",
    vida: "Você responde com sigilo. O médico lê tudo e decide.",
    sono: "Você conta como tem dormido e como anda a cabeça. O médico lê tudo e decide.",
    energia: "Você conta como anda a sua energia. O médico lê tudo e decide.",
    peso: "Você conta o que mudou. O médico lê tudo e decide.",
  };

  /* ---------- Mundo e linha: rótulo, linha de apoio, ícone do 1º cartão, selo ---------- */
  function pintarMundo() {
    const m = RP.mundo();
    const f = RP.MUNDOS[m] || RP.MUNDOS.neutro;
    // Nome longo (Energia e hormônios) vira o nome curto, para o rótulo e os selos caberem numa linha
    $("[data-s4-mundo]").hidden = m === "neutro";
    $("[data-s4-mundo-nome]").textContent = m === "neutro" ? "" : (f.nome.length > 12 ? f.nomeCurto : f.nome);
    const apoio = $("[data-s4-apoio]");
    apoio.textContent = APOIO[m] || "";
    apoio.hidden = !APOIO[m];
    const uso = $("[data-s4-icone] use", cena);
    if (uso) uso.setAttribute("href", `#${f.icone}`);
    // Mundo "Em breve": só o selo pequeno ao lado do rótulo (esta seção não tem botão de avaliação)
    $("[data-s4-breve]").hidden = f.disponivel !== false;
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
  function final() { cancelar(); marcar("final"); }
  function inicio() { cancelar(); marcar("inicio"); }
  function botao() { if (btn) btn.hidden = RP.semMov(); }

  /* ---------- Geometria (coordenadas da cena) ---------- */
  function caixa(el) {
    const rc = cena.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { x: r.left - rc.left + r.width / 2, y: r.top - rc.top + r.height / 2, w: r.width, h: r.height };
  }
  const tf = (p) => `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) rotate(${(p.r || 0).toFixed(1)}deg) scale(${(p.s || 1).toFixed(3)}, ${((p.s || 1) * (p.a || 1)).toFixed(3)})`;

  /* Gesto da luz: um por mundo, sempre 2 s. A luz sobe de 40% para 100% e fica em 85%.
     Energia: a luz sobe em diagonal, como o sol nascendo. Peso: atravessa da esquerda ao centro em velocidade constante. */
  const GESTO = {
    cabelo: { q: ["translateX(-34%)", "translateX(-34%)", "translateX(10%)", "translateX(0)"] },
    vida: { q: ["scale(0.86)", "scale(0.86)", "scale(1.14)", "scale(1)"] },
    sono: { q: ["translate(-9%, 6%)", "translate(-7%, 5%)", "translate(5%, -3%)", "translate(0, 0)"] },
    energia: { q: ["translate(-6%, 22%) scale(0.9)", "translate(-5%, 18%) scale(0.92)", "translate(2%, -6%) scale(1.06)", "translate(0, 0) scale(1)"] },
    peso: { q: ["translateX(-40%)", "translateX(-32%)", "translateX(-16%)", "translateX(0)"], easing: "linear" },
  };
  function gestoLuz() {
    const g = GESTO[RP.mundo()];
    const base = parseFloat(getComputedStyle(luz).opacity) || 0.85;
    const op = [0.4, 0.4, Math.min(1, base + 0.15), base];
    const off = [0, 0.2, 0.6, 1];
    const quadros = op.map((o, i) => ({ ...(g ? { transform: g.q[i] } : {}), opacity: o, offset: off[i] }));
    return luz.animate(quadros, { duration: 2000, easing: (g && g.easing) || "ease-in-out" });
  }

  function tocar() {
    cancelar();
    if (RP.semMov() || !cena.animate) { final(); return; }
    marcar("voando");

    const t = caixa(vidro);
    const vertical = t.h > t.w;
    const comp = vertical ? t.h : t.w;
    const esp = vertical ? t.w : t.h;
    const ao = (d, lado) => (vertical ? { x: t.x + lado, y: t.y + d } : { x: t.x + d, y: t.y + lado });
    const p = caixa(pouso);

    copias.forEach((c, i) => {
      const o = originais[i];
      const w0 = o.offsetWidth, h0 = o.offsetHeight;
      c.style.width = `${w0}px`;
      c.style.height = `${h0}px`;
      c.style.marginLeft = `${-w0 / 2}px`;
      c.style.marginTop = `${-h0 / 2}px`;
      const oc = caixa(o);
      const rO = parseFloat(getComputedStyle(o).getPropertyValue("--r")) || 0;
      const sIn = Math.min(0.9, (esp * 0.4) / h0);
      const lado = (i - 1) * esp * 0.08;
      const ent = ao(-comp * 0.3, lado);
      const meio = ao(0, lado * 0.5);
      const sai = ao(comp * 0.3, 0);
      const sP = p.w / w0;
      const acima = vertical ? { x: p.x, y: p.y - p.h * 1.6 } : { x: p.x - p.w * 0.3, y: p.y - p.h * 1.6 };
      const a = c.animate([
        { transform: tf({ ...oc, r: rO, s: 1 }), opacity: 0, offset: 0 },
        { transform: tf({ ...oc, r: rO, s: 1 }), opacity: 1, offset: 0.06 },
        { transform: tf({ ...ent, r: -8, s: sIn }), opacity: 1, offset: 0.24 },
        { transform: tf({ ...meio, r: 6, s: sIn }), opacity: 1, offset: 0.48 },
        { transform: tf({ ...sai, r: 0, s: sIn }), opacity: 1, offset: 0.7 },
        { transform: tf({ ...acima, r: 0, s: sP }), opacity: 1, offset: 0.86 },
        { transform: tf({ x: p.x, y: p.y, r: 0, s: sP, a: 0.45 }), opacity: 1, offset: 0.96 },
        { transform: tf({ x: p.x, y: p.y, r: 0, s: sP, a: 0.45 }), opacity: 0, offset: 1 },
      ], { duration: 1600, delay: i * 200, easing: "cubic-bezier(0.45, 0, 0.25, 1)", fill: "backwards" });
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
