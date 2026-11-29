import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PASTA } from "./nucleo.mjs";
// Testes da moldura (página de aprovação) e do sistema de temas. Dono: Fundação.
const CAB = "document.querySelector('.cab-mundo')";
const ESTADO = `({ mundo: document.documentElement.dataset.mundo, linha: document.documentElement.dataset.linha })`;
const TOKEN = (nome) => `getComputedStyle(document.documentElement).getPropertyValue('${nome}').trim().toUpperCase()`;

export default async function base(t) {
  const { js, espera, ok, foto, erros } = t;

  /* 1. Carga em 1440 */
  await t.percorrer();
  let ruins = await t.imagensRuins();
  const fonte = await js(`document.fonts.check('800 40px Archivo')`);
  ok("base 1. carga 1440 sem erro e sem imagem quebrada", erros.length === 0 && ruins.length === 0,
    `${erros.length} erros${erros.length ? ": " + erros.slice(0, 2).join(" ; ") : ""}; ${ruins.length} imagens ruins${ruins.length ? ": " + ruins.join(", ") : ""}; Archivo carregada: ${fonte}`);
  const l1440 = await t.larguraOk();
  const cab1440 = await js(`(() => { const c = document.querySelector('.cabecalho'); const r = c.getBoundingClientRect(); const fora = [...c.children].filter(e => e.getClientRects().length && e.getBoundingClientRect().right > innerWidth).map(e => e.className); return { h: Math.round(r.height), fora }; })()`);
  ok("base 1b. 1440 sem rolagem horizontal e cabeçalho em uma linha", l1440.ok && cab1440.h <= 80 && cab1440.fora.length === 0,
    `largura ${l1440.txt}; altura do cabeçalho ${cab1440.h}px; passando da borda: ${cab1440.fora.join(", ") || "nada"}`);
  await foto("base-abertura-1440.png");

  /* 2. Abre em neutro */
  const e0 = await js(`({ ...${ESTADO}, pilula: ${CAB}.textContent.replace(/\\s+/g, ' ').trim(), ss: sessionStorage.getItem('rp-sel'), token: ${TOKEN("--mundo")} })`);
  ok("base 2. abre em neutro, Ele", e0.mundo === "neutro" && e0.linha === "ele" && e0.pilula.includes("Todos os cuidados") && e0.ss === null && e0.token === "#2340FF",
    `mundo ${e0.mundo}, linha ${e0.linha}, pílula "${e0.pilula}", sessionStorage ${e0.ss}, --mundo ${e0.token}`);

  /* 3. RP.escolherMundo muda data-mundo, tokens, pílula, anúncio e dispara o evento, sem rolar e sem mexer no foco */
  await js(`window.scrollTo({ top: 300, behavior: "instant" })`);
  await js(`document.querySelector('[data-indice] a').focus()`);
  const r3 = await js(`(() => {
    const ev = []; addEventListener('redepill:mundo', (e) => ev.push(e.detail), { once: true });
    const y = scrollY, foco = document.activeElement;
    const ret = RP.escolherMundo('cabelo', 'teste');
    return { ret, ...${ESTADO}, token: ${TOKEN("--mundo")}, clara: ${TOKEN("--mundo-clara")}, botao: ${TOKEN("--mundo-botao")},
      pilula: ${CAB}.textContent.replace(/\\s+/g, ' ').trim(), ev, rolou: scrollY !== y, foco: document.activeElement === foco,
      ss: sessionStorage.getItem('rp-sel'), rpMundo: RP.mundo() };
  })()`);
  await espera(300);
  const anuncio = await js(`document.querySelector('[data-anuncio]').textContent`);
  const ev3 = r3.ev[0] || {};
  ok("base 3. RP.escolherMundo('cabelo') muda data-mundo, tokens, pílula e anuncia",
    r3.ret === true && r3.mundo === "cabelo" && r3.rpMundo === "cabelo" && r3.token === "#2DBE60" && r3.clara === "#9BE8B4" && r3.botao === "#101114" &&
    r3.pilula.includes("Cabelo") && r3.pilula.includes("Trocar") && ev3.mundo === "cabelo" && ev3.anterior === "neutro" && ev3.origem === "teste" &&
    !r3.rolou && r3.foco && r3.ss === "m1" && anuncio === "Página atualizada para Cabelo.",
    `retorno ${r3.ret}; --mundo ${r3.token}; pílula "${r3.pilula}"; evento ${JSON.stringify(ev3)}; rolou ${r3.rolou}; foco mantido ${r3.foco}; sessionStorage ${r3.ss}; anúncio "${anuncio}"`);
  const cores = await js(`(() => { const o = {}; for (const m of ['vida', 'sono', 'neutro']) { RP.escolherMundo(m); o[m] = ${TOKEN("--mundo")} + ' ' + ${TOKEN("--mundo-sobre")}; } return o; })()`);
  ok("base 3b. tokens de vida, sono e neutro", cores.vida === "#FF4D6D #101114" && cores.sono === "#5035C6 #FFFFFF" && cores.neutro === "#2340FF #FFFFFF", JSON.stringify(cores));

  /* 4. Energia e peso são recusados */
  await js(`RP.escolherMundo('sono')`);
  const r4 = await js(`(() => { let disparou = false; const f = () => { disparou = true; }; addEventListener('redepill:mundo', f); const a = RP.escolherMundo('energia'), b = RP.escolherMundo('peso'), c = RP.escolherMundo('qualquer'); removeEventListener('redepill:mundo', f); return { a, b, c, disparou, mundo: document.documentElement.dataset.mundo }; })()`);
  ok("base 4. energia e peso são recusados", r4.a === false && r4.b === false && r4.c === false && !r4.disparou && r4.mundo === "sono", JSON.stringify(r4));

  /* 5. Trocar a linha preserva o mundo */
  const r5 = await js(`(() => { const ev = []; addEventListener('redepill:linha', (e) => ev.push(e.detail), { once: true }); RP.escolherLinha('ela'); return { ...${ESTADO}, ev, cab: document.querySelector('.cabecalho [data-linha-btn="ela"]').getAttribute('aria-pressed') }; })()`);
  await espera(600);
  await t.cliqueEm(`.cabecalho [data-linha-btn="ele"]`); await espera(600);
  const r5b = await js(`({ ...${ESTADO}, cab: document.querySelector('.cabecalho [data-linha-btn="ele"]').getAttribute('aria-pressed') })`);
  ok("base 5. trocar a linha preserva o mundo", r5.linha === "ela" && r5.mundo === "sono" && r5.ev[0]?.linha === "ela" && r5.cab === "true" && r5b.linha === "ele" && r5b.mundo === "sono" && r5b.cab === "true",
    `RP.escolherLinha('ela'): linha ${r5.linha}, mundo ${r5.mundo}, evento ${JSON.stringify(r5.ev[0])}; clique em Ele no cabeçalho: linha ${r5b.linha}, mundo ${r5b.mundo}`);

  /* 6. A letra de .tit muda com a linha; os tokens de linha ficam iguais (Letra, decidido em 29/11/2026) */
  await js(`(() => { const p = document.createElement('p'); p.className = 'tit tit-caixa'; p.id = 'tit-teste'; p.textContent = 'Título de teste'; document.querySelector('main').append(p); })()`);
  const medir = `(() => { const s = getComputedStyle(document.getElementById('tit-teste')); return { linha: document.documentElement.dataset.linha, stretch: s.fontStretch, peso: s.fontWeight, caixa: s.textTransform, tinta: ${TOKEN("--linha-tinta")}, papel: ${TOKEN("--linha-papel")}, destaque: ${TOKEN("--linha-destaque")} }; })()`;
  const m = {};
  m.ele = await js(medir);
  await js(`RP.escolherLinha('ela')`); await espera(100);
  m.ela = await js(medir);
  await js(`RP.escolherLinha('ele'); document.getElementById('tit-teste').remove()`);
  const ok6 = m.ele.stretch === "75%" && m.ele.peso === "800" && m.ele.caixa === "uppercase" &&
    m.ela.stretch === "105%" && m.ela.peso === "700" && m.ela.caixa === "none" &&
    [m.ele, m.ela].every((v) => v.tinta === "#101114" && v.papel === "#F2F4F7" && v.destaque === "#FFFFFF");
  ok("base 6. .tit: Ele 75/800 em caixa alta, Ela 105/700; tokens de linha iguais nas duas", ok6,
    Object.entries(m).map(([k, v]) => `${k}: ${v.stretch}/${v.peso}/${v.caixa}/${v.tinta}/${v.papel}/${v.destaque}`).join("; "));

  /* 7. O mundo sobrevive a recarregar na mesma aba (e o código guardado é neutro) */
  await js(`RP.escolherMundo('sono'); RP.escolherLinha('ela')`);
  await t.recarregar();
  const r7 = await js(`({ ...${ESTADO}, ss: sessionStorage.getItem('rp-sel'), pilula: ${CAB}.textContent.replace(/\\s+/g, ' ').trim(), titulo: document.title, url: location.href })`);
  ok("base 7. mundo e linha sobrevivem a recarregar; código neutro", r7.mundo === "sono" && r7.linha === "ela" && r7.ss === "m3" && r7.pilula.includes("Sono") && !/sono|cabelo|vida/i.test(r7.titulo + r7.url.split("/").pop()),
    `mundo ${r7.mundo}, linha ${r7.linha}, sessionStorage ${r7.ss}, pílula "${r7.pilula}", título "${r7.titulo}"`);
  await js(`RP.escolherMundo('neutro'); RP.escolherLinha('ele')`); await espera(600);

  /* 8. Lista de troca abre e fecha por teclado */
  await js(`window.scrollTo({ top: 0, behavior: "instant" }); ${CAB}.focus()`);
  await t.tecla("Enter"); await espera(300);
  const a1 = await js(`({ aberta: !document.getElementById('troca-mundo')?.hidden, exp: ${CAB}.getAttribute('aria-expanded'), foco: document.activeElement.dataset.troca || document.activeElement.className, itens: document.querySelectorAll('.troca-item').length, breve: document.querySelectorAll('.troca-item[aria-disabled="true"]').length })`);
  await foto("base-troca-aberta-1440.png", { x: 0, y: 0, width: 1440, height: 560, vp: true });
  await t.tecla("ArrowDown"); await espera(100);
  const a2 = await js(`document.activeElement.dataset.troca || document.activeElement.dataset.trocaBreve || ''`);
  await t.tecla("Escape"); await espera(200);
  const a3 = await js(`({ aberta: !document.getElementById('troca-mundo').hidden, foco: document.activeElement === ${CAB}, exp: ${CAB}.getAttribute('aria-expanded') })`);
  await t.tecla("Enter"); await espera(250);
  await js(`document.querySelector('.troca-item[data-troca="cabelo"]').focus()`);
  await t.tecla("ArrowDown"); await espera(100);
  await t.tecla("Enter"); await espera(300);
  const a4 = await js(`({ mundo: document.documentElement.dataset.mundo, aberta: !document.getElementById('troca-mundo').hidden, foco: document.activeElement === ${CAB} })`);
  await t.tecla("Enter"); await espera(250);
  await js(`document.querySelector('.troca-item[data-troca-breve="energia"]').click()`); await espera(200);
  const a5 = await js(`({ mundo: document.documentElement.dataset.mundo, aberta: !document.getElementById('troca-mundo').hidden })`);
  await t.tecla("Escape"); await espera(200);
  ok("base 8. lista de troca por teclado: abre, setas, Esc devolve o foco, Enter escolhe",
    a1.aberta && a1.exp === "true" && a1.foco === "neutro" && a1.itens === 6 && a1.breve === 2 && a2 === "cabelo" &&
    !a3.aberta && a3.foco && a3.exp === "false" && a4.mundo === "vida" && !a4.aberta && a4.foco && a5.mundo === "vida" && a5.aberta,
    `abre: ${JSON.stringify(a1)}; seta para baixo: ${a2}; Esc: ${JSON.stringify(a3)}; Enter em Vida: ${JSON.stringify(a4)}; clique em Em breve: ${JSON.stringify(a5)}`);
  await js(`RP.escolherMundo('neutro')`);

  /* 9. Aprovação, nota, contador, localStorage após recarregar e resumo */
  await t.cliqueEm(`#s1 .decisao [data-estado="aprovado"]`); await espera(300);
  await t.cliqueEm(`#s2 .decisao [data-estado="ajustar"]`); await espera(300);
  await t.cliqueEm(`#s2 [data-nota]`);
  await t.cdp("Input.insertText", { text: "Quero os rótulos numa linha só." }); await espera(700);
  await js(`document.activeElement.blur()`); await espera(200);
  const cont1 = await js(`document.querySelector('[data-contador]').textContent`);
  await t.recarregar();
  const depois = await js(`({ cont: document.querySelector('[data-contador]').textContent, selo1: document.querySelector('#s1 [data-selo]').textContent, selo2: document.querySelector('#s2 [data-selo]').textContent, nota2: document.querySelector('#nota-2').value, ls: localStorage.getItem('rp-conceito-v1'), resumo: document.querySelector('[data-resumo-texto]').textContent })`);
  const esperado = ['Conceito RedePill, "Mundos em cápsula"', "1 Topo: aprovado", "2 Tratamentos: ajustar. Quero os rótulos numa linha só.", "3 Como funciona: sem resposta"];
  ok("base 9a. contador após aprovar a seção 1", cont1 === "1", `contador ${cont1}`);
  ok("base 9b. estado e nota sobrevivem ao recarregar", depois.cont === "1" && depois.selo1 === "Aprovada" && depois.selo2 === "Ajustar" && depois.nota2 === "Quero os rótulos numa linha só." && depois.ls.includes('"ajustar"'),
    `contador ${depois.cont}, selos ${depois.selo1}/${depois.selo2}, nota "${depois.nota2}"`);
  ok("base 9c. texto do resumo no formato pedido", esperado.every((l) => depois.resumo.split("\n").includes(l)), depois.resumo.split("\n").slice(0, 4).join(" | "));
  await t.cliqueEm(`.resumo [data-copiar]`); await espera(600);
  const copia = await js(`window.__rpUltimaCopia`);
  ok("base 9d. Copiar resumo copia o texto", copia && copia.ok === true && copia.texto === depois.resumo, copia ? `ok=${copia.ok}` : "sem registro");

  /* 10. Prancha com as duas imagens e visualizador */
  await t.mostrar(`#s1 .quadros`); await espera(600);
  const q = await js(`(() => { const fig = [...document.querySelectorAll('#s1 .quadro')]; return fig.map(f => { const i = f.querySelector('img'); const r = f.getBoundingClientRect(); return { src: i.getAttribute('src'), w: i.naturalWidth, lazy: i.loading, dim: i.getAttribute('width') + 'x' + i.getAttribute('height'), top: Math.round(r.top), larg: Math.round(r.width), leg: f.querySelector('figcaption').textContent.trim(), btn: f.querySelector('.btn-ampliar').textContent.trim(), amp: f.querySelector('.btn-ampliar').dataset.ampliar }; }); })()`);
  const caixa = await js(`(() => { const r = document.querySelector('#s1 .prancha-cab').getBoundingClientRect(); const q = document.querySelector('#s1 .quadros').getBoundingClientRect(); return { x: 0, y: r.top + scrollY - 16, width: innerWidth, height: q.bottom - r.top + 32 }; })()`);
  await foto("base-prancha-1-imagens-1440.png", caixa);
  ok("base 10a. prancha mostra as duas imagens leves lado a lado (WebP, lazy, com dimensões), legenda e Ampliar no PNG original",
    q.length === 2 && q[0].src === "midia/aval/s1-a.webp" && q[1].src === "midia/aval/s1-b.webp" && q[0].w === 1100 && q[0].lazy === "lazy" && q[0].dim === "1100x733" &&
    q[0].amp.endsWith("secao-1/avaliacao-A.png") && q[1].amp.endsWith("secao-1/avaliacao-B.png") && q[0].top === q[1].top && q[0].leg.includes("Neutro") && q[1].leg.includes("Cabelo") && q[0].btn.startsWith("Ampliar"),
    q.map((x) => `${x.src} ${x.w}px ${x.lazy} ${x.dim}, Ampliar ${x.amp}, topo ${x.top}, "${x.leg}"`).join("; "));
  const c = await t.mostrar(`#s5 .quadro:nth-child(2) .btn-ampliar`);
  await t.clique(c.x, c.y); await espera(1500);
  const v1 = await js(`(() => { const i = document.querySelector('[data-visor-img]'); return { aberto: document.querySelector('#visor').open, w: i.naturalWidth, h: i.naturalHeight, leg: document.querySelector('[data-visor-legenda]').textContent, foco: document.activeElement.textContent.trim() }; })()`);
  await foto("base-visor-caber.png");
  await t.clique(720, 400); await espera(700);
  const t100 = await js(`document.querySelector('[data-visor-zoom]').getAttribute('aria-pressed') + ' ' + getComputedStyle(document.querySelector('[data-visor-img]')).transform`);
  await t.mouse("mouseMoved", 700, 400);
  await t.mouse("mousePressed", 700, 400, { button: "left", buttons: 1, clickCount: 1 });
  for (let i = 1; i <= 8; i++) { await t.mouse("mouseMoved", 700 + i * 30, 400 + i * 15, { button: "left", buttons: 1 }); await espera(25); }
  await t.mouse("mouseReleased", 940, 520, { button: "left", clickCount: 1 }); await espera(300);
  const tArr = await js(`getComputedStyle(document.querySelector('[data-visor-img]')).transform`);
  await t.tecla("Escape"); await espera(500);
  const v2 = await js(`({ aberto: document.querySelector('#visor').open, foco: document.activeElement.className })`);
  ok("base 10b. Ampliar abre a imagem, alterna para 100%, arrasta e fecha com Esc",
    v1.aberto && v1.w === 1024 && v1.h === 1536 && t100.startsWith("true") && tArr !== t100.split(" ").slice(1).join(" ") && !v2.aberto && v2.foco.includes("btn-ampliar"),
    `aberto ${v1.aberto}, ${v1.w}x${v1.h}, legenda "${v1.leg}"; 100%: ${t100.slice(0, 40)}; depois do Esc aberto=${v2.aberto}, foco em .${v2.foco}`);

  /* 11. Pausar movimento */
  const p1 = await js(`(() => { const ev = []; addEventListener('redepill:movimento', (e) => ev.push(e.detail), { once: true }); document.querySelector('[data-pausar]').click(); return { classe: document.documentElement.classList.contains('sem-movimento'), btn: document.querySelector('[data-pausar]').getAttribute('aria-pressed'), semMov: RP.semMov(), ev }; })()`);
  await js(`document.querySelector('[data-pausar]').click()`); await espera(300);
  const p2 = await js(`({ classe: document.documentElement.classList.contains('sem-movimento'), semMov: RP.semMov() })`);
  ok("base 11. Pausar movimento liga, avisa e desliga", p1.classe && p1.btn === "true" && p1.semMov && p1.ev[0]?.pausado === true && !p2.classe && !p2.semMov,
    `ligado: ${JSON.stringify(p1)}; desligado: ${JSON.stringify(p2)}`);

  /* 12. Celular, 390 x 844 */
  await t.tela(390, 844);
  const antes = erros.length;
  await t.recarregar();
  await t.percorrer();
  ruins = await t.imagensRuins();
  const l390 = await t.larguraOk();
  const largos = await js(`[...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > innerWidth + 1 && !e.closest('.paineis, dialog, .cartas, .orbita, .cofre-visual, .cap, .sr, .cortina'); }).slice(0, 5).map(e => e.className || e.tagName)`);
  ok("base 12. 390 sem rolagem horizontal, sem erro e sem imagem quebrada", l390.ok && erros.length === antes && ruins.length === 0,
    `largura ${l390.txt}; ${erros.length - antes} erros novos; ${ruins.length} imagens ruins; passando da borda: ${largos.length ? largos.join(", ") : "nada"}`);
  const cab390 = await js(`(() => { const c = document.querySelector('.cabecalho'); const r = c.getBoundingClientRect(); const itens = [...c.querySelectorAll('.marca, .contador, .cab-linha, .cab-mundo, .cab-acoes')].map(e => { const b = e.getBoundingClientRect(); return { c: e.className.split(' ')[0], l: Math.round(b.left), r: Math.round(b.right), t: Math.round(b.top) }; }); return { h: Math.round(r.height), itens, fora: itens.filter(i => i.l < 0 || i.r > innerWidth) }; })()`);
  const linhas390 = cab390.itens.map((i) => i.t).sort((x, y) => x - y).filter((v, k, a) => k === 0 || v - a[k - 1] > 20).length;
  ok("base 12b. cabeçalho cabe em 390, em até duas linhas", cab390.fora.length === 0 && linhas390 <= 2 && cab390.h <= 124, `altura ${cab390.h}px; ${linhas390} linhas; ${cab390.itens.map((i) => `${i.c} ${i.l}-${i.r}@${i.t}`).join(", ")}`);
  await foto("base-cabecalho-390.png", { x: 0, y: 0, width: 390, height: 200, vp: true });
  await foto("base-abertura-390.png");
  await js(`RP.escolherMundo('sono')`); await espera(300);
  await foto("base-cabecalho-390-sono.png", { x: 0, y: 0, width: 390, height: 200, vp: true });
  await js(`${CAB}.click()`); await espera(300);
  await foto("base-troca-aberta-390.png");
  await t.tecla("Escape");
  await js(`RP.escolherMundo('neutro')`);
  const alvos = await js(`[...document.querySelectorAll('button, a, input, summary, textarea')].filter(e => e.getClientRects().length && !e.closest('dialog') && !e.classList.contains('pular')).filter(e => { const r = e.getBoundingClientRect(); return r.height < 44 || r.width < 44; }).map(e => (e.className || e.tagName) + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)).slice(0, 8)`);
  ok("base 12c. alvos de toque com 44 px ou mais em 390", alvos.length === 0, alvos.length ? alvos.join("; ") : "todos com 44 px ou mais");
  await t.mostrar(`#s5 .quadros`);
  const empilha = await js(`(() => { const f = [...document.querySelectorAll('#s5 .quadro')].map(x => x.getBoundingClientRect()); return f.length === 2 && f[1].top >= f[0].bottom; })()`);
  ok("base 12d. no celular as duas imagens ficam empilhadas", empilha, `seção 5 empilhada: ${empilha}`);
  await t.tela(1440, 900);

  /* 13. Letra decidida (29/11/2026): sem data-marca, sem controle "Tinta e papel" nas três páginas, e .tit diferente entre Ele e Ela */
  const arquivos = {};
  for (const arq of ["index.html", "site.html", "porta.html"]) {
    const html = readFileSync(join(PASTA, arq), "utf8");
    arquivos[arq] = { marca: /data-marca/i.test(html), tintaPapel: /tinta e papel/i.test(html) };
  }
  const vivo = await js(`({ attr: document.documentElement.hasAttribute('data-marca'),
    controles: [...document.querySelectorAll('button, a, summary, [role="button"], input, label')].filter(e => /tinta e papel|diferen[çc]a ele e ela/i.test(e.textContent + ' ' + (e.getAttribute('aria-label') || ''))).length,
    api: typeof RP.escolherMarca === 'undefined' && typeof RP.marca === 'undefined' })`);
  const letra = async () => js(`(() => { const e = document.querySelector('main .tit'); const s = getComputedStyle(e); return s.fontStretch + '/' + s.fontWeight; })()`);
  await js(`RP.escolherLinha('ele')`); await espera(100);
  const tEle = await letra();
  await js(`RP.escolherLinha('ela')`); await espera(100);
  const tEla = await letra();
  await js(`RP.escolherLinha('ele')`); await espera(100);
  const arqOk = Object.values(arquivos).every((a) => !a.marca && !a.tintaPapel);
  ok("base 13. sem data-marca e sem controle \"Tinta e papel\" nas três páginas; .tit muda entre Ele e Ela",
    arqOk && !vivo.attr && vivo.controles === 0 && vivo.api && tEle !== tEla && tEle === "75%/800" && tEla === "105%/700",
    `${Object.entries(arquivos).map(([k, v]) => `${k}: data-marca ${v.marca}, "Tinta e papel" ${v.tintaPapel}`).join("; ")}; ao vivo: atributo ${vivo.attr}, controles ${vivo.controles}, API removida ${vivo.api}; .tit Ele ${tEle}, Ela ${tEla}`);
}
