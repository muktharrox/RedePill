// Testes da página de conceito num Chrome sem interface (protocolo DevTools). Sem dependências.
//   node testar-pagina.mjs             monta tudo; roda base, integracao e s1 a s8 em index.html (porta 9350)
//                                      e depois testes/site.mjs em site.html e porta.html (porta 9360)
//   node testar-pagina.mjs --secao N   monta teste-sN.html e roda só testes/sN.mjs (porta 9350 + N, perfil próprio)
//   node testar-pagina.mjs --site      monta site.html e porta.html e roda só testes/site.mjs (porta 9360)
//   node testar-pagina.mjs --base      monta teste-base.html (seção 5 + cascas das outras) e roda só testes/base.mjs (porta 9359).
//                                      Não depende das seções em edição: é o teste da fundação.
// As capturas vão para logs/ver/. O núcleo (abrir, navegar, avaliar, capturar) está em testes/nucleo.mjs.
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { abrir, PASTA } from "./testes/nucleo.mjs";

const i = process.argv.indexOf("--secao");
const secao = i > -1 ? Number(process.argv[i + 1]) : null;
const soSite = process.argv.includes("--site");
const soBase = process.argv.includes("--base");
if (secao !== null && !(secao >= 1 && secao <= 8)) { console.log("Uso: node testar-pagina.mjs [--secao N | --site | --base], com N de 1 a 8"); process.exit(2); }

// Monta antes de testar, para nunca testar uma versão velha
const montar = spawnSync("python", ["montar.py", ...(secao ? ["--so", String(secao)] : soBase ? ["--base"] : soSite ? ["--site"] : [])], { cwd: PASTA, encoding: "utf8" });
if (montar.status !== 0) { console.log("FALHA ao montar:", montar.stderr || montar.error?.message); process.exit(1); }

const rodadas = soBase
  ? [{ arquivo: "teste-base.html", porta: 9359, perfil: "redepill-teste-base", modulos: ["base"] }]
  : secao
  ? [{ arquivo: `teste-s${secao}.html`, porta: 9350 + secao, perfil: `redepill-teste-s${secao}`, modulos: [`s${secao}`] }]
  : [
    ...(soSite ? [] : [{ arquivo: "index.html", porta: 9350, perfil: "redepill-teste-todas", modulos: ["base", "integracao", "s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"] }]),
    { arquivo: "site.html", porta: 9360, perfil: "redepill-teste-site", modulos: ["site"] },
  ];

const inicio = Date.now();
const todos = [];
for (const r of rodadas) {
  const t = await abrir(r);
  for (const nome of r.modulos) {
    const mod = await import(pathToFileURL(join(PASTA, "testes", `${nome}.mjs`)).href);
    await t.reiniciar();
    try {
      await mod.default(t);
    } catch (e) {
      t.ok(`${nome}: o teste quebrou no meio`, false, String(e?.stack || e).split("\n").slice(0, 2).join(" "));
    }
  }
  t.ok(`${r.arquivo}: nenhum erro de JavaScript durante o teste`, t.erros.length === 0, t.erros.slice(0, 3).join(" ; "));
  await t.fechar();
  todos.push(...t.res);
}

const passou = todos.filter((l) => l.startsWith("PASSOU")).length;
const falhou = todos.length - passou;
console.log(todos.join("\n"));
console.log(`\n${rodadas.map((r) => r.arquivo).join(" + ")} · ${passou} passaram, ${falhou} falharam · ${Math.round((Date.now() - inicio) / 1000)} s`);
process.exit(falhou ? 1 : 0);
