// Teste da página de aprovação do conceito: clique, teclado, arraste e capturas reais
// num Chrome headless pelo protocolo de depuração. Uso: node testar-pagina.mjs
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const URL_PAG = "file:///C:/Projetos/RedePill/layout/site-conceito/index.html";
const SAIDA = "C:\\Projetos\\RedePill\\layout\\site-conceito\\logs\\ver";
const PORTA = 9344;
const PERFIL = join(tmpdir(), "redepill-teste-pagina");
mkdirSync(SAIDA, { recursive: true });
try { rmSync(PERFIL, { recursive: true, force: true }); } catch {}

const chrome = spawn(CHROME, [
  "--headless=new", "--disable-gpu", "--no-first-run", "--hide-scrollbars",
  `--remote-debugging-port=${PORTA}`, `--user-data-dir=${PERFIL}`,
  "--window-size=1440,900", URL_PAG,
], { stdio: "ignore" });

const espera = (ms) => new Promise((r) => setTimeout(r, ms));
let alvo;
for (let i = 0; i < 40 && !alvo; i++) {
  await espera(250);
  try {
    const lista = await (await fetch(`http://127.0.0.1:${PORTA}/json`)).json();
    alvo = lista.find((t) => t.type === "page" && t.url.includes("index.html"));
  } catch {}
}
if (!alvo) { console.log("FALHA: o Chrome não abriu a página"); chrome.kill(); process.exit(1); }

const ws = new WebSocket(alvo.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let seq = 0; const pend = new Map(); const erros = [];
ws.addEventListener("message", (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result ?? m.error); pend.delete(m.id); }
  if (m.method === "Runtime.exceptionThrown") erros.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") erros.push("console.error: " + m.params.args.map((a) => a.value ?? a.description).join(" "));
  if (m.method === "Log.entryAdded" && m.params.entry.level === "error" && !/fonts\.(googleapis|gstatic)/.test(m.params.entry.url || "")) erros.push("log: " + m.params.entry.text + " " + (m.params.entry.url || ""));
});
const cdp = (method, params = {}) => new Promise((r) => { const id = ++seq; pend.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
const js = async (expr) => (await cdp("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result?.value;
const foto = async (nome, clip) => {
  const p = { format: "png" };
  if (clip && clip.vp) { const { vp, ...c } = clip; p.clip = { ...c, scale: 1 }; }
  else if (clip) { p.clip = { ...clip, scale: 1 }; p.captureBeyondViewport = true; }
  const r = await cdp("Page.captureScreenshot", p);
  writeFileSync(join(SAIDA, nome), Buffer.from(r.data, "base64"));
};
const mouse = (type, x, y, extra = {}) => cdp("Input.dispatchMouseEvent", { type, x, y, ...extra });
const clique = async (x, y) => {
  await mouse("mouseMoved", x, y);
  await mouse("mousePressed", x, y, { button: "left", buttons: 1, clickCount: 1 });
  await mouse("mouseReleased", x, y, { button: "left", clickCount: 1 });
};
const tecla = async (key, code, vk) => {
  await cdp("Input.dispatchKeyEvent", { type: "rawKeyDown", key, code, windowsVirtualKeyCode: vk });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key, code, windowsVirtualKeyCode: vk });
};
// Rola o elemento para o centro (sem rolagem suave) e devolve o centro dele na tela
const mostrar = async (sel, bloco = "center") => {
  await js(`document.querySelector(${JSON.stringify(sel)}).scrollIntoView({ block: "${bloco}", behavior: "instant" })`);
  await espera(450);
  return js(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height, l: r.left, t: r.top }; })()`);
};
const cliqueEm = async (sel) => { const c = await mostrar(sel); await clique(c.x, c.y); return c; };
const percorrer = async () => {
  const alt = await js(`document.documentElement.scrollHeight`);
  for (let y = 0; y < alt; y += 600) { await js(`window.scrollTo({ top: ${y}, behavior: "instant" })`); await espera(120); }
  await js(`window.scrollTo({ top: 0, behavior: "instant" })`); await espera(500);
};
const imagensRuins = () => js(`[...document.images].filter(i => i.getAttribute('src') && i.getClientRects().length && (!i.complete || i.naturalWidth === 0)).map(i => i.getAttribute('src'))`);

await cdp("Runtime.enable"); await cdp("Page.enable"); await cdp("Log.enable");
await espera(2500);
const res = [];
const ok = (nome, passou, detalhe = "") => res.push(`${passou ? "PASSOU" : "FALHOU"}  ${nome}${detalhe ? "  (" + detalhe + ")" : ""}`);

// 1. Carga em 1440x900: erros e imagens
await percorrer();
let ruins = await imagensRuins();
const fonte = await js(`document.fonts.check('800 40px Archivo')`);
ok("1. carga 1440x900 sem erro e sem imagem quebrada", erros.length === 0 && ruins.length === 0,
  `${erros.length} erros, ${ruins.length} imagens ruins${ruins.length ? ": " + ruins.join(", ") : ""}; Archivo carregada: ${fonte}`);
const larg1440 = await js(`document.documentElement.scrollWidth + ' de ' + innerWidth`);
ok("1b. sem rolagem horizontal em 1440", larg1440.split(" de ")[0] === larg1440.split(" de ")[1], larg1440);
await foto("teste-abertura-1440.png");

// 2. Atalhos do Topo trocam a cápsula
const mundos = ["cabelo", "vida", "sono", "energia", "peso"];
const arquivos = { cabelo: "r-cabelo", vida: "r-vida-sexual", sono: "r-sono", energia: "r-energia", peso: "r-peso" };
const trocas = [];
for (const m of mundos) {
  await cliqueEm(`[data-chip="${m}"]`); await espera(800);
  const r = await js(`(() => { const d = document.querySelector('[data-disco]'); const a = d.querySelector('.mundo.ativo'); return { mundo: d.dataset.mundo, op: getComputedStyle(a).opacity, src: a.querySelector('img').getAttribute('src'), apertado: document.querySelector('[data-chip="${m}"]').getAttribute('aria-pressed') }; })()`);
  trocas.push(r.mundo === m && Number(r.op) > 0.95 && r.src.includes(arquivos[m]) && r.apertado === "true" ? m : `${m}=ERRO(${JSON.stringify(r)})`);
}
ok("2. cada atalho do Topo troca a cápsula", trocas.every((t) => !t.includes("ERRO")), trocas.join(", "));
await foto("teste-topo-peso.png");
await cliqueEm(`[data-chip="energia"]`); await espera(600);

// 3. Tratamentos: passar o cursor abre a cápsula; clique expande
let c = await mostrar(`.painel.r-sono`);
await mouse("mouseMoved", c.x, c.y); await espera(800);
const tampa = await js(`getComputedStyle(document.querySelector('.painel.r-sono .tampa')).transform`);
await clique(c.x, c.y); await espera(700);
const exp = await js(`(() => { const p = document.querySelector('.painel.r-sono'); return { exp: p.getAttribute('aria-expanded'), op: getComputedStyle(p.querySelector('.painel-desc')).opacity, txt: p.querySelector('.painel-desc').textContent }; })()`);
ok("3. painel Sono: cursor abre a cápsula e clique expande", tampa !== "none" && exp.exp === "true" && Number(exp.op) > 0.95, `tampa ${tampa.slice(0, 40)}; aria-expanded ${exp.exp}; "${exp.txt}"`);
await foto("teste-tratamentos-aberto.png");
await clique(c.x, c.y); await espera(400);

// 4. Como funciona: o controle muda a estação ativa
c = await mostrar(`[data-caminho]`);
const ativa0 = await js(`document.querySelector('[data-trilho]').dataset.ativa`);
await clique(c.l + c.w * 0.02, c.y); await espera(300);
const ativaA = await js(`document.querySelector('[data-trilho]').dataset.ativa`);
await clique(c.l + c.w * 0.98, c.y); await espera(400);
const ativaB = await js(`document.querySelector('[data-trilho]').dataset.ativa + ' / ' + document.querySelectorAll('.estacao.acesa').length + ' acesas / valor ' + document.querySelector('[data-caminho]').value`);
await js(`document.querySelector('[data-caminho]').focus()`);
await tecla("Home", "Home", 36); await espera(200);
await tecla("ArrowRight", "ArrowRight", 39); for (let i = 0; i < 39; i++) await tecla("ArrowRight", "ArrowRight", 39);
await espera(300);
const ativaT = await js(`document.querySelector('[data-trilho]').dataset.ativa`);
ok("4. o controle do Como funciona muda a estação ativa", ativaA === "0" && ativaB.startsWith("3") && ativaT === "1",
  `rolagem ${ativa0}; clique no início ${ativaA}; clique no fim ${ativaB}; teclado (Home + 40 setas) ${ativaT}`);
await foto("teste-como-funciona.png");

// 5. Ele/Ela: atributo no html e alternadores sincronizados
await cliqueEm(`.alternador-grande [data-tema-btn="ela"]`); await espera(1300);
const tEla = await js(`({ tema: document.documentElement.dataset.tema, cab: document.querySelector('.cabecalho [data-tema-btn="ela"]').getAttribute('aria-pressed'), palco: document.querySelector('.alternador-grande [data-tema-btn="ela"]').getAttribute('aria-pressed'), marca: getComputedStyle(document.documentElement).getPropertyValue('--marca').trim() })`);
await foto("teste-ele-ela-ela.png");
const cab = await js(`(() => { const r = document.querySelector('.cabecalho [data-tema-btn="ele"]').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
await clique(cab.x, cab.y); await espera(1300);
const tEle = await js(`({ tema: document.documentElement.dataset.tema, cab: document.querySelector('.cabecalho [data-tema-btn="ele"]').getAttribute('aria-pressed'), palco: document.querySelector('.alternador-grande [data-tema-btn="ele"]').getAttribute('aria-pressed') })`);
ok("5. Ele/Ela troca o html e sincroniza os dois alternadores",
  tEla.tema === "ela" && tEla.cab === "true" && tEla.palco === "true" && tEle.tema === "ele" && tEle.cab === "true" && tEle.palco === "true",
  `palco->Ela: html=${tEla.tema}, cabeçalho=${tEla.cab}, palco=${tEla.palco}, --marca=${tEla.marca}; cabeçalho->Ele: html=${tEle.tema}, palco=${tEle.palco}`);

// 6. Sanfona: segunda pergunta
await cliqueEm(`#sf2b`); await espera(700);
const sf = await js(`({ exp: document.querySelector('#sf2b').getAttribute('aria-expanded'), alt: Math.round(document.querySelector('#sf2').getBoundingClientRect().height), primeira: document.querySelector('#sf1b').getAttribute('aria-expanded') })`);
ok("6. sanfona abre a segunda pergunta", sf.exp === "true" && sf.alt > 30, `aria-expanded ${sf.exp}, altura ${sf.alt}px, primeira continua ${sf.primeira}`);
await foto("teste-sanfona.png");

// 7. Aprovação, nota, contador, localStorage após recarregar e resumo
await cliqueEm(`[data-secao="1"] .decisao [data-estado="aprovado"]`); await espera(300);
await cliqueEm(`[data-secao="2"] .decisao [data-estado="ajustar"]`); await espera(300);
await cliqueEm(`[data-secao="2"] [data-nota]`);
await cdp("Input.insertText", { text: "Quero os rótulos numa linha só." }); await espera(700);
await js(`document.activeElement.blur()`); await espera(200);
const cont1 = await js(`document.querySelector('[data-contador]').textContent`);
await cdp("Page.reload", { ignoreCache: false }); await espera(2500);
const depois = await js(`({ cont: document.querySelector('[data-contador]').textContent, selo1: document.querySelector('[data-secao="1"] [data-selo]').textContent, selo2: document.querySelector('[data-secao="2"] [data-selo]').textContent, nota2: document.querySelector('#nota-2').value, ls: localStorage.getItem('rp-conceito-v1'), resumo: document.querySelector('[data-resumo-texto]').textContent })`);
const esperado = ['Conceito RedePill, "Mundos em cápsula"', "1 Topo: aprovado", "2 Tratamentos: ajustar. Quero os rótulos numa linha só.", "3 Como funciona: sem resposta"];
const resumoOk = esperado.every((l) => depois.resumo.split("\n").includes(l));
ok("7a. contador após aprovar a seção 1", cont1 === "1", `contador ${cont1}`);
ok("7b. estado e nota sobrevivem ao recarregar", depois.cont === "1" && depois.selo1 === "Aprovada" && depois.selo2 === "Ajustar" && depois.nota2 === "Quero os rótulos numa linha só." && depois.ls.includes('"ajustar"'),
  `contador ${depois.cont}, selos ${depois.selo1}/${depois.selo2}, nota "${depois.nota2}", localStorage ${depois.ls.length} caracteres`);
ok("7c. texto do resumo no formato pedido", resumoOk, depois.resumo.split("\n").slice(0, 4).join(" | "));
await cliqueEm(`.resumo [data-copiar]`); await espera(600);
const copia = await js(`window.__rpUltimaCopia`);
ok("7d. botão Copiar resumo copia o texto", copia && copia.ok === true && copia.texto === depois.resumo, copia ? `ok=${copia.ok}` : "sem registro");
await foto("teste-resumo.png");

// 8. Visualizador 4K: abre, alterna 100%, arrasta, Esc fecha
const antes4k = await js(`[...document.images].filter(i => (i.currentSrc || i.src).includes('/4k/')).length`);
const c4k = await mostrar(`[data-secao="1"] .btn-4k`);
const sob4k = await js(`(() => { const e = document.elementFromPoint(${c4k.x}, ${c4k.y}); return e ? (e.className.baseVal ?? e.className) + ' ' + e.tagName : 'nada'; })()`);
await clique(c4k.x, c4k.y); await espera(2500);
if (!(await js(`document.querySelector('#visor').open`))) console.log("diagnóstico 4K: no ponto", JSON.stringify(c4k), "estava", sob4k);
const v1 = await js(`(() => { const i = document.querySelector('[data-visor-img]'); return { aberto: document.querySelector('#visor').open, w: i.naturalWidth, src: i.getAttribute('src'), foco: document.activeElement.textContent.trim() }; })()`);
await foto("teste-4k-caber.png");
await clique(720, 400); await espera(700);
const t100 = await js(`document.querySelector('[data-visor-zoom]').getAttribute('aria-pressed') + ' ' + getComputedStyle(document.querySelector('[data-visor-img]')).transform`);
await mouse("mouseMoved", 700, 400);
await mouse("mousePressed", 700, 400, { button: "left", buttons: 1, clickCount: 1 });
for (let i = 1; i <= 8; i++) { await mouse("mouseMoved", 700 + i * 30, 400 + i * 15, { button: "left", buttons: 1 }); await espera(25); }
await mouse("mouseReleased", 940, 520, { button: "left", clickCount: 1 }); await espera(300);
const tArr = await js(`getComputedStyle(document.querySelector('[data-visor-img]')).transform`);
await foto("teste-4k-100.png");
await tecla("Escape", "Escape", 27); await espera(500);
const v2 = await js(`({ aberto: document.querySelector('#visor').open, foco: document.activeElement.className })`);
ok("8. visualizador 4K abre, alterna para 100%, arrasta e fecha com Esc",
  antes4k === 0 && v1.aberto && v1.w === 3840 && t100.startsWith("true") && tArr !== t100.split(" ").slice(1).join(" ") && !v2.aberto,
  `4K antes de abrir: ${antes4k}; aberto ${v1.aberto}, largura ${v1.w}; 100%: ${t100.slice(0, 50)}; após arraste ${tArr.slice(0, 50)}; depois do Esc aberto=${v2.aberto}, foco em .${v2.foco}`);

// Extra: botão Pausar movimento
await js(`document.querySelector('[data-pausar]').click()`); await espera(300);
const pausa = await js(`document.documentElement.classList.contains('sem-movimento') + ' ' + document.querySelector('[data-pausar]').getAttribute('aria-pressed')`);
await js(`document.querySelector('[data-pausar]').click()`); await espera(300);
const pausa2 = await js(`document.documentElement.classList.contains('sem-movimento')`);
ok("extra. Pausar movimento liga e desliga", pausa === "true true" && pausa2 === false, `ligado: ${pausa}; desligado: ${pausa2}`);

// 10. Capturas por prancha
const ESCONDE = `(() => { let s = document.getElementById('cap-estilo'); if (!s) { s = document.createElement('style'); s.id = 'cap-estilo'; s.textContent = '.cabecalho, .aviso, .pular { visibility: hidden !important; }'; document.head.append(s); } })()`;
const MOSTRA = `document.getElementById('cap-estilo')?.remove()`;
async function capturarPranchas(sufixo) {
  for (let n = 1; n <= 8; n++) {
    await mostrar(`[data-secao="${n}"] .palco`);
    await espera(n === 4 ? 2600 : 900);
    await js(ESCONDE);
    const r = await js(`(() => { const r = document.querySelector('[data-secao="${n}"]').getBoundingClientRect(); return { x: 0, y: r.top + scrollY, width: document.documentElement.clientWidth, height: r.height }; })()`);
    const p = await js(`(() => { const r = document.querySelector('[data-secao="${n}"] .palco').getBoundingClientRect(); return { x: r.left, y: r.top + scrollY, width: r.width, height: r.height, cabe: r.top >= 0 && r.bottom <= innerHeight }; })()`);
    const cabe = p.cabe; delete p.cabe;
    if (cabe) await foto(`palco-${n}-${sufixo}.png`, { ...p, vp: true }); else await foto(`palco-${n}-${sufixo}.png`, p);
    await foto(`prancha-${n}-${sufixo}.png`, r);
    await js(MOSTRA);
  }
}
async function definirTema(t) {
  await js(`document.querySelector('.cabecalho [data-tema-btn="${t}"]').click()`); await espera(1300);
}
await definirTema("ele"); await capturarPranchas("1440-ele");
await definirTema("ela"); await capturarPranchas("1440-ela");
await js(`window.scrollTo({ top: 0, behavior: "instant" })`); await espera(400);
await foto("abertura-1440-ela.png");
await definirTema("ele");

// 9. Carga em 390x844
await cdp("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
const errosAntes = erros.length;
await cdp("Page.reload", {}); await espera(2500);
await percorrer();
ruins = await imagensRuins();
const larg390 = await js(`document.documentElement.scrollWidth + ' de ' + innerWidth`);
const largos = await js(`[...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > innerWidth + 1 && !e.closest('.paineis, dialog, .cartas, .orbita, .cofre-visual, .cap, .sr, .cortina'); }).slice(0, 5).map(e => e.className || e.tagName)`);
ok("9. 390x844 sem rolagem horizontal, sem erro e sem imagem quebrada",
  larg390.split(" de ")[0] === larg390.split(" de ")[1] && erros.length === errosAntes && ruins.length === 0,
  `largura ${larg390}; ${erros.length - errosAntes} erros novos; ${ruins.length} imagens ruins; elementos passando da borda: ${largos.length ? largos.join(", ") : "nenhum"}`);
await foto("abertura-390-ele.png");
const alvos = await js(`[...document.querySelectorAll('button, a, input, summary, textarea')].filter(e => e.getClientRects().length && !e.closest('dialog') && !e.classList.contains('pular')).filter(e => { const r = e.getBoundingClientRect(); return r.height < 44 || r.width < 44; }).map(e => (e.className || e.tagName) + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)).slice(0, 8)`);
ok("extra. alvos de toque com 44 px ou mais em 390", alvos.length === 0, alvos.length ? alvos.join("; ") : "todos com 44 px ou mais");
await capturarPranchas("390-ele");
await definirTema("ela"); await capturarPranchas("390-ela");
await definirTema("ele");

ok("nenhum erro de JavaScript durante o teste", erros.length === 0, erros.slice(0, 3).join(" ; "));
console.log(res.join("\n"));
ws.close(); chrome.kill();
process.exit(res.some((l) => l.startsWith("FALHOU")) ? 1 : 0);
