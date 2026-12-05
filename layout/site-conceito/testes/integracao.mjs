// Testes de integração: as 8 seções juntas em index.html. Dono: integração (moldura).
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { PASTA } from "./nucleo.mjs";

const RGB = {
  neutro: { mundo: "rgb(35, 64, 255)", clara: "rgb(242, 244, 247)" },
  cabelo: { mundo: "rgb(45, 190, 96)", clara: "rgb(155, 232, 180)" },
  vida: { mundo: "rgb(255, 77, 109)", clara: "rgb(255, 179, 192)" },
  sono: { mundo: "rgb(80, 53, 198)", clara: "rgb(196, 181, 255)" },
  energia: { mundo: "rgb(255, 183, 3)", clara: "rgb(255, 231, 163)" },
  peso: { mundo: "rgb(18, 181, 166)", clara: "rgb(168, 233, 226)" },
};
const CODIGO = { neutro: "m0", cabelo: "m1", vida: "m2", sono: "m3", energia: "m4", peso: "m5" };
const Q7 = { neutro: "0", cabelo: "1", vida: "2", sono: "3", energia: "4", peso: "5" };
export const PROIBIDOS = ["Cancele em 1 clique", "1 clique", "Leva 3 minutos", "3 minutos", "todo mês", "Fale com um médico", "Sem pique", "É o seu corpo mudando"];

// Um sinal do mundo em cada seção (a 5 não muda; a 6 e a 7 só trocam a cápsula; nos "Em breve" a 6 ganha o aviso)
const SINAIS = `(() => {
  const cs = (s, p = 'backgroundColor') => { const e = document.querySelector(s); return e ? getComputedStyle(e)[p] : null; };
  // Texto do palco sem as peças que dizem o mundo ou a linha por desenho: pílula, "escolhida" da porta e a linha
  // "Você escolheu" da 6. Sem caixa: a caixa alta dos títulos depende de Ele/Ela, não do mundo.
  const txt = (s) => { const e = document.querySelector(s); if (!e) return ''; let t = e.innerText;
    e.querySelectorAll('.pilula-mundo, .s5-escolhida, .s6-neutro, .s6-escolha, .s6-breve, [data-cta="avaliar"]').forEach((x) => { if (x.innerText) t = t.replace(x.innerText, ''); });
    return t.replace(/\\s+/g, ' ').trim().toLowerCase(); };
  return {
    mundo: document.documentElement.dataset.mundo,
    disp: document.documentElement.dataset.disponivel,
    ctas: [...new Set([...document.querySelectorAll('[data-cta="avaliar"]')].filter((b) => !b.closest('#s5')).map((b) => b.textContent.replace(/\\s+/g, ' ').trim()))].sort().join(' | '),
    s1: { fundo: cs('#s1 .palco'), marcado: document.querySelector('#s1 [data-s1-atalho][aria-pressed="true"]')?.dataset.s1Atalho || '' },
    s2: { marcado: document.querySelector('#s2 .painel[aria-pressed="true"]')?.dataset.mundoId || '' },
    s3: { fundo: cs('#s3 .palco') },
    s4: { rotulo: (document.querySelector('#s4 [data-s4-mundo]:not([hidden]) [data-s4-mundo-nome]')?.textContent || '').trim(), fundo: cs('#s4 .palco') },
    s5: { fundo: cs('#s5 .palco'), texto: txt('#s5 .palco') },
    s6: { cap: document.querySelector('#s6 [data-s6-capsula]')?.getAttribute('src') || '', fundo: cs('#s6 .palco'), texto: txt('#s6 .palco') },
    s7: { q: getComputedStyle(document.querySelector('#s7 .s7-cap')).getPropertyValue('--s7-q').trim(), fundo: cs('#s7 .palco'), titulo: txt('#s7 .s7-titulo') },
    s8: { faixa: cs('#s8 .s8-faixa'), duvidas: cs('#s8 .s8-duvidas') },
  };
})()`;

function confere(m, s, base) {
  const f = [];
  const c = RGB[m];
  if (s.mundo !== m) f.push(`data-mundo ${s.mundo}`);
  const breve = m === "energia" || m === "peso"; // só no teste: a ficha diz disponivel === false para estes dois
  if (s.disp !== (breve ? "nao" : "sim")) f.push(`data-disponivel ${s.disp}`);
  if (breve ? s.ctas !== "Ver cuidados disponíveis" : s.ctas !== base.ctas) f.push(`botões "${s.ctas}"`);
  if (s.s1.fundo !== c.mundo) f.push(`s1 fundo ${s.s1.fundo}`);
  if (s.s1.marcado !== (m === "neutro" ? "" : m)) f.push(`s1 atalho ${s.s1.marcado || "nenhum"}`);
  if (s.s2.marcado !== (m === "neutro" ? "" : m)) f.push(`s2 painel ${s.s2.marcado || "nenhum"}`);
  if (s.s3.fundo !== c.clara) f.push(`s3 fundo ${s.s3.fundo}`);
  if ((m === "neutro") !== (s.s4.rotulo === "")) f.push(`s4 rótulo "${s.s4.rotulo}"`);
  if (s.s4.fundo !== base.s4.fundo) f.push(`s4 fundo mudou ${s.s4.fundo}`);
  if (s.s5.fundo !== base.s5.fundo || s.s5.texto !== base.s5.texto) f.push("s5 mudou");
  if (!s.s6.cap.includes(`s6-${CODIGO[m]}-`)) f.push(`s6 cápsula ${s.s6.cap}`);
  if (s.s6.fundo !== base.s6.fundo || s.s6.texto.replace(/\s+/g, "") !== base.s6.texto.replace(/\s+/g, "")) f.push("s6 mudou além da cápsula");
  if (s.s7.q !== Q7[m]) f.push(`s7 cápsula --s7-q "${s.s7.q}"`);
  if (s.s7.fundo !== base.s7.fundo || s.s7.titulo !== base.s7.titulo) f.push("s7 mudou fundo ou título");
  if (s.s8.faixa !== c.mundo) f.push(`s8 faixa ${s.s8.faixa}`);
  if (s.s8.duvidas !== base.s8.duvidas) f.push("s8 dúvidas mudaram de cor");
  return f;
}

export default async function integracao(t) {
  const { js, espera, ok } = t;
  const sinais = () => js(SINAIS);
  const base = await sinais();
  ok("int 0. abre neutro em todas as seções", confere("neutro", base, base).length === 0, confere("neutro", base, base).join("; ") || "ok");

  /** Escolhe por um controle e confere: as 8 seções, sem rolar, foco no lugar. */
  async function escolherPor(nome, mundo, acao, focoEsperado) {
    // "Não rola": o controle usado (no cabeçalho fixo, o que está no meio da tela) fica no mesmo lugar da tela.
    // O scrollY pode mudar alguns px quando seções acima mudam de altura: o navegador ancora a rolagem.
    await js(`(() => { const c = document.querySelector(${JSON.stringify(focoEsperado)});
      window.__ancora = c.closest('.cabecalho') ? (document.elementFromPoint(innerWidth / 2, innerHeight / 2).closest('.prancha') || document.body) : c;
      window.__ancoraY = window.__ancora.getBoundingClientRect().top; })()`);
    const antes = await js(`({ y: scrollY })`);
    await acao();
    await espera(900);
    const s = await sinais();
    const depois = await js(`({ y: scrollY, dy: Math.round(window.__ancora.getBoundingClientRect().top - window.__ancoraY), foco: document.activeElement === document.querySelector(${JSON.stringify(focoEsperado)}) })`);
    const f = confere(mundo, s, base);
    const rolou = Math.abs(depois.dy) > 1;
    ok(`int 1. ${nome} → ${mundo}: muda as 8 seções, sem rolar e sem tirar o foco`, f.length === 0 && !rolou && depois.foco,
      `${f.join("; ") || "8 seções ok"}; deslocamento na tela ${depois.dy}px (scrollY ${Math.round(antes.y)}→${Math.round(depois.y)}); foco no controle: ${depois.foco}`);
  }

  // Topo (atalho)
  await t.mostrar('#s1 [data-s1-atalho="cabelo"]');
  await escolherPor("atalho do Topo", "cabelo", async () => {
    const c = await js(`(() => { const r = document.querySelector('#s1 [data-s1-atalho="cabelo"]').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
    await t.clique(c.x, c.y);
  }, '#s1 [data-s1-atalho="cabelo"]');

  // Painel de Tratamentos
  await t.mostrar('#s2 .painel[data-mundo-id="vida"]');
  await escolherPor("painel de Tratamentos", "vida", async () => {
    const c = await js(`(() => { const r = document.querySelector('#s2 .painel[data-mundo-id="vida"]').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
    await t.clique(c.x, c.y);
  }, '#s2 .painel[data-mundo-id="vida"]');

  // Pílulas (cabeçalho e seções 3, 6 e 8): abre a lista, escolhe, o foco volta para a pílula
  for (const [nome, sel, mundo] of [["pílula do cabeçalho", ".cab-mundo", "sono"], ["pílula da seção 3", "#s3 .pilula-mundo", "cabelo"], ["pílula da seção 6", "#s6 .pilula-mundo", "vida"], ["pílula da seção 8", "#s8 .pilula-mundo", "sono"]]) {
    if (sel !== ".cab-mundo") await t.mostrar(sel);
    await escolherPor(nome, mundo, async () => {
      await js(`document.querySelector(${JSON.stringify(sel)}).click()`); await espera(250);
      await js(`document.querySelector('.troca-item[data-troca="${mundo}"]').click()`);
    }, sel);
  }

  // Seção 8: "Ver todos" volta ao neutro com as outras seções presentes
  await t.mostrar("#s8 .pilula-mundo");
  await escolherPor("Ver todos (seção 8)", "neutro", async () => {
    await js(`document.querySelector('#s8 .pilula-mundo').click()`); await espera(250);
    await js(`document.querySelector('.troca-item[data-troca="neutro"]').click()`);
  }, "#s8 .pilula-mundo");

  /* 2. "Em breve" (Energia e Peso) tematiza como os outros: as 7 seções mudam, a 5 não; data-disponivel="nao" e
        os botões data-cta="avaliar" dizem "Ver cuidados disponíveis"; de volta a um mundo aberto, voltam ao normal */
  const fichaBreve = await js(`Object.values(RP.MUNDOS).filter((m) => m.disponivel === false).map((m) => m.id).sort().join()`);
  ok("int 2. a ficha marca Energia e Peso como Em breve", fichaBreve === "energia,peso", fichaBreve);
  await t.mostrar('#s1 [data-s1-atalho="energia"]');
  await escolherPor("atalho do Topo", "energia", async () => {
    const c = await js(`(() => { const r = document.querySelector('#s1 [data-s1-atalho="energia"]').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
    await t.clique(c.x, c.y);
  }, '#s1 [data-s1-atalho="energia"]');
  await t.mostrar('#s2 .painel[data-mundo-id="peso"]');
  await escolherPor("painel de Tratamentos", "peso", async () => {
    const c = await js(`(() => { const r = document.querySelector('#s2 .painel[data-mundo-id="peso"]').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
    await t.clique(c.x, c.y);
  }, '#s2 .painel[data-mundo-id="peso"]');
  for (const [nome, sel, mundo] of [["pílula do cabeçalho", ".cab-mundo", "energia"], ["pílula da seção 8", "#s8 .pilula-mundo", "peso"]]) {
    if (sel !== ".cab-mundo") await t.mostrar(sel);
    await escolherPor(nome, mundo, async () => {
      await js(`document.querySelector(${JSON.stringify(sel)}).click()`); await espera(250);
      await js(`document.querySelector('.troca-item[data-troca="${mundo}"]').click()`);
    }, sel);
  }
  await js(`RP.escolherMundo('cabelo', 'teste')`); await espera(700);
  const volta = await sinais();
  ok("int 2b. de Peso para Cabelo: data-disponivel volta a sim e os botões voltam ao texto original", confere("cabelo", volta, base).length === 0 && !/Ver cuidados/.test(volta.ctas),
    `${confere("cabelo", volta, base).join("; ") || "ok"}; botões "${volta.ctas}"`);
  const precos = await js(`(() => { const a = document.querySelector('#s1 .s1-precos'); return a.tagName + ' ' + a.getAttribute('href'); })()`);
  ok("int 2c. Ver preços do Topo leva até a seção 6", precos === "A #s6", precos);

  /* 3. Trocar a linha preserva o mundo em todas as seções */
  await js(`RP.escolherMundo('vida', 'teste')`); await espera(700);
  const linhas = [];
  for (const [nome, sel] of [["cabeçalho Ela", '.cabecalho [data-linha-btn="ela"]'], ["porta Ele (seção 5)", '#s5 [data-s5-linha="ele"]'], ["porta Ela (seção 5)", '#s5 [data-s5-linha="ela"]'], ["Topo Ele", '#s1 [data-linha-btn="ele"]']]) {
    await js(`document.querySelector(${JSON.stringify(sel)}).click()`); await espera(600);
    const s = await sinais();
    const l = await js(`document.documentElement.dataset.linha`);
    linhas.push(`${nome}: linha ${l}, ${confere("vida", s, base).join(", ") || "mundo preservado"}`);
    if (confere("vida", s, base).length) linhas.push("FALHA");
  }
  ok("int 3. trocar a linha (cabeçalho, porta, Topo) preserva o mundo nas 8 seções", !linhas.includes("FALHA"), linhas.filter((x) => x !== "FALHA").join("; "));

  /* 4. Ele e Ela: o mundo continua valendo nas 8 seções, sem rolagem horizontal */
  const linhasM = [];
  for (const linha of ["ele", "ela"]) {
    await t.estado({ linha, mundo: "sono" });
    const f = confere("sono", await sinais(), base);
    const larg = await t.larguraOk();
    linhasM.push({ k: linha, f, larg: larg.ok });
  }
  ok("int 4. Ele e Ela: as 8 seções seguem o mundo e nada passa da largura", linhasM.every((m) => !m.f.length && m.larg),
    linhasM.map((m) => `${m.k}: ${m.f.join(", ") || "ok"}${m.larg ? "" : " (rolagem horizontal)"}`).join("; "));
  await t.estado({ linha: "ele", mundo: "neutro" });

  /* 5. Pausar movimento para tudo, em todas as seções */
  await t.estado({ pausa: true });
  await js(`RP.escolherMundo('cabelo', 'teste')`);
  const alt = await js(`document.documentElement.scrollHeight`);
  const rodando = [];
  for (let y = 0; y < alt; y += 700) {
    await js(`window.scrollTo({ top: ${y}, behavior: "instant" })`); await espera(160);
    const r = await js(`document.getAnimations().filter(a => a.playState === 'running').map(a => { const e = a.effect && a.effect.target; return (a.animationName || a.transitionProperty || 'js') + '@' + (e ? (e.closest('[id]')?.id || e.className) : '?'); })`);
    rodando.push(...r);
  }
  await js(`RP.escolherMundo('sono', 'teste')`); await espera(120);
  rodando.push(...await js(`document.getAnimations().filter(a => a.playState === 'running').map(a => 'troca:' + (a.animationName || a.transitionProperty || 'js'))`));
  const videos = await js(`[...document.querySelectorAll('video')].filter(v => !v.paused).length`);
  ok("int 5. Pausar movimento: nenhuma animação ou transição rodando em nenhuma seção, nenhum vídeo tocando", rodando.length === 0 && videos === 0,
    `${rodando.length} rodando${rodando.length ? ": " + [...new Set(rodando)].slice(0, 6).join(", ") : ""}; vídeos tocando: ${videos}`);
  await t.estado({ pausa: false, mundo: "neutro" });

  /* 6. Carga: nenhum pedido de vídeo e peso do que carrega antes de rolar */
  await js(`window.scrollTo({ top: 0, behavior: "instant" })`);
  await t.recarregar(); await espera(1500);
  // file:// não entra no Resource Timing: a lista sai do DOM (CSS, scripts e imagens já carregadas, sem rolar)
  const rec = await js(`[...document.querySelectorAll('link[rel=stylesheet][href], script[src]')].map(e => e.href || e.src)
    .concat([...document.images].filter(i => i.complete && i.naturalWidth > 0).map(i => i.currentSrc || i.src))
    .concat(performance.getEntriesByType('resource').map(e => e.name))`);
  const videosPedidos = rec.filter((n) => /\.(mp4|webm|mov)(\?|$)/i.test(n));
  const locais = [fileURLToPath(t.url), ...rec.filter((n) => n.startsWith("file:")).map((n) => fileURLToPath(n.split("?")[0]))];
  const imgs = [...new Set(locais)].filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  const bytes = [...new Set(locais)].reduce((s, f) => { try { return s + statSync(f).size; } catch { return s; } }, 0);
  ok("int 6. nenhum pedido de vídeo na carga", videosPedidos.length === 0 && (await js(`document.querySelectorAll('video').length`)) === 0,
    `${videosPedidos.length} vídeos pedidos; arquivos locais na abertura: ${new Set(locais).size} (${imgs.length} imagens), ${(bytes / 1024).toFixed(0)} KB (sem a fonte do Google)`);
  t.pesoAbertura = bytes;

  /* 7. 390 px sem rolagem horizontal na página inteira */
  await t.tela(390, 844); await t.recarregar(); await t.percorrer();
  const largos = [];
  for (const m of ["cabelo", "vida", "sono", "energia", "peso", "neutro"]) {
    await js(`RP.escolherMundo('${m}', 'teste')`); await espera(500);
    const l = await t.larguraOk();
    if (!l.ok) largos.push(`${m}: ${l.txt}`);
  }
  ok("int 7. 390 px sem rolagem horizontal na página inteira, nos 6 estados", largos.length === 0, largos.join("; ") || "ok nos 6");
  await t.tela(1440, 900);

  /* 8. Textos proibidos (contrato, item 6) fora do HTML final */
  const achados = [];
  for (const arq of ["index.html", "site.html", "porta.html"]) {
    let html = "";
    try { html = readFileSync(join(PASTA, arq), "utf8"); } catch { continue; }
    for (const p of PROIBIDOS) if (html.toLowerCase().includes(p.toLowerCase())) achados.push(`${arq}: "${p}"`);
  }
  const vivo = await js(`document.body.innerText`);
  for (const p of PROIBIDOS) if (vivo.toLowerCase().includes(p.toLowerCase())) achados.push(`texto na tela: "${p}"`);
  ok("int 8. nenhum texto proibido no HTML final (index, site e porta) nem na tela", achados.length === 0, achados.join("; ") || "nenhum");
}
