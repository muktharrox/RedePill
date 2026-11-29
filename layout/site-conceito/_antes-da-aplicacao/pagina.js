/* RedePill · Conceito do site · interações
   Sem framework. Laços em requestAnimationFrame, pausados fora da tela e com movimento reduzido. */
(() => {
  "use strict";

  const CHAVE = "rp-conceito-v1";
  const raiz = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const limitar = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  const SECOES = [
    { n: 1, nome: "Topo", funcao: "Primeira tela: promessa, botão da avaliação e os 5 atalhos.", img: "01-topo.jpg",
      alt: "Quadro do topo: título à esquerda e, à direita, uma cápsula com sol e colinas sobre fundo azul, com o cartão dos 5 atalhos.",
      instr: "Toque num atalho.",
      mov: ["A cápsula flutua devagar e inclina seguindo o cursor.", "Tocar num atalho troca o mundo da cápsula e a cor do disco."],
      def: ["Faixa de confiança agrupada à esquerda.", "O cartão cobre parte do vidro."] },
    { n: 2, nome: "Tratamentos", funcao: "Os 5 cuidados, cada um como um mundo dentro da cápsula.", img: "02-tratamentos.jpg",
      alt: "Quadro dos tratamentos: cinco painéis coloridos, cada um com uma cápsula e o nome do cuidado embaixo.",
      instr: "Passe o cursor ou toque num painel.",
      mov: ["Ao passar o cursor, o painel sobe, a cápsula abre e luzes sobem do vão.", "Clique ou Enter mostra uma linha sobre o cuidado."],
      def: ["Dois rótulos quebram em duas linhas.", "O painel do meio subiu pouco."] },
    { n: 3, nome: "Como funciona", funcao: "Os 4 passos, da avaliação ao retorno mensal.", img: "03-como-funciona.jpg",
      alt: "Quadro do como funciona: quatro redomas de vidro ligadas por um tubo, sobre fundo lima, com os 4 passos embaixo.",
      instr: "Role a página ou arraste o controle.",
      mov: ["Uma cápsula anda pelo tubo conforme a página rola.", "Cada estação acende quando a cápsula chega nela."],
      def: ["A cápsula deitada no tubo é pequena e lembra um comprimido.", "O tubo não atravessa a página toda."] },
    { n: 4, nome: "IA e médico", funcao: "Deixa claro: a IA organiza, o médico decide.", img: "04-ia-medico.jpg",
      alt: "Quadro da IA e médico: cartões de respostas entram numa cápsula de vidro e saem empilhados até o crachá do médico.",
      instr: "Role até aqui ou toque em Repetir.",
      mov: ["Ao entrar na tela, os cartões atravessam a cápsula de vidro.", "Saem empilhados e seguem para o crachá do médico."],
      def: ["Cartões embolados dentro da cápsula.", "Texto do crachá pequeno."] },
    { n: 5, nome: "Ele e Ela", funcao: "Um site, dois temas. O alternador troca tudo.", img: "05-ele-ela.jpg",
      alt: "Quadro Ele e Ela: metade azul com um homem e o título em caixa alta, metade creme com uma mulher e o título em ameixa.",
      instr: "Toque em Ele ou Ela.",
      mov: ["O alternador troca as cores do site inteiro.", "Uma cortina cobre a troca, em menos de um segundo."],
      def: ["O texto de Ela começa um pouco abaixo do de Ele.", "As cápsulas encostam no ombro."] },
    { n: 6, nome: "Preços", funcao: "Três degraus de preço, sem letra miúda.", img: "06-precos.jpg",
      alt: "Quadro dos preços: três cartões sobre degraus de vidro lima, azul-claro e azul, com uma cápsula ao lado do plano anual.",
      instr: "Passe o cursor ou toque num cartão.",
      mov: ["O cartão inclina com o cursor e sobe ao receber foco.", "Uma pequena cápsula pula para o degrau escolhido."],
      def: ["Os dois primeiros degraus têm altura parecida.", "Há um brilho lima vazando à esquerda."] },
    { n: 7, nome: "Confiança", funcao: "Quem cuida, o que não fazemos e o sigilo.", img: "07-confianca.jpg",
      alt: "Quadro da confiança: cartão azul com crachá do médico, cartão branco com o que não fazemos e cartão escuro com a cápsula numa redoma.",
      instr: "Role devagar ou toque em Repetir.",
      mov: ["A redoma desce sobre a cápsula conforme a rolagem.", "Ao fechar, o cadeado acende e as etiquetas aparecem."],
      def: ["A cápsula ficou pequena dentro da redoma.", "As etiquetas do sigilo saíram pequenas."] },
    { n: 8, nome: "Fechamento", funcao: "Dúvidas, chamada final e rodapé legal.", img: "08-fechamento.jpg",
      alt: "Quadro do fechamento: perguntas frequentes em cima e faixa azul com a chamada final e cápsulas em volta.",
      instr: "Abra uma pergunta. Passe o cursor nos medalhões.",
      mov: ["As respostas abrem com a altura animada.", "Os medalhões giram devagar e param sob o cursor."],
      def: ["A cápsula âmbar invade a área branca."] },
  ];

  /* ---------- Estado salvo ---------- */
  function carregar() {
    try {
      const d = JSON.parse(localStorage.getItem(CHAVE) || "{}");
      return { tema: d.tema === "ela" ? "ela" : "ele", pausa: Boolean(d.pausa), secoes: d.secoes && typeof d.secoes === "object" ? d.secoes : {} };
    } catch (e) {
      return { tema: "ele", pausa: false, secoes: {} };
    }
  }
  const dados = carregar();
  function salvar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(dados)); return true; } catch (e) { return false; }
  }

  const mqReduz = matchMedia("(prefers-reduced-motion: reduce)");
  const semMov = () => mqReduz.matches || dados.pausa;

  /* ---------- Aviso curto ---------- */
  const aviso = $("[data-aviso]");
  let avisoTimer = 0;
  function avisar(txt) {
    aviso.textContent = txt;
    aviso.classList.add("mostra");
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(() => aviso.classList.remove("mostra"), 2600);
  }

  /* ---------- Montagem das pranchas ---------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function montarPranchas() {
    for (const s of SECOES) {
      const sec = $(`[data-secao="${s.n}"]`);
      const palco = $(".palco", sec);
      sec.setAttribute("aria-labelledby", `s${s.n}-t`);
      const dentro = document.createElement("div");
      dentro.className = "prancha-in";
      dentro.innerHTML = `
        <header class="prancha-cab">
          <span class="prancha-num" aria-hidden="true">${s.n}</span>
          <div>
            <h2 id="s${s.n}-t"><span class="sr">Seção ${s.n}: </span>${esc(s.nome)}</h2>
            <p class="funcao">${esc(s.funcao)}</p>
          </div>
          <span class="selo" data-selo>Sem resposta</span>
        </header>
        <figure class="quadro">
          <div class="quadro-moldura">
            <img src="escolhidas/${s.img}" width="1376" height="768" loading="lazy" alt="${esc(s.alt)}">
            <button type="button" class="btn-4k" data-4k="4k/${s.img}" data-nome="${esc(s.nome)}"><svg class="ic" aria-hidden="true"><use href="#i-ampliar"/></svg>Ver em 4K<span class="sr">: ${esc(s.nome)}</span></button>
          </div>
          <figcaption>Quadro de conceito · 1376×768</figcaption>
        </figure>
        <div class="ao-vivo">
          <div class="ao-vivo-cab"><h3>Ao vivo</h3><p class="instrucao">${esc(s.instr)}</p></div>
        </div>
        <div class="prancha-pe">
          <div class="notas">
            <div class="nota-mov">
              <h3>Movimento no site real</h3>
              ${s.mov.map((m) => `<p>${esc(m)}</p>`).join("")}
            </div>
            <details class="defeitos">
              <summary>O que ainda não está perfeito na imagem <span class="defeitos-n">${s.def.length}</span></summary>
              <ul>${s.def.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
            </details>
          </div>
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
      $(".ao-vivo", dentro).append(palco);
    }
    $("[data-indice]").innerHTML = SECOES.map((s) =>
      `<li><a href="#s${s.n}"><span class="indice-n">${s.n}</span><span>${esc(s.nome)}</span><span class="indice-estado" data-indice-estado="${s.n}">Sem resposta</span></a></li>`).join("");
  }

  montarPranchas();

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
    let aprovadas = 0;
    for (const s of SECOES) {
      const e = estadoDe(s.n);
      if (e.estado === "aprovado") aprovadas++;
      const sec = $(`[data-secao="${s.n}"]`);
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
      return `<li><span class="rs-n">${s.n}</span><span class="rs-nome"><a href="#s${s.n}">${esc(s.nome)}</a></span><span class="selo" data-estado="${e.estado || ""}">${ROTULO[e.estado] || "Sem resposta"}</span><span class="rs-nota">${esc((e.nota || "").trim())}</span></li>`;
    }).join("");
    $("[data-resumo-texto]").textContent = textoResumo();
  }
  function ligarAprovacao() {
    for (const s of SECOES) {
      const sec = $(`[data-secao="${s.n}"]`);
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

  /* ---------- Laços de animação ---------- */
  const lacos = [];
  let rafId = 0;
  const io = new IntersectionObserver((ents) => {
    for (const e of ents) for (const l of lacos) if (l.el === e.target) { l.vis = e.isIntersecting; if (!l.vis) l.ultimo = null; }
    garantirLaco();
  }, { rootMargin: "80px" });
  function laco(el, fn) { lacos.push({ el, fn, vis: false, ultimo: null }); io.observe(el); }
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

  // Animações CSS de laço param fora da tela
  const ioFora = new IntersectionObserver((ents) => {
    for (const e of ents) e.target.classList.toggle("fora-da-tela", !e.isIntersecting);
  });

  /* ---------- Tema Ele / Ela ---------- */
  const cortina = $("[data-cortina]");
  let trocando = false;
  function aplicarTema(t) {
    raiz.dataset.tema = t;
    $$("[data-tema-btn]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.temaBtn === t)));
    dados.tema = t;
    salvar();
    requestAnimationFrame(recalcular);
  }
  function trocarTema(t) {
    if (t === raiz.dataset.tema || trocando) return;
    if (semMov() || !cortina.animate) { aplicarTema(t); return; }
    trocando = true;
    cortina.style.setProperty("--cortina-cor", t === "ela" ? "#4B1D6B" : "#2340FF");
    const a1 = cortina.animate(
      [{ transform: "scaleY(0)", transformOrigin: "50% 0" }, { transform: "scaleY(1)", transformOrigin: "50% 0" }],
      { duration: 300, easing: "cubic-bezier(0.7, 0, 0.84, 0)", fill: "forwards" });
    a1.onfinish = () => {
      aplicarTema(t);
      const a2 = cortina.animate(
        [{ transform: "scaleY(1)", transformOrigin: "50% 100%" }, { transform: "scaleY(0)", transformOrigin: "50% 100%" }],
        { duration: 440, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" });
      a2.onfinish = () => { a1.cancel(); a2.cancel(); trocando = false; };
    };
  }

  /* ---------- Pausar movimento ---------- */
  const btnPausa = $("[data-pausar]");
  function aplicarPausa() {
    raiz.classList.toggle("sem-movimento", dados.pausa);
    btnPausa.setAttribute("aria-pressed", String(dados.pausa));
    $("use", btnPausa).setAttribute("href", dados.pausa ? "#i-play" : "#i-pausa");
    btnPausa.title = dados.pausa ? "Movimento pausado. Toque para retomar." : "Pausar movimento";
    if (semMov()) { assentarIA(); }
    garantirLaco();
  }

  /* ---------- 1 Topo ---------- */
  const disco = $("[data-disco]");
  const topoVisual = $(".topo-visual");
  let rotAlvo = 0, rot = 0;
  function escolherMundo(m) {
    disco.dataset.mundo = m;
    $$(".mundo", disco).forEach((el) => el.classList.toggle("ativo", el.dataset.mundo === m));
    $$("[data-chip]").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.chip === m)));
  }
  $$("[data-chip]").forEach((c) => c.addEventListener("click", () => escolherMundo(c.dataset.chip)));
  topoVisual.addEventListener("pointermove", (e) => {
    const r = disco.getBoundingClientRect();
    rotAlvo = limitar((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1) * 9;
    if (semMov()) disco.style.setProperty("--rot", rotAlvo.toFixed(2) + "deg");
  });
  topoVisual.addEventListener("pointerleave", () => { rotAlvo = 0; if (semMov()) disco.style.setProperty("--rot", "0deg"); });
  $$("[data-chip]").forEach((c, i) => c.addEventListener("focus", () => { rotAlvo = (i - 2) * 3; }));
  laco(disco, (t) => {
    const fy = Math.sin((t / 7000) * Math.PI * 2) * 10;
    rot += (rotAlvo - rot) * 0.07;
    disco.style.setProperty("--fy", fy.toFixed(2) + "px");
    disco.style.setProperty("--rot", rot.toFixed(2) + "deg");
  });

  /* ---------- 2 Tratamentos ---------- */
  const paineis = $$("[data-painel]");
  paineis.forEach((p) => p.addEventListener("click", () => {
    const abrir = p.getAttribute("aria-expanded") !== "true";
    paineis.forEach((o) => o.setAttribute("aria-expanded", "false"));
    p.setAttribute("aria-expanded", String(abrir));
  }));

  /* ---------- 3 Como funciona ---------- */
  const trilho = $("[data-trilho]");
  const estacoes = $$(".estacao", trilho);
  const domos = $$(".domo", trilho);
  const viajante = $("[data-viajante]");
  const tuboLuz = $("[data-tubo-luz]");
  const range = $("[data-caminho]");
  const NOMES_EST = ["Avaliação", "Médico", "Receita", "Acompanhamento"];
  let centros = [], vertical = false, progTrilho = 0, trilhoVisivel = false;
  function medirTrilho() {
    const r = trilho.getBoundingClientRect();
    centros = domos.map((d) => { const b = d.getBoundingClientRect(); return { x: b.left + b.width / 2 - r.left, y: b.top + b.height / 2 - r.top }; });
    vertical = Math.abs(centros[0].x - centros[1].x) < 4;
  }
  function pintarTrilho(p, deRange) {
    if (!centros.length) medirTrilho();
    progTrilho = limitar(p);
    const seg = progTrilho * (centros.length - 1);
    const i = Math.min(Math.floor(seg), centros.length - 2);
    const f = seg - i;
    const x = centros[i].x + (centros[i + 1].x - centros[i].x) * f;
    const y = centros[i].y + (centros[i + 1].y - centros[i].y) * f;
    viajante.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    const ativa = Math.min(centros.length - 1, Math.floor(seg + 0.04));
    estacoes.forEach((e, k) => e.classList.toggle("acesa", k <= ativa));
    trilho.dataset.ativa = String(ativa);
    tuboLuz.style.transform = vertical ? `scaleY(${progTrilho.toFixed(3)})` : `scaleX(${progTrilho.toFixed(3)})`;
    if (!deRange) range.value = String(Math.round(progTrilho * 100));
    range.setAttribute("aria-valuetext", `Estação ${ativa + 1}, ${NOMES_EST[ativa]}`);
  }
  range.addEventListener("input", () => pintarTrilho(Number(range.value) / 100, true));
  function trilhoPorRolagem() {
    const r = trilho.getBoundingClientRect();
    const vh = innerHeight;
    const cy = r.top + r.height / 2;
    pintarTrilho((vh * 0.9 - cy) / (vh * 0.9 - vh * 0.35));
  }
  new IntersectionObserver((ents) => { trilhoVisivel = ents[0].isIntersecting; if (trilhoVisivel) trilhoPorRolagem(); }).observe(trilho);

  /* ---------- 4 IA e médico ---------- */
  const cena = $("[data-cena]");
  const cartas = $$(".carta", cena);
  const ESPALHO = [[0.1, 0.06, -14], [0.5, 0.0, 9], [0.86, 0.14, -6], [0.26, 0.44, 12], [0.7, 0.48, -11], [0.06, 0.86, 7], [0.46, 0.92, -4], [0.88, 0.8, 13]];
  let estadoIA = "espalhado", iaTocou = false;
  function geoIA() {
    const rc = cena.getBoundingClientRect();
    const z = (n) => { const b = $(`[data-zona="${n}"]`, cena).getBoundingClientRect(); return { x: b.left - rc.left, y: b.top - rc.top, w: b.width, h: b.height }; };
    const tun = $(".tunel", cena).getBoundingClientRect();
    return { respostas: z("respostas"), resumo: z("resumo"), ia: { x: tun.left - rc.left + tun.width / 2, y: tun.top - rc.top + tun.height / 2, vert: tun.height > tun.width } };
  }
  const tf = (p) => `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) rotate(${p.r}deg) scale(${p.s || 1})`;
  function posEspalho(i, g) {
    const z = g.respostas, [fx, fy, r] = ESPALHO[i];
    return { x: z.x + 58 + fx * (z.w - 116), y: z.y + 44 + fy * (z.h - 44 - 78), r };
  }
  function posPilha(i, g) {
    const z = g.resumo;
    return { x: z.x + z.w / 2 + (i % 2 ? 2 : -2), y: z.y + z.h / 2 - 6 - i * 5, r: (i % 3 - 1) * 1.5 };
  }
  function assentarIA(forma) {
    const g = geoIA();
    if (forma) estadoIA = forma;
    cartas.forEach((c, i) => {
      c.getAnimations().forEach((a) => a.cancel());
      c.style.transform = tf(estadoIA === "pilha" ? posPilha(i, g) : posEspalho(i, g));
    });
  }
  function tocarIA() {
    const g = geoIA();
    estadoIA = "pilha";
    iaTocou = true;
    if (semMov() || !cartas[0].animate) { assentarIA(); return; }
    cartas.forEach((c, i) => {
      c.getAnimations().forEach((a) => a.cancel());
      const a = posEspalho(i, g), b = posPilha(i, g);
      const d = g.ia.vert ? { x: 0, y: 18 } : { x: 22, y: 0 };
      const m1 = { x: g.ia.x - d.x, y: g.ia.y - d.y, r: 0, s: 0.82 };
      const m2 = { x: g.ia.x + d.x, y: g.ia.y + d.y, r: 0, s: 0.82 };
      c.style.transform = tf(b);
      c.animate([
        { transform: tf(a) },
        { transform: tf(m1), offset: 0.42 },
        { transform: tf(m2), offset: 0.62 },
        { transform: tf(b) },
      ], { duration: 1150, delay: i * 130, easing: "cubic-bezier(0.45, 0, 0.2, 1)", fill: "backwards" });
    });
  }
  new IntersectionObserver((ents) => {
    const e = ents[0];
    if (e.isIntersecting && e.intersectionRatio >= 0.5 && !iaTocou) tocarIA();
    if (!e.isIntersecting) { iaTocou = false; if (!semMov()) assentarIA("espalhado"); }
  }, { threshold: [0, 0.5] }).observe(cena);
  $("[data-repetir-ia]").addEventListener("click", () => { assentarIA("espalhado"); requestAnimationFrame(() => tocarIA()); });

  /* ---------- 5 Ele e Ela ---------- */
  $$("[data-tema-btn]").forEach((b) => b.addEventListener("click", () => trocarTema(b.dataset.temaBtn)));

  /* ---------- 6 Preços ---------- */
  const escada = $("[data-escada]");
  const planos = $$("[data-plano]", escada);
  const saltadora = $("[data-saltadora]");
  let planoAtual = 2, posSalto = null;
  function alvoSalto(i) {
    const p = planos[i], d = p.parentElement;
    return { x: d.offsetLeft + p.offsetLeft + p.offsetWidth * 0.18, y: d.offsetTop + p.offsetTop - 12 };
  }
  function saltar(i, instantaneo) {
    planos.forEach((p, k) => p.classList.toggle("em-foco", k === i));
    const para = alvoSalto(i);
    const de = posSalto || para;
    posSalto = para;
    const final = `translate3d(${para.x}px, ${para.y}px, 0)`;
    saltadora.getAnimations().forEach((a) => a.cancel());
    saltadora.style.transform = final;
    if (instantaneo || i === planoAtual || semMov() || !saltadora.animate) { planoAtual = i; return; }
    planoAtual = i;
    const topo = Math.min(de.y, para.y) - 90;
    saltadora.animate([
      { transform: `translate3d(${de.x}px, ${de.y}px, 0)` },
      { transform: `translate3d(${(de.x + para.x) / 2}px, ${topo}px, 0)`, easing: "cubic-bezier(0.3, 0, 0.6, 1)" },
      { transform: final },
    ], { duration: 560, easing: "cubic-bezier(0.2, 0.8, 0.3, 1)" });
  }
  planos.forEach((p, i) => {
    p.addEventListener("pointerenter", () => saltar(i));
    p.addEventListener("focusin", () => saltar(i));
    p.addEventListener("pointerdown", () => saltar(i));
    p.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = p.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
      p.style.setProperty("--ry", (nx * 10).toFixed(2) + "deg");
      p.style.setProperty("--rx", (-ny * 8).toFixed(2) + "deg");
    });
    p.addEventListener("pointerleave", () => { p.style.setProperty("--rx", "0deg"); p.style.setProperty("--ry", "0deg"); });
  });

  /* ---------- 7 Confiança ---------- */
  const cofre = $("[data-cofre]");
  const redoma = $("[data-redoma]");
  let cofreManual = false, cofreVisivel = false, animCofre = 0;
  function pintarCofre(p) {
    p = limitar(p);
    const e = 1 - Math.pow(1 - p, 3);
    redoma.style.transform = `translate3d(0, ${(-(1 - e) * 420).toFixed(1)}px, 0)`;
    redoma.style.opacity = (0.35 + 0.65 * e).toFixed(3);
    cofre.classList.toggle("fechada", p >= 0.98);
  }
  function cofrePorRolagem() {
    if (cofreManual) return;
    const r = cofre.getBoundingClientRect();
    const vh = innerHeight;
    const cy = r.top + r.height / 2;
    pintarCofre((vh * 1.0 - cy) / (vh * 1.0 - vh * 0.5));
  }
  new IntersectionObserver((ents) => {
    cofreVisivel = ents[0].isIntersecting;
    if (cofreVisivel) cofrePorRolagem();
    if (!cofreVisivel) { cofreManual = false; cancelAnimationFrame(animCofre); }
  }).observe(cofre);
  $("[data-repetir-cofre]").addEventListener("click", () => {
    cofreManual = true;
    cancelAnimationFrame(animCofre);
    if (semMov()) { pintarCofre(0); requestAnimationFrame(() => pintarCofre(1)); return; }
    const t0 = performance.now(), dur = 1400;
    const passoCofre = (t) => {
      const p = limitar((t - t0) / dur);
      pintarCofre(p);
      if (p < 1) animCofre = requestAnimationFrame(passoCofre);
    };
    pintarCofre(0);
    animCofre = requestAnimationFrame(passoCofre);
  });

  /* ---------- 8 Fechamento ---------- */
  $$(".sf-botao").forEach((b) => {
    const item = b.closest(".sf-item");
    if (b.getAttribute("aria-expanded") === "true") item.classList.add("aberto");
    b.addEventListener("click", () => {
      const abrir = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(abrir));
      item.classList.toggle("aberto", abrir);
    });
  });
  const orbita = $("[data-orbita]");
  const medalhoes = $$(".medalhao", orbita);
  let angulo = -Math.PI / 2, orbitaParada = false;
  function pintarOrbita() {
    const w = orbita.clientWidth, h = orbita.clientHeight;
    const rx = Math.max(60, w / 2 - 70), ry = Math.max(40, h / 2 - 66);
    medalhoes.forEach((m, i) => {
      const a = angulo + (i * Math.PI * 2) / medalhoes.length;
      const prof = (Math.sin(a) + 1) / 2;
      const s = 0.74 + 0.34 * prof;
      m.style.transform = `translate3d(${(Math.cos(a) * rx).toFixed(1)}px, ${(Math.sin(a) * ry).toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
      m.style.zIndex = String(Math.round(prof * 10));
    });
  }
  orbita.addEventListener("pointerenter", () => { orbitaParada = true; });
  orbita.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") orbitaParada = false; });
  orbita.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") orbitaParada = !orbitaParada; });
  laco(orbita, (t, dt) => {
    if (!orbitaParada) angulo += (dt / 1000) * ((Math.PI * 2) / 48);
    pintarOrbita();
  });

  /* ---------- Exemplos e cópia ---------- */
  $$("[data-exemplo]").forEach((b) => b.addEventListener("click", () => avisar("Botão de exemplo. No site real, leva à avaliação.")));
  $$("[data-copiar]").forEach((b) => b.addEventListener("click", () => copiarResumo(b)));
  btnPausa.addEventListener("click", () => { dados.pausa = !dados.pausa; salvar(); aplicarPausa(); avisar(dados.pausa ? "Movimento pausado." : "Movimento retomado."); });
  mqReduz.addEventListener("change", aplicarPausa);

  /* ---------- Visualizador 4K ---------- */
  const visor = $("#visor");
  const vPalco = $("[data-visor-palco]");
  const vCarregando = $("[data-visor-carregando]");
  const vZoom = $("[data-visor-zoom]");
  const vImg = document.createElement("img");
  vImg.width = 3840; vImg.height = 2160; vImg.alt = ""; vImg.draggable = false; vImg.decoding = "async";
  vImg.setAttribute("data-visor-img", "");
  vPalco.prepend(vImg);
  const W4 = 3840, H4 = 2160;
  let vEsc = 1, vx = 0, vy = 0, vModo = "caber", gatilho = null;
  function vAplicar(suave) {
    vImg.style.transition = suave && !semMov() ? "transform 420ms cubic-bezier(0.16, 1, 0.3, 1)" : "none";
    vImg.style.transform = `translate(${vx.toFixed(1)}px, ${vy.toFixed(1)}px) scale(${vEsc})`;
  }
  function vLimitar() {
    const W = vPalco.clientWidth, H = vPalco.clientHeight, w = W4 * vEsc, h = H4 * vEsc;
    vx = w <= W ? (W - w) / 2 : limitar(vx, W - w, 0);
    vy = h <= H ? (H - h) / 2 : limitar(vy, H - h, 0);
  }
  function vCaber(suave) {
    vEsc = Math.min(vPalco.clientWidth / W4, vPalco.clientHeight / H4);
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
  function abrirVisor(src, nome, botao) {
    gatilho = botao;
    vCarregando.hidden = false;
    vImg.style.opacity = "0";
    vImg.alt = `Quadro ${nome} em 4K, ampliado de 1376×768`;
    vImg.onload = () => { vCarregando.hidden = true; vImg.style.opacity = "1"; };
    vImg.onerror = () => { vCarregando.hidden = false; vCarregando.textContent = "Não deu para abrir o 4K."; };
    if (vImg.getAttribute("src") !== src) vImg.src = src; else if (vImg.complete) vImg.onload();
    visor.showModal();
    vCaber(false);
    $("[data-visor-fechar]").focus();
  }
  $$("[data-4k]").forEach((b) => b.addEventListener("click", () => abrirVisor(b.dataset["4k"], b.dataset.nome, b)));
  $("[data-visor-fechar]").addEventListener("click", () => visor.close());
  visor.addEventListener("close", () => { if (gatilho) gatilho.focus(); });
  vZoom.addEventListener("click", () => (vModo === "caber" ? vCem(null, null, true) : vCaber(true)));
  let arr = null;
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

  /* ---------- Rolagem e redimensionamento ---------- */
  let rolPendente = false;
  function aoRolar() {
    if (rolPendente) return;
    rolPendente = true;
    requestAnimationFrame(() => {
      rolPendente = false;
      if (trilhoVisivel) trilhoPorRolagem();
      if (cofreVisivel) cofrePorRolagem();
    });
  }
  addEventListener("scroll", aoRolar, { passive: true });
  function recalcular() {
    medirTrilho();
    pintarTrilho(progTrilho);
    if (estadoIA === "pilha" && !cartas[0].getAnimations().length) assentarIA(); else if (estadoIA === "espalhado") assentarIA();
    posSalto = null;
    saltar(planoAtual, true);
    pintarOrbita();
    if (visor.open) (vModo === "caber" ? vCaber(false) : (vLimitar(), vAplicar(false)));
    aoRolar();
  }
  let rzT = 0;
  addEventListener("resize", () => { clearTimeout(rzT); rzT = setTimeout(recalcular, 120); });

  /* ---------- Início ---------- */
  ligarAprovacao();
  aplicarTema(dados.tema);
  aplicarPausa();
  atualizarTudo();
  escolherMundo("energia");
  $$(".palco, .vitrine-mundos, .cracha-conf").forEach((el) => ioFora.observe(el));
  recalcular();
  pintarCofre(0);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(recalcular);
  addEventListener("load", recalcular);

  window.__rp = { textoResumo, SECOES };
})();
