/* Seção 2 · Tratamentos · dono: agente da seção 2.
   Clique, Enter ou Espaço num painel disponível escolhe o mundo da página inteira (RP.escolherMundo).
   Cursor e foco só espiam (a cápsula abre em capsulas-3d.js). "Em breve" abre um aviso e não muda nada.
   A seção também reage quando o mundo é escolhido em outro lugar (evento redepill:mundo). */
RP.secao(2, (raiz) => {
  "use strict";
  const $ = (s, el = raiz) => el.querySelector(s);
  const $$ = (s, el = raiz) => [...el.querySelectorAll(s)];
  const lista = $(".paineis");
  const itens = $$(".s2-item");
  const paineis = $$(".painel[data-mundo-id]");
  const breves = $$(".painel[data-breve]");
  const todos = $("[data-s2-todos]");
  const DISPONIVEIS = paineis.map((p) => p.dataset.mundoId);
  let atual = null;

  /* ---------- Mostrar o mundo escolhido ---------- */
  function aplicar(mundo, animar) {
    const escolhido = DISPONIVEIS.includes(mundo) ? mundo : null;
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
      fecharAvisos(false);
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

  /* ---------- Em breve: só um aviso ---------- */
  function avisoDe(b) { return document.getElementById(b.getAttribute("aria-controls")); }
  function fecharAvisos(devolverFoco, excecao) {
    for (const b of breves) {
      if (b === excecao || b.getAttribute("aria-expanded") !== "true") continue;
      b.setAttribute("aria-expanded", "false");
      avisoDe(b).hidden = true;
      if (devolverFoco) b.focus({ preventScroll: true });
    }
  }
  for (const b of breves) {
    const aviso = avisoDe(b);
    b.addEventListener("click", () => {
      const abrir = b.getAttribute("aria-expanded") !== "true";
      fecharAvisos(false, b);
      b.setAttribute("aria-expanded", String(abrir));
      aviso.hidden = !abrir;
    });
    $("[data-s2-fechar]", aviso).addEventListener("click", () => fecharAvisos(true));
    $("[data-s2-ver]", aviso).addEventListener("click", () => {
      fecharAvisos(false);
      const alvo = $(`.painel[data-mundo-id="${atual || DISPONIVEIS[0]}"]`);
      alvo.focus({ preventScroll: true });
    });
    aviso.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.preventDefault(); fecharAvisos(true); } });
    b.addEventListener("keydown", (e) => { if (e.key === "Escape" && b.getAttribute("aria-expanded") === "true") { e.preventDefault(); fecharAvisos(true); } });
  }
  document.addEventListener("pointerdown", (e) => {
    if (e.target.closest("#s2 .s2-breve")) return;
    fecharAvisos(false);
  });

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
