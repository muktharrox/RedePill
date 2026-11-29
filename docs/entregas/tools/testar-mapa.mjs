// Teste de interação do mapa: envia clique, roda do mouse, arraste e teclas reais
// a um Chrome headless pelo protocolo de depuração. Uso: node testar-mapa.mjs
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const URL_MAPA = "file:///C:/Projetos/RedePill/docs/entregas/mapa.html";
const SAIDA = "C:\\Projetos\\RedePill\\docs\\entregas\\tools\\logs\\ver";
const PORTA = 9333;
mkdirSync(SAIDA, { recursive: true });

const chrome = spawn(CHROME, [
  "--headless=new", "--disable-gpu", "--no-first-run", "--hide-scrollbars",
  `--remote-debugging-port=${PORTA}`, `--user-data-dir=${join(tmpdir(), "redepill-teste-mapa")}`,
  "--window-size=1440,900", URL_MAPA,
], { stdio: "ignore" });

const espera = (ms) => new Promise((r) => setTimeout(r, ms));
let alvo;
for (let i = 0; i < 40 && !alvo; i++) {
  await espera(250);
  try {
    const lista = await (await fetch(`http://127.0.0.1:${PORTA}/json`)).json();
    alvo = lista.find((t) => t.type === "page" && t.url.includes("mapa.html"));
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
});
const cdp = (method, params = {}) => new Promise((r) => { const id = ++seq; pend.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
const js = async (expr) => (await cdp("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result?.value;
const foto = async (nome) => { const r = await cdp("Page.captureScreenshot", { format: "png" }); writeFileSync(join(SAIDA, nome), Buffer.from(r.data, "base64")); };
const clique = async (x, y) => {
  await cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
  await cdp("Input.dispatchMouseEvent", { type: "mousePressed", x, y, button: "left", buttons: 1, clickCount: 1 });
  await cdp("Input.dispatchMouseEvent", { type: "mouseReleased", x, y, button: "left", clickCount: 1 });
};
const tecla = async (key, code, vk, text) => {
  await cdp("Input.dispatchKeyEvent", { type: text ? "keyDown" : "rawKeyDown", key, code, windowsVirtualKeyCode: vk, text });
  await cdp("Input.dispatchKeyEvent", { type: "keyUp", key, code, windowsVirtualKeyCode: vk });
};
const centro = (seletorJs) => js(`(() => { const e = ${seletorJs}; if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width }; })()`);
const camera = () => js(`getComputedStyle(document.getElementById('mundo')).transform`);
const cartaoPorTitulo = (t) => `[...document.querySelectorAll('button.cartao')].find(b => b.textContent.includes(${JSON.stringify(t)}))`;

await cdp("Runtime.enable"); await cdp("Page.enable");
await espera(2500);
const res = [];
const ok = (nome, passou, detalhe = "") => res.push(`${passou ? "PASSOU" : "FALHOU"}  ${nome}${detalhe ? "  (" + detalhe + ")" : ""}`);

// 1. Estado inicial
const nNos = await js(`document.querySelectorAll('button.cartao').length`);
ok("árvore montada", nNos >= 45, `${nNos} nós`);

// 2. Clique abre um ramo
let c = await centro(cartaoPorTitulo("Travas do"));
const antes = await js(`${cartaoPorTitulo("Travas do")}.getAttribute('aria-expanded')`);
await clique(c.x, c.y - 10); await espera(1600);
const depois = await js(`${cartaoPorTitulo("Travas do")}.getAttribute('aria-expanded')`);
ok("clique abre o ramo Travas", antes === "false" && depois === "true", `${antes} -> ${depois}`);
await foto("teste-1-ramo-aberto.png");

// 3. Roda do mouse dá zoom
let cam1 = await camera();
await cdp("Input.dispatchMouseEvent", { type: "mouseWheel", x: 720, y: 450, deltaX: 0, deltaY: -400 }); await espera(700);
let cam2 = await camera();
ok("roda do mouse dá zoom", cam1 !== cam2);

// 4. Arraste move a câmera (parte de um ponto vazio do canvas, achado na hora)
const vazio = await js(`(() => { for (const [x, y] of [[720, 800], [200, 760], [1200, 760], [720, 140], [100, 400]]) { const e = document.elementFromPoint(x, y); if (e && e.closest('#palco') && !e.closest('button, .caixa')) return { x, y, em: e.id || e.tagName }; } return null; })()`);
if (vazio) {
  await cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x: vazio.x, y: vazio.y });
  await cdp("Input.dispatchMouseEvent", { type: "mousePressed", x: vazio.x, y: vazio.y, button: "left", buttons: 1, clickCount: 1 });
  for (let i = 1; i <= 8; i++) { await cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x: vazio.x + i * 25, y: vazio.y - i * 10, button: "left", buttons: 1 }); await espera(30); }
  await cdp("Input.dispatchMouseEvent", { type: "mouseReleased", x: vazio.x + 200, y: vazio.y - 80, button: "left", clickCount: 1 }); await espera(500);
}
let cam3 = await camera();
ok("arraste move a câmera", Boolean(vazio) && cam2 !== cam3, vazio ? `a partir de ${vazio.x},${vazio.y} em ${vazio.em}` : "nenhum ponto vazio achado");

// 5. Tecla 0 enquadra
await tecla("0", "Digit0", 48, "0"); await espera(1300);
let cam4 = await camera();
ok("tecla 0 enquadra", cam3 !== cam4);

// 6. Tab leva o foco a um nó; espaço abre e fecha; Enter abre o painel; Esc fecha
await js(`${cartaoPorTitulo("Modelo de neg")}.focus()`);
const exp0 = await js(`document.activeElement.getAttribute('aria-expanded')`);
await tecla(" ", "Space", 32, " "); await espera(1300);
const exp1 = await js(`${cartaoPorTitulo("Modelo de neg")}.getAttribute('aria-expanded')`);
ok("espaço abre o nó em foco", exp0 === "false" && exp1 === "true", `${exp0} -> ${exp1}`);
await tecla("Enter", "Enter", 13, "\r"); await espera(1000);
const painel1 = await js(`document.body.classList.contains('painel-aberto') || !document.getElementById('painel').hasAttribute('inert')`);
const tituloPainel = await js(`document.getElementById('p-titulo').textContent`);
ok("Enter abre o painel de detalhe", painel1 === true, tituloPainel);
await foto("teste-2-painel.png");
await tecla("Escape", "Escape", 27); await espera(700);
const painel2 = await js(`document.getElementById('painel').hasAttribute('inert')`);
ok("Esc fecha o painel", painel2 === true);

// 7. Setas mudam o foco entre irmãos
await js(`${cartaoPorTitulo("Modelo de neg")}.focus()`);
await tecla("ArrowRight", "ArrowRight", 39); await espera(400);
const focoDir = await js(`document.activeElement.textContent.slice(0, 60)`);
ok("seta para a direita muda o foco", !focoDir.includes("Modelo de neg"), focoDir.trim().replace(/\s+/g, " "));

// 8. Lente CTO apaga nós
c = await centro(`[...document.querySelectorAll('[data-lente]')].find(b => b.dataset.lente === 'cto')`);
await clique(c.x, c.y); await espera(700);
const apagados = await js(`document.querySelectorAll('.apagado').length`);
ok("lente CTO apaga os nós de CEO", apagados > 0, `${apagados} apagados`);
c = await centro(`[...document.querySelectorAll('[data-lente]')].find(b => b.dataset.lente === 'todos')`);
if (c) { await clique(c.x, c.y); await espera(500); }
const apagados2 = await js(`document.querySelectorAll('.apagado').length`);
ok("lente Todos devolve os nós", apagados2 === 0, `${apagados2} apagados`);

// 9. Legenda: clique numa tarja destaca os nós daquele status
c = await centro(`document.querySelector('#legenda [data-st]')`);
if (c) { await clique(c.x, c.y); await espera(1500); }
const sel = await js(`document.querySelectorAll('.apagado').length`);
ok("clique na tarja da legenda filtra por status", c && sel > 0, `${sel} apagados`);
if (c) { await clique(c.x, c.y); await espera(700); }

// 10. Caminho crítico: abre, avança com a seta, volta, sai
c = await centro(`document.getElementById('b-caminho')`);
await clique(c.x, c.y); await espera(2600);
const modo = await js(`document.body.classList.contains('modo-caminho')`);
const p1 = await js(`document.getElementById('f-n').textContent + ' | ' + document.getElementById('f-t').textContent`);
ok("botão Caminho crítico entra no modo guiado", modo === true, p1);
await foto("teste-3-caminho-1.png");
await tecla("ArrowRight", "ArrowRight", 39); await espera(2400);
const p2 = await js(`document.getElementById('f-n').textContent + ' | ' + document.getElementById('f-t').textContent`);
ok("seta avança para o passo 2", p1 !== p2, p2);
c = await centro(`document.getElementById('f-prox')`);
await clique(c.x, c.y); await espera(2400);
const p3 = await js(`document.getElementById('f-n').textContent + ' | ' + document.getElementById('f-t').textContent`);
ok("botão próximo avança para o passo 3", p2 !== p3, p3);
await foto("teste-4-caminho-3.png");
c = await centro(`document.getElementById('f-sair')`);
await clique(c.x, c.y); await espera(900);
ok("sair encerra o modo guiado", (await js(`document.body.classList.contains('modo-caminho')`)) === false);

// 11. Abrir tudo e fechar tudo
c = await centro(`document.getElementById('b-abrir')`); await clique(c.x, c.y); await espera(2200);
const abertos = await js(`document.querySelectorAll('button.cartao[aria-expanded="true"]').length`);
ok("abrir tudo", abertos >= 8, `${abertos} ramos abertos`);
await foto("teste-5-tudo.png");
const sobre = await js(`(() => { const r = [...document.querySelectorAll('.caixa')].filter(e => e.offsetParent).map(e => e.getBoundingClientRect()); let n = 0; for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) { const a = r[i], b = r[j]; if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) n++; } return n + ' de ' + r.length; })()`);
ok("nenhuma caixa sobreposta com tudo aberto", sobre.startsWith("0 "), sobre + " caixas");
c = await centro(`document.getElementById('b-fechar')`); await clique(c.x, c.y); await espera(1500);
const abertos2 = await js(`document.querySelectorAll('button.cartao[aria-expanded="true"]').length`);
ok("fechar tudo", abertos2 <= 1, `${abertos2} abertos`);

ok("nenhum erro de JavaScript durante o teste", erros.length === 0, erros.slice(0, 3).join(" ; "));
console.log(res.join("\n"));
ws.close(); chrome.kill();
process.exit(0);
