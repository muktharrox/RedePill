// Imprime estudo.html em PDF A4 pelo protocolo DevTools do Chrome sem interface.
// Espera as fontes (document.fonts.ready) e todas as imagens antes de imprimir.
// Uso: node imprimir.mjs <saida.pdf>
import { spawn } from "node:child_process";
import { writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const URL_DOC = "file:///C:/Projetos/RedePill/docs/entregas/estudo/estudo.html";
const SAIDA = process.argv[2];
if (!SAIDA) { console.log("uso: node imprimir.mjs <saida.pdf>"); process.exit(1); }
const PORTA = 9347;
const perfil = mkdtempSync(join(tmpdir(), "redepill-estudo-pdf-"));

const chrome = spawn(CHROME, [
  "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check", "--hide-scrollbars",
  "--allow-file-access-from-files", `--remote-debugging-port=${PORTA}`, `--user-data-dir=${perfil}`, "about:blank",
], { stdio: "ignore" });

const espera = (ms) => new Promise((r) => setTimeout(r, ms));
let alvo;
for (let i = 0; i < 60 && !alvo; i++) {
  await espera(250);
  try {
    const lista = await (await fetch(`http://127.0.0.1:${PORTA}/json`)).json();
    alvo = lista.find((t) => t.type === "page");
  } catch {}
}
if (!alvo) { console.log("FALHA: o Chrome não abriu"); chrome.kill(); process.exit(1); }

const ws = new WebSocket(alvo.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let seq = 0; const pend = new Map(); const erros = [];
ws.addEventListener("message", (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m.error ? { erro: m.error } : m.result); pend.delete(m.id); }
  if (m.method === "Runtime.exceptionThrown") erros.push(m.params.exceptionDetails.text);
  if (m.method === "Log.entryAdded" && m.params.entry.level === "error") erros.push(m.params.entry.text + " " + (m.params.entry.url || ""));
});
const cdp = (method, params = {}) => new Promise((r) => { const id = ++seq; pend.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
const js = async (expr) => (await cdp("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result?.value;

await cdp("Page.enable"); await cdp("Runtime.enable"); await cdp("Log.enable");
await cdp("Emulation.setEmulatedMedia", { media: "print" });
await cdp("Page.navigate", { url: URL_DOC });
for (let i = 0; i < 120; i++) {
  await espera(250);
  if ((await js("document.readyState")) === "complete") break;
}
const estado = await js(`(async () => {
  await document.fonts.ready;
  const imgs = [...document.images];
  await Promise.all(imgs.map(i => i.complete ? null : new Promise(r => { i.onload = i.onerror = r; })));
  await Promise.all(imgs.map(i => i.decode().catch(() => null)));
  const f = [...document.fonts].map(x => x.family + ' ' + x.style + ' ' + x.status);
  const larg = document.documentElement.clientWidth;
  const largos = [...document.querySelectorAll('body *')].filter(e => !e.closest('.abertura, .capa') && e.getBoundingClientRect().right > larg + 1)
    .slice(0, 8).map(e => e.tagName + '.' + e.className + ' ' + Math.round(e.getBoundingClientRect().right) + '/' + larg);
  return { largura: larg, rolagem: document.documentElement.scrollWidth, largos, fontes: f, imagens: imgs.map(i => i.naturalWidth + 'x' + i.naturalHeight), archivo: document.fonts.check('800 20px Archivo') };
})()`);
await espera(800);
const r = await cdp("Page.printToPDF", {
  printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false,
  marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0,
  generateTaggedPDF: true, generateDocumentOutline: true, transferMode: "ReturnAsBase64",
});
if (r.erro || !r.data) { console.log("FALHA no printToPDF", JSON.stringify(r.erro)); }
else writeFileSync(SAIDA, Buffer.from(r.data, "base64"));
console.log(JSON.stringify({ saida: SAIDA, ...estado, erros }, null, 0));
ws.close(); chrome.kill();
await espera(500);
try { rmSync(perfil, { recursive: true, force: true }); } catch {}
