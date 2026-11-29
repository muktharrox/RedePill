// Núcleo dos testes: abre um Chrome sem interface pelo protocolo DevTools, navega, avalia, clica e tira capturas.
// Usado por testar-pagina.mjs. Cada execução tem porta e perfil próprios, então várias podem rodar ao mesmo tempo.
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const PASTA = join(dirname(fileURLToPath(import.meta.url)), "..");
export const SAIDA = join(PASTA, "logs", "ver");
const CHROMES = [
  process.env.CHROME,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
].filter(Boolean);

export const espera = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Abre o Chrome com a página e devolve o objeto `t` usado pelos testes.
 * @param {{arquivo: string, porta: number, perfil: string}} op
 */
export async function abrir({ arquivo, porta, perfil }) {
  const chromeExe = CHROMES.find((c) => existsSync(c));
  if (!chromeExe) throw new Error("Chrome não encontrado. Defina a variável CHROME com o caminho do chrome.exe.");
  const dirPerfil = join(tmpdir(), perfil);
  mkdirSync(SAIDA, { recursive: true });
  try { rmSync(dirPerfil, { recursive: true, force: true }); } catch {}
  const URL_PAG = pathToFileURL(join(PASTA, arquivo)).href;

  const chrome = spawn(chromeExe, [
    "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check", "--hide-scrollbars",
    "--mute-audio", `--remote-debugging-port=${porta}`, `--user-data-dir=${dirPerfil}`,
    "--window-size=1440,900", "about:blank",
  ], { stdio: "ignore" });

  let alvo;
  for (let i = 0; i < 60 && !alvo; i++) {
    await espera(250);
    try {
      const lista = await (await fetch(`http://127.0.0.1:${porta}/json/list`)).json();
      alvo = lista.find((x) => x.type === "page");
    } catch {}
  }
  if (!alvo) { chrome.kill(); throw new Error(`O Chrome não abriu na porta ${porta}.`); }

  const ws = new WebSocket(alvo.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r));
  let seq = 0;
  const pend = new Map();
  const ouvintes = new Map();
  const erros = [];
  ws.addEventListener("message", (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result ?? m.error); pend.delete(m.id); }
    if (m.method === "Runtime.exceptionThrown") erros.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") erros.push("console.error: " + m.params.args.map((a) => a.value ?? a.description).join(" "));
    if (m.method === "Log.entryAdded" && m.params.entry.level === "error" && !/fonts\.(googleapis|gstatic)/.test(m.params.entry.url || "")) erros.push("log: " + m.params.entry.text + " " + (m.params.entry.url || ""));
    const fn = m.method && ouvintes.get(m.method);
    if (fn) { ouvintes.delete(m.method); fn(m.params); }
  });
  const cdp = (method, params = {}) => new Promise((r) => { const id = ++seq; pend.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
  const proximo = (method, ms = 15000) => new Promise((r) => { ouvintes.set(method, r); setTimeout(() => { ouvintes.delete(method); r(null); }, ms); });

  const js = async (expr) => {
    const r = await cdp("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
    if (r?.exceptionDetails) throw new Error("Erro ao avaliar no teste: " + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
    return r?.result?.value;
  };

  await cdp("Runtime.enable"); await cdp("Page.enable"); await cdp("Log.enable");

  const res = [];
  const t = {
    cdp, js, espera, erros, res, porta, url: URL_PAG,
    tamanho: { largura: 1440, altura: 900 },

    /** Registra um resultado. */
    ok(nome, passou, detalhe = "") { res.push(`${passou ? "PASSOU" : "FALHOU"}  ${nome}${detalhe ? "  (" + detalhe + ")" : ""}`); return passou; },

    /** Carrega (ou recarrega) a página e espera o evento load. */
    async carregar() {
      const fim = proximo("Page.loadEventFired");
      await cdp("Page.navigate", { url: URL_PAG });
      await fim;
      await espera(900);
    },
    async recarregar() {
      const fim = proximo("Page.loadEventFired");
      await cdp("Page.reload", {});
      await fim;
      await espera(900);
    },

    /** Muda o tamanho da janela. 390 de largura emula celular. */
    async tela(largura, altura = largura <= 600 ? 844 : 900) {
      t.tamanho = { largura, altura };
      await cdp("Emulation.setDeviceMetricsOverride", { width: largura, height: altura, deviceScaleFactor: 1, mobile: largura <= 600 });
      await espera(400);
    },

    /** Volta ao estado inicial: 1440, Ele, neutro, letra, sem pausa, aprovações zeradas. */
    async reiniciar() {
      await t.tela(1440, 900);
      if (await js("location.href") !== URL_PAG) await t.carregar();
      await js("(() => { try { localStorage.clear(); sessionStorage.clear(); } catch (e) {} })()");
      await t.recarregar();
    },

    /** Captura. Sem `clip`, a área visível. Com `clip`, um recorte da página (coordenadas da página). */
    async foto(nome, clip) {
      const p = { format: "png" };
      if (clip && clip.vp) { const { vp, ...c } = clip; p.clip = { ...c, scale: 1 }; }
      else if (clip) { p.clip = { ...clip, scale: 1 }; p.captureBeyondViewport = true; }
      const r = await cdp("Page.captureScreenshot", p);
      writeFileSync(join(SAIDA, nome), Buffer.from(r.data, "base64"));
      return join(SAIDA, nome);
    },

    mouse: (type, x, y, extra = {}) => cdp("Input.dispatchMouseEvent", { type, x, y, ...extra }),
    async clique(x, y) {
      await t.mouse("mouseMoved", x, y);
      await t.mouse("mousePressed", x, y, { button: "left", buttons: 1, clickCount: 1 });
      await t.mouse("mouseReleased", x, y, { button: "left", clickCount: 1 });
    },
    /** Tecla. Enter e Espaço geram o caractere, então ativam botões. */
    async tecla(key, opcoes = {}) {
      const mapa = { Enter: [13, "\r"], " ": [32, " "], Escape: [27], Tab: [9], ArrowDown: [40], ArrowUp: [38], ArrowLeft: [37], ArrowRight: [39], Home: [36], End: [35] };
      const [vk, text] = mapa[key] || [0];
      const code = key === " " ? "Space" : key;
      const mods = opcoes.shift ? 8 : 0;
      await cdp("Input.dispatchKeyEvent", { type: text ? "keyDown" : "rawKeyDown", key, code, windowsVirtualKeyCode: vk, text, modifiers: mods });
      await cdp("Input.dispatchKeyEvent", { type: "keyUp", key, code, windowsVirtualKeyCode: vk, modifiers: mods });
    },
    /** Rola o elemento para a tela (sem rolagem suave) e devolve o retângulo dele na tela. */
    async mostrar(sel, bloco = "center") {
      await js(`document.querySelector(${JSON.stringify(sel)}).scrollIntoView({ block: "${bloco}", behavior: "instant" })`);
      await espera(450);
      return js(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height, l: r.left, t: r.top }; })()`);
    },
    async cliqueEm(sel) { const c = await t.mostrar(sel); await t.clique(c.x, c.y); return c; },
    /** Rola a página inteira, para carregar imagens com loading="lazy". */
    async percorrer() {
      const alt = await js(`document.documentElement.scrollHeight`);
      for (let y = 0; y < alt; y += 600) { await js(`window.scrollTo({ top: ${y}, behavior: "instant" })`); await espera(120); }
      await js(`window.scrollTo({ top: 0, behavior: "instant" })`); await espera(500);
    },
    imagensRuins: (dentro = "body") => js(`[...document.querySelectorAll(${JSON.stringify(dentro + " img")})].filter(i => i.getAttribute('src') && i.getClientRects().length && (!i.complete || i.naturalWidth === 0)).map(i => i.getAttribute('src'))`),
    larguraOk: async () => { const r = await js(`({ doc: document.documentElement.scrollWidth, tela: innerWidth })`); return { ok: r.doc <= r.tela, txt: `${r.doc} de ${r.tela}` }; },

    /** Põe a página num estado: { linha, mundo, pausa }. Usa o RP, como o Helio faria pelo cabeçalho. */
    async estado({ linha, mundo, pausa } = {}) {
      await js(`(() => {
        ${linha ? `RP.escolherLinha(${JSON.stringify(linha)});` : ""}
        ${mundo ? `RP.escolherMundo(${JSON.stringify(mundo)}, "teste");` : ""}
        ${pausa != null ? `if (document.documentElement.classList.contains("sem-movimento") !== ${!!pausa}) document.querySelector("[data-pausar]").click();` : ""}
      })()`);
      await espera(700);
    },

    /**
     * Captura o palco da seção N num estado e grava em logs/ver/palco-N-<largura>-<linha>-<mundo>.png
     * Devolve o caminho do arquivo.
     */
    async capturar(n, { largura = 1440, linha = "ele", mundo = "neutro", esperar = 900 } = {}) {
      if (t.tamanho.largura !== largura) await t.tela(largura);
      await t.estado({ linha, mundo });
      const sel = `#s${n} .palco`;
      await t.mostrar(sel);
      await espera(esperar);
      await js(`(() => { let s = document.getElementById('cap-estilo'); if (!s) { s = document.createElement('style'); s.id = 'cap-estilo'; s.textContent = '.cabecalho, .aviso, .pular, .troca { visibility: hidden !important; }'; document.head.append(s); } })()`);
      const p = await js(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: r.left, y: r.top + scrollY, width: r.width, height: r.height, cabe: r.top >= 0 && r.bottom <= innerHeight }; })()`);
      const cabe = p.cabe; delete p.cabe;
      const nome = `palco-${n}-${largura}-${linha}-${mundo}.png`;
      const arq = await t.foto(nome, cabe ? { ...p, vp: true } : p);
      await js(`document.getElementById('cap-estilo')?.remove()`);
      return arq;
    },

    /**
     * Carga da seção N em 1440 e em 390: sem erro de JavaScript, sem imagem quebrada na seção e sem rolagem horizontal.
     * Termina de volta em 1440.
     */
    async cargaSecao(n) {
      for (const [w, h] of [[1440, 900], [390, 844]]) {
        const antes = erros.length;
        await t.tela(w, h);
        await t.recarregar();
        // Rola só pela seção, para carregar as imagens dela
        const faixa = await js(`(() => { const r = document.getElementById('s${n}').getBoundingClientRect(); return { de: Math.round(r.top + scrollY), ate: Math.round(r.bottom + scrollY) }; })()`);
        for (let y = faixa.de; y < faixa.ate; y += 500) { await js(`window.scrollTo({ top: ${y}, behavior: "instant" })`); await espera(120); }
        await t.mostrar(`#s${n} .palco`);
        await espera(300);
        const ruins = await t.imagensRuins(`#s${n}`);
        const larg = await t.larguraOk();
        t.ok(`s${n}. carga em ${w} sem erro, sem imagem quebrada e sem rolagem horizontal`,
          erros.length === antes && ruins.length === 0 && larg.ok,
          `${erros.length - antes} erros${erros.length > antes ? ": " + erros.slice(antes, antes + 2).join(" ; ") : ""}; ${ruins.length} imagens ruins${ruins.length ? ": " + ruins.join(", ") : ""}; largura ${larg.txt}`);
      }
      await t.tela(1440, 900);
      await t.recarregar();
    },

    async fechar() {
      try {
        const v = await (await fetch(`http://127.0.0.1:${porta}/json/version`)).json();
        const b = new WebSocket(v.webSocketDebuggerUrl);
        await new Promise((r, x) => { b.addEventListener("open", r); b.addEventListener("error", x); });
        b.send(JSON.stringify({ id: 1, method: "Browser.close" }));
        await espera(400);
      } catch {}
      try { ws.close(); } catch {}
      try { chrome.kill(); } catch {}
    },
  };
  await t.carregar();
  return t;
}
