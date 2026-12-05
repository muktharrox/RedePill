/* RedePill · Conceito do site · moldura da página de aprovação e sistema de temas
   Dono: Fundação. Agentes de seção NÃO editam este arquivo.
   Cria window.RP (contrato, item 4). Cada seção se registra em secoes/sN.js com RP.secao(N, fn).

   Onde cada seção define o que aparece na sua prancha (tudo em secoes/sN.html):
     - data-funcao="..."      frase curta embaixo do nome da seção
     - data-instrucao="..."   o que fazer no palco ("Toque num atalho.")
     - <div class="prancha-notas"> com os blocos data-notas="mudou" e data-notas="nao-verificado"
   O nome da seção e as legendas das duas imagens ficam aqui, na lista SECOES. */
(() => {
  "use strict";

  const CHAVE = "rp-conceito-v1";       // preferências da página de aprovação (localStorage)
  const CHAVE_MUNDO = "rp-sel";         // mundo escolhido, só na aba (sessionStorage), com código neutro
  const CHAVE_LINHA = "rp-linha";       // linha escolhida na porta, só na aba (a linha pode ir; o mundo não)
  const raiz = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const limitar = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- Fichas dos mundos ---------- */
  const MUNDOS = Object.freeze({
    neutro: { id: "neutro", codigo: "m0", nome: "Todos os cuidados", nomeCurto: "Todos", icone: "i-m0", disponivel: true,
      cores: { mundo: "#2340FF", sobre: "#FFFFFF", clara: "#F2F4F7", escura: "#2340FF", luz: "#F2F4F7", botao: "#FFFFFF", botaoTexto: "#101114" } },
    cabelo: { id: "cabelo", codigo: "m1", nome: "Cabelo", nomeCurto: "Cabelo", icone: "i-m1", disponivel: true,
      cores: { mundo: "#2DBE60", sobre: "#101114", clara: "#9BE8B4", escura: "#157A3C", luz: "#2DBE60", botao: "#101114", botaoTexto: "#FFFFFF" } },
    vida: { id: "vida", codigo: "m2", nome: "Vida sexual", nomeCurto: "Vida", icone: "i-m2", disponivel: true,
      cores: { mundo: "#FF4D6D", sobre: "#101114", clara: "#FFB3C0", escura: "#C4223F", luz: "#FF4D6D", botao: "#101114", botaoTexto: "#FFFFFF" } },
    sono: { id: "sono", codigo: "m3", nome: "Sono e mente", nomeCurto: "Sono", icone: "i-m3", disponivel: true,
      cores: { mundo: "#5035C6", sobre: "#FFFFFF", clara: "#C4B5FF", escura: "#5B3FD6", luz: "#7A5CFF", botao: "#FFFFFF", botaoTexto: "#101114" } },
    // Energia e Peso tematizam como os outros, mas ainda não abrem avaliação (revisao/MUNDOS-ENERGIA-PESO.md).
    // Para abrir um deles, basta trocar disponivel para true. Nada no comportamento usa o nome do mundo.
    energia: { id: "energia", codigo: "m4", nome: "Energia e hormônios", nomeCurto: "Energia", icone: "i-m4", disponivel: false,
      cores: { mundo: "#FFB703", sobre: "#101114", clara: "#FFE7A3", escura: "#8A5A00", luz: "#FFB703", botao: "#101114", botaoTexto: "#FFFFFF" } },
    peso: { id: "peso", codigo: "m5", nome: "Peso", nomeCurto: "Peso", icone: "i-m5", disponivel: false,
      cores: { mundo: "#12B5A6", sobre: "#101114", clara: "#A8E9E2", escura: "#0B766C", luz: "#12B5A6", botao: "#101114", botaoTexto: "#FFFFFF" } },
  });
  const POR_CODIGO = Object.fromEntries(Object.values(MUNDOS).map((m) => [m.codigo, m.id]));
  const ESCOLHIVEIS = Object.keys(MUNDOS);                         // neutro e os 5 mundos
  const NA_TROCA = ESCOLHIVEIS.filter((id) => id !== "neutro");    // ordem da ficha: Cabelo, Vida, Sono, Energia, Peso
  const CTA_BREVE = "Ver cuidados disponíveis";

  /* ---------- Seções da página de aprovação ----------
     nome: título da prancha e do resumo. imgs: as duas imagens de avaliação (revisao/IMAGENS.md). */
  const SECOES = [
    { n: 1, nome: "Topo", imgs: [["Neutro, ninguém escolheu ainda", "Ele"], ["Mundo Cabelo escolhido", "Ela"]] },
    { n: 2, nome: "Tratamentos", imgs: [["Neutro, 5 painéis", "Ele"], ["Vida sexual escolhida, painel alargado", "Ela"]] },
    { n: 3, nome: "Como funciona", imgs: [["Mundo Cabelo", "Ele"], ["Mundo Sono e mente", "Ela"]] },
    { n: 4, nome: "IA e médico", imgs: [["Neutro", "Ele"], ["Mundo Vida sexual", "Ela"]] },
    { n: 5, nome: "Ele e Ela", imgs: [["Sempre neutra", "Computador"], ["Sempre neutra", "Celular", 1024, 1536]] },
    { n: 6, nome: "Preços", imgs: [["Mundo Cabelo", "Ele"], ["Mundo Sono e mente", "Ela"]] },
    { n: 7, nome: "Confiança", imgs: [["Mundo Cabelo", "Ele"], ["Mundo Vida sexual", "Ela"]] },
    { n: 8, nome: "Fechamento", imgs: [["Neutro, 5 cápsulas em leque", "Ele"], ["Mundo Sono e mente, uma cápsula", "Ela"]] },
  ];
  const presentes = SECOES.filter((s) => document.getElementById(`s${s.n}`));

  /* ---------- Preferências salvas ---------- */
  function carregar() {
    try {
      const d = JSON.parse(localStorage.getItem(CHAVE) || "{}");
      // A linha da aba (vinda da porta) vale sobre a preferência guardada
      let daAba = null;
      try { daAba = sessionStorage.getItem(CHAVE_LINHA); } catch (e) {}
      const linha = (daAba || d.linha || d.tema) === "ela" ? "ela" : "ele";
      return { linha, pausa: Boolean(d.pausa), secoes: d.secoes && typeof d.secoes === "object" ? d.secoes : {} };
    } catch (e) {
      return { linha: "ele", pausa: false, secoes: {} };
    }
  }
  const dados = carregar();
  function salvar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(dados)); return true; } catch (e) { return false; }
  }

  const mqReduz = matchMedia("(prefers-reduced-motion: reduce)");
  const semMov = () => mqReduz.matches || dados.pausa;
  const emitir = (nome, detail) => window.dispatchEvent(new CustomEvent(nome, { detail }));

  /* ---------- Aviso curto e anúncio para leitor de tela ---------- */
  const aviso = $("[data-aviso]");
  let avisoTimer = 0;
  function avisar(txt) {
    if (!aviso) return;
    aviso.textContent = txt;
    aviso.classList.add("mostra");
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(() => aviso.classList.remove("mostra"), 2600);
  }
  const anuncio = $("[data-anuncio]");
  let anuncioTimer = 0;
  function anunciar(txt) {
    if (!anuncio) return;
    anuncio.textContent = "";
    clearTimeout(anuncioTimer);
    anuncioTimer = setTimeout(() => { anuncio.textContent = txt; }, 60);
  }

  /* ---------- Medidas: seções pedem para remedir depois de resize, troca de tema e fontes ---------- */
  const medidores = [];
  function medirTudo() {
    for (const fn of medidores) { try { fn(); } catch (e) { console.error(e); } }
  }
  let medirPendente = false;
  function medirLogo() {
    if (medirPendente) return;
    medirPendente = true;
    requestAnimationFrame(() => { medirPendente = false; medirTudo(); });
  }

  /* ---------- Laços de animação (pausam fora da tela e sem movimento) ---------- */
  const lacos = [];
  let rafId = 0;
  const ioLaco = new IntersectionObserver((ents) => {
    for (const e of ents) for (const l of lacos) if (l.el === e.target) { l.vis = e.isIntersecting; if (!l.vis) l.ultimo = null; }
    garantirLaco();
  }, { rootMargin: "80px" });
  function laco(el, fn) { lacos.push({ el, fn, vis: false, ultimo: null }); ioLaco.observe(el); }
  function garantirLaco() {
    if (!rafId && !semMov() && lacos.some((l) => l.vis)) rafId = requestAnimationFrame(passo);
  }
  function passo(t) {
    rafId = 0;
    if (semMov()) return;
    let algum = false;
    for (const l of lacos) if (l.vis) {
      const dt = l.ultimo == null ? 16 : Math.min(64, t - l.ultimo);
      l.ultimo = t;
      l.fn(t, dt);
      algum = true;
    }
    if (algum) rafId = requestAnimationFrame(passo);
  }

  /* ---------- Cápsula viva: o laço do Flow do mundo escolhido (Topo e Fechamento), 29/11/2026 ----------
     capsulaViva(nome, alvo, hospedeiro): hospedeiro(m) devolve o .viva do mundo m (com o pôster dentro) ou null.
     - Só no computador (cursor fino, 901 px ou mais), com movimento ligado e sem economia de dados.
     - Só depois da carga da página e só com a seção na tela: nenhum vídeo na carga, nenhum no celular.
     - Um laço por seção: trocar de mundo tira o vídeo anterior. Pausa fora da tela e com a aba em segundo plano. */
  const mqVivaPc = matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine)");
  const vivas = [];
  let vivaLiberada = document.readyState === "complete";
  if (!vivaLiberada) addEventListener("load", () => setTimeout(() => { vivaLiberada = true; vivas.forEach((v) => v.atualizar()); }, 600), { once: true });
  function capsulaViva(nome, alvo, hospedeiro) {
    const st = { video: null, el: null, mundo: null, vis: false, pedidos: [] };
    const economia = () => Boolean(navigator.connection && navigator.connection.saveData);
    const pode = () => vivaLiberada && mqVivaPc.matches && !semMov() && !economia();
    function tirar() {
      if (st.el) st.el.classList.remove("viva-on");
      if (st.video) { st.video.pause(); st.video.removeAttribute("src"); try { st.video.load(); } catch (e) {} st.video.remove(); }
      st.video = null; st.el = null; st.mundo = null;
    }
    function tocar() {
      if (!st.video) return;
      if (st.vis && !document.hidden) { const p = st.video.play(); if (p && p.catch) p.catch(() => {}); }
      else st.video.pause();
    }
    function atualizar() {
      const m = raiz.dataset.mundo || "neutro";
      const ficha = MUNDOS[m];
      const el = m !== "neutro" && ficha ? hospedeiro(m) : null;
      if (!el || !pode()) { tirar(); return; }
      if (st.mundo !== m || st.el !== el) {
        tirar();
        if (!st.vis) return; // só pede o vídeo com a seção na tela
        const v = document.createElement("video");
        v.className = "viva-video";
        v.muted = true; v.loop = true; v.playsInline = true; v.preload = "auto"; v.disablePictureInPicture = true;
        v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("loop", "");
        v.setAttribute("aria-hidden", "true"); v.setAttribute("tabindex", "-1");
        v.poster = `midia/flow/laco-${ficha.codigo}.jpg`;
        v.addEventListener("playing", () => { if (st.video === v) el.classList.add("viva-on"); });
        v.addEventListener("error", () => { if (st.video === v) tirar(); });
        v.src = `midia/flow/laco-${ficha.codigo}.mp4`;
        st.pedidos.push(v.getAttribute("src"));
        el.append(v);
        st.video = v; st.el = el; st.mundo = m;
      }
      tocar();
    }
    new IntersectionObserver((ents) => {
      for (const e of ents) st.vis = e.isIntersecting;
      if (st.vis && !st.video) atualizar(); else tocar();
    }).observe(alvo);
    const api = {
      nome, atualizar,
      estado: () => ({ secao: nome, mundo: st.mundo, src: st.video ? st.video.getAttribute("src") : null,
        tocando: Boolean(st.video && !st.video.paused), pronta: Boolean(st.el && st.el.classList.contains("viva-on")),
        tamanho: st.video ? `${st.video.videoWidth}x${st.video.videoHeight}` : null, pedidos: st.pedidos.slice() }),
    };
    vivas.push(api);
    return api;
  }
  window.addEventListener("redepill:mundo", () => vivas.forEach((v) => v.atualizar()));
  window.addEventListener("redepill:movimento", () => vivas.forEach((v) => v.atualizar()));
  document.addEventListener("visibilitychange", () => vivas.forEach((v) => v.atualizar()));
  mqReduz.addEventListener("change", () => vivas.forEach((v) => v.atualizar()));
  mqVivaPc.addEventListener("change", () => vivas.forEach((v) => v.atualizar()));

  /* ---------- aoVer: chama fn quando o elemento entra na tela ---------- */
  function aoVer(el, fn, opcoes = {}) {
    if (!el) return () => {};
    const io = new IntersectionObserver((ents) => {
      for (const e of ents) {
        if (!e.isIntersecting) continue;
        fn(el, e);
        if (opcoes.uma) io.disconnect();
      }
    }, { rootMargin: opcoes.margem || "0px", threshold: opcoes.limiar ?? 0 });
    io.observe(el);
    return () => io.disconnect();
  }

  /* ---------- Mundo ---------- */
  function mundoSalvo() {
    try { return POR_CODIGO[sessionStorage.getItem(CHAVE_MUNDO)] || "neutro"; } catch (e) { return "neutro"; }
  }
  function pintarPilulas() {
    const m = MUNDOS[raiz.dataset.mundo] || MUNDOS.neutro;
    const neutro = m.id === "neutro";
    $$(".pilula-mundo").forEach((b) => {
      if (b.tagName === "BUTTON") b.type = "button";
      b.setAttribute("aria-haspopup", "dialog");
      if (!b.hasAttribute("aria-expanded")) b.setAttribute("aria-expanded", "false");
      b.innerHTML = `<svg class="ic" aria-hidden="true"><use href="#${m.icone}"/></svg>` +
        `<span class="sr">Cuidado: </span>` +
        `<span class="pm-nome"><span class="pm-longo">${esc(m.nome)}</span>${neutro ? "" : `<span class="pm-curto" aria-hidden="true">${esc(m.nomeCurto)}</span>`}</span>` +
        (m.disponivel ? "" : `<span class="selo-breve selo-breve-p"><span class="sr">, </span>Em breve</span>`) +
        (neutro ? `<span class="sr">. Escolher um cuidado</span><span class="pm-seta" aria-hidden="true"></span>` : `<span class="pm-trocar"><span aria-hidden="true">· </span>Trocar</span>`);
    });
    if (trocaEl) $$(".troca-item[data-troca]", trocaEl).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.troca === m.id)));
  }
  /* ---------- Disponível ou "Em breve" ---------- */
  const disponivel = () => (MUNDOS[raiz.dataset.mundo] || MUNDOS.neutro).disponivel !== false;
  function aplicarDisponivel() { raiz.dataset.disponivel = disponivel() ? "sim" : "nao"; }

  /* Botão principal (data-cta="avaliar"): com mundo "Em breve", diz "Ver cuidados disponíveis" e abre a troca.
     Troca só o texto: usa <span data-cta-texto> se houver; senão, embrulha o maior texto solto do botão num. */
  function alvoTextoCta(b) {
    let t = b.querySelector("[data-cta-texto]");
    if (t) return t;
    if (!b.children.length) return b;
    const soltos = [...b.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim());
    if (!soltos.length) return null;
    const maior = soltos.reduce((a, n) => (n.textContent.trim().length > a.textContent.trim().length ? n : a));
    t = document.createElement("span");
    t.setAttribute("data-cta-texto", "");
    maior.replaceWith(t);
    t.append(maior);
    return t;
  }
  function atualizarCta(onde = document) {
    if (!onde || !onde.querySelectorAll) return;
    const ok = disponivel();
    const lista = [...onde.querySelectorAll('[data-cta="avaliar"]')];
    if (onde.matches && onde.matches('[data-cta="avaliar"]')) lista.unshift(onde);
    for (const b of lista) {
      const t = alvoTextoCta(b);
      if (!t) continue;
      if (!ok) {
        if (!t.hasAttribute("data-cta-original")) t.setAttribute("data-cta-original", t.textContent);
        if (t.textContent !== CTA_BREVE) t.textContent = CTA_BREVE;
        b.setAttribute("aria-haspopup", "dialog");
        b.setAttribute("data-cta-estado", "breve");
      } else {
        if (t.hasAttribute("data-cta-original")) { t.textContent = t.getAttribute("data-cta-original"); t.removeAttribute("data-cta-original"); }
        if (b.getAttribute("data-cta-estado") === "breve") { b.removeAttribute("aria-haspopup"); b.removeAttribute("aria-expanded"); b.removeAttribute("aria-controls"); }
        b.removeAttribute("data-cta-estado");
      }
    }
  }
  // Clique no botão principal com mundo "Em breve": abre a troca e não deixa o clique seguir (nem link, nem aviso de exemplo)
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest('[data-cta="avaliar"]');
    if (!b || disponivel()) return;
    e.preventDefault();
    e.stopPropagation();
    abrirTroca(b);
  }, true);
  // Botões criados depois pelas seções também são ajustados
  if (window.MutationObserver) new MutationObserver((muts) => {
    for (const mu of muts) for (const n of mu.addedNodes) {
      if (n.nodeType !== 1) continue;
      if ((n.matches && n.matches('[data-cta="avaliar"]')) || (n.querySelector && n.querySelector('[data-cta="avaliar"]'))) atualizarCta(n);
    }
  }).observe(raiz, { childList: true, subtree: true });

  function escolherMundo(id, origem = "api") {
    if (!ESCOLHIVEIS.includes(id)) return false;
    const anterior = raiz.dataset.mundo || "neutro";
    if (id === anterior) return true;
    raiz.dataset.mundo = id;
    aplicarDisponivel();
    atualizarCta(document);
    try {
      if (id === "neutro") sessionStorage.removeItem(CHAVE_MUNDO);
      else sessionStorage.setItem(CHAVE_MUNDO, MUNDOS[id].codigo);
    } catch (e) {}
    pintarPilulas();
    anunciar(id === "neutro" ? "Página atualizada para todos os cuidados."
      : `Página atualizada para ${MUNDOS[id].nome}.${MUNDOS[id].disponivel ? "" : " Este cuidado abre em breve."}`);
    emitir("redepill:mundo", { mundo: id, anterior, origem });
    medirLogo();
    return true;
  }

  /* ---------- Linha (Ele / Ela) ---------- */
  function aplicarLinha(l) {
    raiz.dataset.linha = l;
    $$("[data-linha-btn]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.linhaBtn === l)));
    $$(".etiqueta-linha").forEach((e) => { e.textContent = l === "ela" ? "RedePill · Ela" : "RedePill · Ele"; });
  }
  function escolherLinha(l) {
    if (l !== "ele" && l !== "ela") return false;
    if (l === raiz.dataset.linha) return true;
    aplicarLinha(l);
    dados.linha = l;
    salvar();
    try { sessionStorage.setItem(CHAVE_LINHA, l); } catch (e) {}
    // Troca imediata, sem animação de tela
    emitir("redepill:linha", { linha: l });
    medirLogo();
    return true;
  }

  /* ---------- Lista de troca de mundo ---------- */
  let trocaEl = null, trocaAncora = null;
  function criarTroca() {
    trocaEl = document.createElement("div");
    trocaEl.className = "troca";
    trocaEl.id = "troca-mundo";
    trocaEl.hidden = true;
    trocaEl.setAttribute("role", "dialog");
    trocaEl.setAttribute("aria-labelledby", "troca-t");
    // Os 5 mundos são escolhíveis; os que ainda não abrem levam o selo "Em breve"
    const item = (m) => `<li><button type="button" class="troca-item" data-troca="${m.id}" aria-pressed="false" style="--c:${m.cores.escura}"><svg class="ic" aria-hidden="true"><use href="#${m.icone}"/></svg><span>${esc(m.nome)}</span>${m.disponivel ? "" : `<span class="selo-breve"><span class="sr">, </span>Em breve</span>`}</button></li>`;
    trocaEl.innerHTML = `<p class="troca-t" id="troca-t">Escolha um cuidado</p>
      <ul class="troca-lista">
        ${NA_TROCA.map((id) => item(MUNDOS[id])).join("")}
        <li class="troca-todos"><button type="button" class="troca-item" data-troca="neutro" aria-pressed="false" style="--c:#101114"><svg class="ic" aria-hidden="true"><use href="#i-m0"/></svg><span>Ver todos os cuidados</span></button></li>
      </ul>`;
    document.body.append(trocaEl);
    trocaEl.addEventListener("click", (e) => {
      const b = e.target.closest(".troca-item");
      if (!b) return;
      escolherMundo(b.dataset.troca, "troca");
      fecharTroca(true);
    });
    trocaEl.addEventListener("keydown", (e) => {
      const itens = $$(".troca-item", trocaEl);
      const i = itens.indexOf(document.activeElement);
      if (e.key === "Escape") { e.preventDefault(); fecharTroca(true); }
      else if (e.key === "ArrowDown") { e.preventDefault(); itens[(i + 1) % itens.length].focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); itens[(i - 1 + itens.length) % itens.length].focus(); }
      else if (e.key === "Home") { e.preventDefault(); itens[0].focus(); }
      else if (e.key === "End") { e.preventDefault(); itens[itens.length - 1].focus(); }
      else if (e.key === "Tab") {
        // Tab mantém o foco dentro da lista enquanto ela está aberta
        e.preventDefault();
        itens[(i + (e.shiftKey ? -1 : 1) + itens.length) % itens.length].focus();
      }
    });
    pintarPilulas();
  }
  function posicionarTroca() {
    if (!trocaEl || trocaEl.hidden || !trocaAncora) return;
    const r = trocaAncora.getBoundingClientRect();
    const w = trocaEl.offsetWidth, h = trocaEl.offsetHeight;
    const x = limitar(r.left, 16, Math.max(16, innerWidth - w - 16));
    let y = r.bottom + 8;
    if (y + h > innerHeight - 8 && r.top - h - 8 > 8) y = r.top - h - 8;
    trocaEl.style.left = `${Math.round(x)}px`;
    trocaEl.style.top = `${Math.round(y)}px`;
  }
  function abrirTroca(ancora) {
    if (!trocaEl) criarTroca();
    if (!trocaEl.hidden && trocaAncora === ancora) { fecharTroca(true); return; }
    if (!trocaEl.hidden) fecharTroca(false);
    trocaAncora = ancora || $(".cab-mundo");
    trocaEl.hidden = false;
    trocaAncora.setAttribute("aria-expanded", "true");
    trocaAncora.setAttribute("aria-controls", "troca-mundo");
    posicionarTroca();
    const atual = $(`.troca-item[data-troca="${raiz.dataset.mundo || "neutro"}"]`, trocaEl) || $(".troca-item", trocaEl);
    atual.focus({ preventScroll: true });
  }
  function fecharTroca(devolverFoco = true) {
    if (!trocaEl || trocaEl.hidden) return;
    trocaEl.hidden = true;
    const a = trocaAncora;
    trocaAncora = null;
    if (a) { a.setAttribute("aria-expanded", "false"); if (devolverFoco) a.focus({ preventScroll: true }); }
  }
  document.addEventListener("pointerdown", (e) => {
    if (!trocaEl || trocaEl.hidden) return;
    if (trocaEl.contains(e.target) || (trocaAncora && trocaAncora.contains(e.target))) return;
    fecharTroca(false);
  });
  addEventListener("scroll", () => { if (trocaEl && !trocaEl.hidden) requestAnimationFrame(posicionarTroca); }, { passive: true });

  /* ---------- Montagem das pranchas ---------- */
  // Página de aprovação (index.html, teste-sN.html) ou visão sem moldura (site.html, porta.html)
  const comMoldura = !!$("[data-indice]");
  function montarPranchas() {
    if (!comMoldura) return;
    for (const s of presentes) {
      const sec = $(`#s${s.n}`);
      const palco = $(".palco", sec);
      const notas = $(".prancha-notas", sec);
      const funcao = sec.dataset.funcao || "";
      const instr = sec.dataset.instrucao || "";
      sec.setAttribute("aria-labelledby", `s${s.n}-t`);
      const quadros = s.imgs.map(([estado, linha, w = 1536, h = 1024], i) => {
        const letra = i === 0 ? "A" : "B";
        const src = `revisao/secao-${s.n}/avaliacao-${letra}.png`;   // original, para Ampliar
        const leve = `midia/aval/s${s.n}-${letra.toLowerCase()}.webp`;  // cópia leve para a prancha
        const lw = Math.min(1100, w), lh = Math.round(h * lw / w);
        const ar = (w / h).toFixed(3);
        const legenda = `${estado} · ${linha}`;
        return `<figure class="quadro${w < h ? " quadro-retrato" : ""}" style="--ar:${ar}">
            <div class="quadro-moldura">
              <img src="${leve}" width="${lw}" height="${lh}" loading="lazy" decoding="async" alt="Proposta para ${esc(s.nome)}, imagem ${letra}: ${esc(estado)}, ${esc(linha)}.">
              <button type="button" class="btn-ampliar" data-ampliar="${src}" data-w="${w}" data-h="${h}" data-nome="${esc(s.nome)}, imagem ${letra}"><svg class="ic" aria-hidden="true"><use href="#i-ampliar"/></svg>Ampliar<span class="sr">: ${esc(s.nome)}, imagem ${letra}</span></button>
            </div>
            <figcaption><span class="quadro-letra" aria-hidden="true">${letra}</span><span>${esc(legenda)}</span></figcaption>
          </figure>`;
      }).join("");
      const dentro = document.createElement("div");
      dentro.className = "prancha-in";
      dentro.innerHTML = `
        <header class="prancha-cab">
          <span class="prancha-num" aria-hidden="true">${s.n}</span>
          <div>
            <h2 id="s${s.n}-t"><span class="sr">Seção ${s.n}: </span>${esc(s.nome)}</h2>
            ${funcao ? `<p class="funcao">${esc(funcao)}</p>` : ""}
          </div>
          <span class="selo" data-selo>Sem resposta</span>
        </header>
        <div class="quadros">${quadros}</div>
        <div class="ao-vivo">
          <div class="ao-vivo-cab"><h3>Ao vivo</h3>${instr ? `<p class="instrucao">${esc(instr)}</p>` : ""}</div>
        </div>
        <div class="prancha-pe">
          <div class="prancha-pe-notas"></div>
          <div class="aprovacao" data-aprovacao="${s.n}">
            <h3>Sua decisão</h3>
            <div class="decisao" role="group" aria-label="Decisão sobre ${esc(s.nome)}">
              <button type="button" data-estado="aprovado" aria-pressed="false"><svg class="ic" aria-hidden="true"><use href="#i-check"/></svg>Aprovar</button>
              <button type="button" data-estado="ajustar" aria-pressed="false"><svg class="ic" aria-hidden="true"><use href="#i-check"/></svg>Ajustar</button>
            </div>
            <label for="nota-${s.n}">O que você quer conversar ou mudar aqui?</label>
            <textarea id="nota-${s.n}" rows="3" data-nota></textarea>
            <p class="salvo" data-salvo aria-live="polite"></p>
          </div>
        </div>`;
      sec.prepend(dentro);
      if (palco) $(".ao-vivo", dentro).append(palco);
      if (notas) $(".prancha-pe-notas", dentro).replaceWith(notas);
    }
    $("[data-indice]").innerHTML = presentes.map((s) =>
      `<li><a href="#s${s.n}"><span class="indice-n">${s.n}</span><span>${esc(s.nome)}</span><span class="indice-estado" data-indice-estado="${s.n}">Sem resposta</span></a></li>`).join("");
    const pular = $(".pular");
    if (pular && presentes.length) pular.setAttribute("href", `#s${presentes[0].n}`);
  }

  /* ---------- Aprovação, contador e resumo ---------- */
  const ROTULO = { aprovado: "Aprovada", ajustar: "Ajustar" };
  const estadoDe = (n) => Object.assign({ estado: null, nota: "" }, dados.secoes[n] || {});
  function definir(n, patch) {
    dados.secoes[n] = Object.assign(estadoDe(n), patch);
    const ok = salvar();
    atualizarTudo();
    return ok;
  }
  function textoResumo() {
    const linhas = ['Conceito RedePill, "Mundos em cápsula"'];
    for (const s of SECOES) {
      const e = estadoDe(s.n);
      const est = e.estado === "aprovado" ? "aprovado" : e.estado === "ajustar" ? "ajustar" : "sem resposta";
      const nota = (e.nota || "").trim().replace(/\s+/g, " ");
      linhas.push(`${s.n} ${s.nome}: ${est}${nota ? ". " + nota : ""}`);
    }
    return linhas.join("\n");
  }
  function atualizarTudo() {
    if (!comMoldura) return;
    let aprovadas = 0;
    for (const s of SECOES) {
      const e = estadoDe(s.n);
      if (e.estado === "aprovado") aprovadas++;
      const sec = $(`#s${s.n}`);
      if (!sec) continue;
      const selo = $("[data-selo]", sec);
      selo.textContent = ROTULO[e.estado] || "Sem resposta";
      selo.dataset.estado = e.estado || "";
      $$(".decisao button", sec).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.estado === e.estado)));
      const ta = $("[data-nota]", sec);
      if (document.activeElement !== ta && ta.value !== (e.nota || "")) ta.value = e.nota || "";
      const ie = $(`[data-indice-estado="${s.n}"]`);
      ie.textContent = ROTULO[e.estado] || "Sem resposta";
      ie.dataset.estado = e.estado || "";
    }
    $("[data-contador]").textContent = String(aprovadas);
    $("[data-resumo]").innerHTML = SECOES.map((s) => {
      const e = estadoDe(s.n);
      const nome = document.getElementById(`s${s.n}`) ? `<a href="#s${s.n}">${esc(s.nome)}</a>` : esc(s.nome);
      return `<li><span class="rs-n">${s.n}</span><span class="rs-nome">${nome}</span><span class="selo" data-estado="${e.estado || ""}">${ROTULO[e.estado] || "Sem resposta"}</span><span class="rs-nota">${esc((e.nota || "").trim())}</span></li>`;
    }).join("");
    $("[data-resumo-texto]").textContent = textoResumo();
  }
  function ligarAprovacao() {
    if (!comMoldura) return;
    for (const s of presentes) {
      const sec = $(`#s${s.n}`);
      const salvo = $("[data-salvo]", sec);
      $$(".decisao button", sec).forEach((b) => b.addEventListener("click", () => {
        const atual = estadoDe(s.n).estado;
        const novo = atual === b.dataset.estado ? null : b.dataset.estado;
        const ok = definir(s.n, { estado: novo });
        salvo.textContent = ok ? (novo ? "Salvo: " + (novo === "aprovado" ? "aprovada." : "ajustar.") : "Resposta desfeita.") : "Não deu para salvar neste navegador.";
      }));
      const ta = $("[data-nota]", sec);
      let t = 0;
      ta.addEventListener("input", () => {
        clearTimeout(t);
        salvo.textContent = "";
        t = setTimeout(() => { const ok = definir(s.n, { nota: ta.value }); salvo.textContent = ok ? "Nota salva." : "Não deu para salvar neste navegador."; }, 350);
      });
      ta.addEventListener("blur", () => { clearTimeout(t); if (ta.value !== estadoDe(s.n).nota) definir(s.n, { nota: ta.value }); });
    }
  }

  async function copiarResumo(botao) {
    const t = textoResumo();
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(t); ok = true; }
    } catch (e) { ok = false; }
    if (!ok) {
      const ta = document.createElement("textarea");
      ta.value = t;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;";
      document.body.append(ta);
      ta.select();
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      ta.remove();
      if (botao) botao.focus();
    }
    window.__rpUltimaCopia = { ok, texto: t };
    avisar(ok ? "Resumo copiado. É só colar na conversa." : "Não deu para copiar. Abra o texto no fim da página.");
  }

  /* ---------- Pausar movimento ---------- */
  const btnPausa = $("[data-pausar]");
  function aplicarPausa(avisarMudanca) {
    raiz.classList.toggle("sem-movimento", dados.pausa);
    if (btnPausa) {
      btnPausa.setAttribute("aria-pressed", String(dados.pausa));
      const u = $("use", btnPausa);
      if (u) u.setAttribute("href", dados.pausa ? "#i-play" : "#i-pausa");
      btnPausa.title = dados.pausa ? "Movimento pausado. Toque para retomar." : "Pausar movimento";
    }
    garantirLaco();
    if (avisarMudanca) emitir("redepill:movimento", { pausado: semMov() });
  }

  // Animações CSS de laço param fora da tela
  const ioFora = new IntersectionObserver((ents) => {
    for (const e of ents) e.target.classList.toggle("fora-da-tela", !e.isIntersecting);
  });

  /* ---------- Visualizador (Ampliar) ---------- */
  const visor = $("#visor");
  const vPalco = $("[data-visor-palco]");
  const vCarregando = $("[data-visor-carregando]");
  const vZoom = $("[data-visor-zoom]");
  const vLegenda = $("[data-visor-legenda]");
  const vImg = document.createElement("img");
  vImg.alt = ""; vImg.draggable = false; vImg.decoding = "async";
  vImg.setAttribute("data-visor-img", "");
  if (vPalco) vPalco.prepend(vImg);
  let IW = 1536, IH = 1024;
  let vEsc = 1, vx = 0, vy = 0, vModo = "caber", gatilho = null;
  function vAplicar(suave) {
    vImg.style.transition = suave && !semMov() ? "transform 420ms cubic-bezier(0.16, 1, 0.3, 1)" : "none";
    vImg.style.transform = `translate(${vx.toFixed(1)}px, ${vy.toFixed(1)}px) scale(${vEsc})`;
  }
  function vLimitar() {
    const W = vPalco.clientWidth, H = vPalco.clientHeight, w = IW * vEsc, h = IH * vEsc;
    vx = w <= W ? (W - w) / 2 : limitar(vx, W - w, 0);
    vy = h <= H ? (H - h) / 2 : limitar(vy, H - h, 0);
  }
  function vCaber(suave) {
    vEsc = Math.min(vPalco.clientWidth / IW, vPalco.clientHeight / IH);
    vModo = "caber";
    vLimitar(); vAplicar(suave);
    vPalco.classList.remove("em-100");
    vZoom.textContent = "Ver em 100%";
    vZoom.setAttribute("aria-pressed", "false");
  }
  function vCem(px, py, suave) {
    if (px == null) { px = vPalco.clientWidth / 2; py = vPalco.clientHeight / 2; }
    const ix = (px - vx) / vEsc, iy = (py - vy) / vEsc;
    vEsc = 1; vx = px - ix; vy = py - iy;
    vModo = "100";
    vLimitar(); vAplicar(suave);
    vPalco.classList.add("em-100");
    vZoom.textContent = "Caber na tela";
    vZoom.setAttribute("aria-pressed", "true");
  }
  function abrirVisor(src, w, h, nome, botao) {
    gatilho = botao;
    IW = w; IH = h;
    vImg.width = w; vImg.height = h;
    vImg.style.width = `${w}px`; vImg.style.height = `${h}px`;
    vCarregando.hidden = false;
    vCarregando.textContent = "Carregando a imagem…";
    vImg.style.opacity = "0";
    vImg.alt = `${nome}, ampliada`;
    vLegenda.textContent = `${nome} · ${w} × ${h} px`;
    vImg.onload = () => { vCarregando.hidden = true; vImg.style.opacity = "1"; };
    vImg.onerror = () => { vCarregando.hidden = false; vCarregando.textContent = "Não deu para abrir a imagem."; };
    if (vImg.getAttribute("src") !== src) vImg.src = src; else if (vImg.complete) vImg.onload();
    visor.showModal();
    vCaber(false);
    $("[data-visor-fechar]").focus();
  }
  let arr = null;
  if (visor) {
  $("[data-visor-fechar]").addEventListener("click", () => visor.close());
  visor.addEventListener("close", () => { if (gatilho) gatilho.focus(); });
  vZoom.addEventListener("click", () => (vModo === "caber" ? vCem(null, null, true) : vCaber(true)));
  vPalco.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    arr = { x: e.clientX, y: e.clientY, vx, vy, moveu: false, id: e.pointerId };
    vPalco.setPointerCapture(e.pointerId);
  });
  vPalco.addEventListener("pointermove", (e) => {
    if (!arr || e.pointerId !== arr.id) return;
    const dx = e.clientX - arr.x, dy = e.clientY - arr.y;
    if (!arr.moveu && Math.hypot(dx, dy) > 5) { arr.moveu = true; vPalco.classList.add("arrastando"); }
    if (arr.moveu && vModo === "100") { vx = arr.vx + dx; vy = arr.vy + dy; vLimitar(); vAplicar(false); }
  });
  const fimArraste = (e) => {
    if (!arr || e.pointerId !== arr.id) return;
    vPalco.classList.remove("arrastando");
    if (!arr.moveu && e.type === "pointerup") {
      const r = vPalco.getBoundingClientRect();
      if (vModo === "caber") vCem(e.clientX - r.left, e.clientY - r.top, true); else vCaber(true);
    }
    arr = null;
  };
  vPalco.addEventListener("pointerup", fimArraste);
  vPalco.addEventListener("pointercancel", fimArraste);
  visor.addEventListener("keydown", (e) => {
    if (vModo !== "100") return;
    const passoV = 80, mapa = { ArrowLeft: [passoV, 0], ArrowRight: [-passoV, 0], ArrowUp: [0, passoV], ArrowDown: [0, -passoV] };
    if (mapa[e.key]) { e.preventDefault(); vx += mapa[e.key][0]; vy += mapa[e.key][1]; vLimitar(); vAplicar(true); }
  });
  }

  /* ---------- Cliques delegados (valem também para o que as seções criarem) ---------- */
  document.addEventListener("click", (e) => {
    const alvo = e.target.closest("[data-linha-btn], .pilula-mundo, [data-exemplo], [data-copiar], [data-ampliar]");
    if (!alvo) return;
    if (alvo.matches("[data-linha-btn]")) escolherLinha(alvo.dataset.linhaBtn);
    else if (alvo.matches(".pilula-mundo")) abrirTroca(alvo);
    else if (alvo.matches("[data-exemplo]")) {
      // data-exemplo="Texto próprio" troca a frase; vazio mantém a frase padrão
      avisar(alvo.dataset.exemplo.trim() || "Botão de exemplo. No site real, leva à avaliação.");
    }
    else if (alvo.matches("[data-copiar]")) copiarResumo(alvo);
    else if (alvo.matches("[data-ampliar]")) abrirVisor(alvo.dataset.ampliar, Number(alvo.dataset.w) || 1536, Number(alvo.dataset.h) || 1024, alvo.dataset.nome || "Imagem", alvo);
  });
  if (btnPausa) btnPausa.addEventListener("click", () => { dados.pausa = !dados.pausa; salvar(); aplicarPausa(true); avisar(dados.pausa ? "Movimento pausado." : "Movimento retomado."); });
  mqReduz.addEventListener("change", () => aplicarPausa(true));

  /* ---------- Altura do cabeçalho (muda entre uma e duas linhas) ---------- */
  const cab = $(".cabecalho");
  function medirCabecalho() { if (!cab) return; raiz.style.setProperty("--cab-altura", `${Math.round(cab.getBoundingClientRect().height)}px`); }
  if (window.ResizeObserver && cab) new ResizeObserver(medirCabecalho).observe(cab);

  /* ---------- Registro das seções ---------- */
  const registradas = new Map();
  let pronta = false;
  function rodarSecao(n, fn) {
    const el = document.getElementById(`s${n}`);
    if (!el) return;
    try { fn(el); } catch (e) { console.error(`Seção ${n}:`, e); }
  }
  function secao(n, fn) {
    if (registradas.has(n)) { console.error(`Seção ${n} registrada duas vezes.`); return; }
    registradas.set(n, fn);
    if (pronta) { rodarSecao(n, fn); medirLogo(); }
  }

  /* ---------- API pública ---------- */
  window.RP = Object.freeze({
    secao,
    mundo: () => raiz.dataset.mundo || "neutro",
    linha: () => raiz.dataset.linha || "ele",
    escolherMundo,
    escolherLinha,
    MUNDOS,
    disponivel,
    atualizarCta,
    semMov,
    aoVer,
    abrirTroca,
    fecharTroca,
    laco,
    capsulaViva,
    vivas: () => vivas.map((v) => v.estado()),
    aoMedir: (fn) => { medidores.push(fn); },
    avisar,
  });

  /* ---------- Início ---------- */
  montarPranchas();
  ligarAprovacao();
  aplicarLinha(dados.linha);
  raiz.dataset.mundo = mundoSalvo();
  aplicarDisponivel();
  pintarPilulas();
  atualizarCta(document);
  aplicarPausa(false);
  atualizarTudo();
  medirCabecalho();

  function iniciarSecoes() {
    pronta = true;
    for (const [n, fn] of registradas) rodarSecao(n, fn);
    atualizarCta(document);
    $$(".palco, .vitrine-mundos").forEach((el) => ioFora.observe(el));
    medirTudo();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { medirCabecalho(); medirTudo(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciarSecoes, { once: true });
  else iniciarSecoes();
  addEventListener("load", () => { medirCabecalho(); medirTudo(); });
  let rzT = 0;
  addEventListener("resize", () => {
    clearTimeout(rzT);
    rzT = setTimeout(() => { medirTudo(); posicionarTroca(); if (visor && visor.open) (vModo === "caber" ? vCaber(false) : (vLimitar(), vAplicar(false))); }, 120);
  });

  window.__rp = { textoResumo, SECOES };
})();
