/* Seção 2 · Tratamentos · dono: agente da seção 2.
   Clique, Enter ou Espaço num painel escolhe o mundo da página inteira (RP.escolherMundo), inclusive os "Em breve".
   Cursor e foco só espiam (a cápsula abre em capsulas-3d.js).
   "Em breve" vem da ficha (RP.MUNDOS[id].disponivel), nunca do nome: o painel ganha .s2-breve e o selo;
   o botão com data-cta="avaliar" é trocado pela fundação ("Ver cuidados disponíveis").
   A seção também reage quando o mundo é escolhido em outro lugar (evento redepill:mundo). */
RP.secao(2, (raiz) => {
  "use strict";
  const $ = (s, el = raiz) => el.querySelector(s);
  const $$ = (s, el = raiz) => [...el.querySelectorAll(s)];
  const lista = $(".paineis");
  const itens = $$(".s2-item");
  const paineis = $$(".painel[data-mundo-id]");
  const todos = $("[data-s2-todos]");
  const IDS = paineis.map((p) => p.dataset.mundoId);
  let atual = null;

  /* ---------- Em breve: vem da ficha do mundo ---------- */
  for (const li of itens) {
    const ficha = RP.MUNDOS[li.dataset.item];
    const breve = Boolean(ficha && ficha.disponivel === false);
    li.classList.toggle("s2-breve", breve);
    // Mundo que abriu: o selo sai sozinho
    if (!breve) for (const s of $$(".selo-breve", li)) s.remove();
  }

  /* ---------- Mostrar o mundo escolhido ---------- */
  function aplicar(mundo, animar) {
    const escolhido = IDS.includes(mundo) ? mundo : null;
    const mudou = escolhido !== atual;
    atual = escolhido;
    for (const p of paineis) p.setAttribute("aria-pressed", String(p.dataset.mundoId === escolhido));
    for (const li of itens) {
      const e = li.dataset.item === escolhido;
      li.classList.toggle("escolhido", e);
      const q = $(".s2-quadro", li);
      if (q) q.hidden = !e;
    }
    lista.classList.toggle("tem-escolha", Boolean(escolhido));
    todos.hidden = !escolhido;
    // O quadro acabou de aparecer: a fundação ajusta o texto do botão principal
    if (typeof RP.atualizarCta === "function") RP.atualizarCta(raiz);
    if (escolhido && mudou && animar && !RP.semMov()) {
      const li = $(`.s2-item[data-item="${escolhido}"]`);
      li.classList.remove("s2-entrando");
      void li.offsetWidth;
      li.classList.add("s2-entrando");
      setTimeout(() => li.classList.remove("s2-entrando"), 1100);
    }
  }

  /* ---------- Escolher: clique, Enter ou Espaço (o botão já transforma as teclas em clique) ---------- */
  for (const p of paineis) {
    p.addEventListener("click", () => {
      const id = p.dataset.mundoId;
      if (id === RP.mundo()) return;
      // A moldura anuncia a troca uma vez ("Página atualizada para ..."). A página não rola e o foco fica no botão.
      RP.escolherMundo(id, "s2");
    });
  }
  todos.addEventListener("click", () => {
    const antes = atual;
    RP.escolherMundo("neutro", "s2");
    // O botão some no neutro: o foco volta para o painel que estava escolhido
    const p = antes && $(`.painel[data-mundo-id="${antes}"]`);
    if (p) p.focus({ preventScroll: true });
  });
  addEventListener("redepill:mundo", (e) => aplicar(e.detail.mundo, true));

  /* ---------- Entrada: os painéis sobem em sequência, 60 ms entre eles ---------- */
  itens.forEach((li, i) => li.style.setProperty("--i", String(i)));
  const r = lista.getBoundingClientRect();
  const jaNaTela = r.top < innerHeight && r.bottom > 0;
  if (!RP.semMov() && !jaNaTela) {
    lista.classList.add("s2-espera");
    RP.aoVer(lista, () => lista.classList.remove("s2-espera"), { uma: true, limiar: 0.15 });
  }

  aplicar(RP.mundo(), false);
});
