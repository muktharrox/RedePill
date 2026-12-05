/* Consolidados RedePill: monta, no próprio navegador, tudo que é repetido nos três documentos.
   Entrada (gravada pelo tools/montar.py no fim do HTML): window.DOC, window.GLOSSARIO, window.PAGINAS.
   Gera: capa, "Como ler", sumário, abertura de cada capítulo, caixas "Em português claro" e glossário final.
   Quando termina, marca <html data-pronto="1"> e deixa um resumo em window.RELATORIO. */
(function () {
  "use strict";
  var DOC = window.DOC, GL = window.GLOSSARIO || [], PG = window.PAGINAS || {};
  var g = {}; GL.forEach(function (e) { g[e.k] = e; });
  var faltando = {}, usados = {}, ordemUso = [];

  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function pg(id) { var v = PG[id]; if (v == null) v = PG[id.replace(/-/g, "")]; return v == null ? "00" : v; }
  function doisDig(n) { n = String(n); return n.length < 2 ? "0" + n : n; }
  function ponto(s) { s = String(s || "").trim(); return !s ? "" : (/[.!?…:]["'”’»)\]]*$/.test(s) ? s : s + "."); }
  function nrm(s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9+]+/g, " ").trim(); }
  function maiuscula(s) { s = String(s || ""); return s.charAt(0).toUpperCase() + s.slice(1); }
  var marca = '<span class="marca-texto">RedePill<i></i></span>';

  var jaExplicado = {};
  // Formato único de cada linha: "Termo. Nome por extenso. O que é. Exemplo: ..."
  // Na primeira vez no documento: definição e exemplo. Nos capítulos seguintes: só a definição (o exemplo fica no glossário).
  function linhaDic(item) {
    var e = item.e, tx = item.texto || "";
    var nT = nrm(e.termo), nX = nrm(tx), nome = String(e.nome || "").trim();
    // marcado no texto com outro nome: só quando as palavras de um não estão contidas nas do outro
    // ("Patrocínio de valor fixo" e "Patrocínio fixo" contam como o mesmo nome)
    function pals(x) { return x.split(" ").filter(Boolean).map(function (w) { return w.replace(/s$/, ""); }); }
    function contido(a, b) { var B = pals(b); return pals(a).every(function (w) { return B.indexOf(w) >= 0; }); }
    var outroNome = nX && !contido(nT, nX) && !contido(nX, nT);
    var h;
    if (outroNome) {
      h = "<p><b>" + esc(maiuscula(tx)) + '.</b> <span class="ext">No glossário: ' + esc(e.termo) + ".</span>";
    } else {
      // "nome" que só estende o termo ("Parecer jurídico formal de 32 perguntas") vira a própria cabeça da linha;
      // "nome" entre parênteses depois do termo vira o complemento; o resto ("Customer Acquisition Cost (...)") segue como complemento.
      var cabeca = e.termo, resto = nome;
      if (nrm(nome).indexOf(nT) === 0 && nome.length >= e.termo.length) {
        resto = nome.slice(e.termo.length).replace(/^[\s·:,–-]+/, "");
        var par = /^\((.*)\)$/.exec(resto);
        if (par) resto = maiuscula(par[1]);
        else if (resto) { cabeca = nome; resto = ""; }
      }
      h = "<p><b>" + esc(maiuscula(cabeca)) + ".</b>";
      if (resto && nrm(resto) !== nT) h += ' <span class="ext">' + esc(ponto(resto)) + "</span>";
    }
    h += " " + esc(ponto(e.o_que_e));
    if (e.exemplo && !jaExplicado[e.k]) h += ' <span class="ex">' + esc(ponto(e.exemplo)) + "</span>";
    jaExplicado[e.k] = 1;
    return h + "</p>";
  }
  function caixaDic(lista) {
    var cls = "dic" + (lista.length >= 4 ? " multi" : "") + (lista.length >= 7 ? " partivel" : "");
    return el("div", cls, '<span class="dic-rot">Em português claro</span><div class="dic-cols">' + lista.map(linhaDic).join("") + "</div>");
  }

  /* ---------- capítulos: corpo, termos, abertura ---------- */
  var caps = [].slice.call(document.querySelectorAll("section.cap"));
  var total = caps.length;
  var infoCaps = [];

  caps.forEach(function (cap) {
    var n = cap.getAttribute("data-num"), n2 = doisDig(n);
    cap.id = "cap-" + n;
    var corpo = el("div", "corpo pg-cap-" + n);
    while (cap.firstChild) corpo.appendChild(cap.firstChild);
    cap.appendChild(corpo);

    [].slice.call(corpo.querySelectorAll("h4")).forEach(function (h) {
      var d = el("div", ("h4 " + h.className).trim(), h.innerHTML);
      h.parentNode.replaceChild(d, h);
    });
    [].slice.call(corpo.querySelectorAll(".onda")).forEach(function (o) {
      var q = o.querySelector(":scope > .quando"), b = o.querySelector(":scope > b");
      if (!b) return;
      if (!q) { q = el("span", "quando", "&nbsp;"); o.insertBefore(q, o.firstChild); }
      var txt = el("div", "onda-txt");
      [].slice.call(o.childNodes).forEach(function (c) { if (c !== q && c !== b) txt.appendChild(c); });
      o.appendChild(q); o.appendChild(b); o.appendChild(txt);
    });
    var h2s = [].slice.call(corpo.querySelectorAll("h2"));
    h2s.forEach(function (h, j) { if (!h.id) h.id = "cap-" + n + "-s" + (j + 1); });

    var vistos = {}, novos = [], pend = [];
    [].slice.call(corpo.children).forEach(function (b) {
      var termos = [].slice.call(b.querySelectorAll(".t[data-g]"));
      if (b.matches && b.matches(".t[data-g]")) termos.unshift(b);
      var add = [];
      termos.forEach(function (t) {
        var k = t.getAttribute("data-g");
        if (!usados[k]) { usados[k] = []; ordemUso.push(k); }
        if (usados[k].indexOf(n) < 0) usados[k].push(n);
        if (vistos[k]) return;
        vistos[k] = 1;
        if (!g[k]) { faltando[k] = 1; return; }
        t.classList.add("novo"); add.push({ e: g[k], texto: t.textContent.replace(/\s+/g, " ").trim() }); novos.push(g[k]);
      });
      var titulo = /^H[1-6]$/.test(b.tagName) || (b.classList && b.classList.contains("h4"));
      if (titulo) { pend = pend.concat(add); return; }
      add = pend.concat(add); pend = [];
      if (add.length) b.insertAdjacentElement("afterend", caixaDic(add));
    });
    if (pend.length) corpo.appendChild(caixaDic(pend));

    var fontesCap = "";
    [].slice.call(corpo.querySelectorAll(":scope > p.fontes")).forEach(function (f) {
      fontesCap = f.textContent.replace(/^\s*Fontes:\s*/i, "").trim(); f.parentNode.removeChild(f);
    });
    var lista = h2s.map(function (h) {
      return '<li><a href="#' + h.id + '"><span>' + esc(h.textContent.trim()) + '</span></a><span class="num">' + pg(h.id) + "</span></li>";
    }).join("");
    var MAXC = 14;
    var chips = novos.slice(0, MAXC).map(function (e) { return "<span>" + esc(maiuscula(e.termo)) + "</span>"; }).join("");
    if (novos.length > MAXC) chips += "<span>+" + (novos.length - MAXC) + "</span>";
    var ab = el("div", "abertura",
      '<div class="ab-img"><img src="img/' + DOC.prefixo + "-" + n2 + '.jpg" alt=""></div>' +
      '<div class="ab-topo">' + marca + '<span class="capa-conf">Consolidado de ' + esc(DOC.titulo) + "</span></div>" +
      '<div class="ab-txt"><div class="ab-num">' + n2 + '</div><span class="kicker">Capítulo ' + n + " de " + total + "</span>" +
      "<h1>" + esc(cap.getAttribute("data-titulo")) + '</h1><p class="ab-perg">' + esc(cap.getAttribute("data-pergunta")) + "</p></div>" +
      '<div class="ab-base"><div><div class="h5">Neste capítulo</div><ul class="ab-lista">' + lista + "</ul></div>" +
      (chips ? '<div><div class="h5">Termos explicados aqui</div><div class="ab-termos">' + chips + "</div></div>" : "<div></div>") + "</div>" +
      (fontesCap ? '<p class="ab-fontes"><b>Fontes deste capítulo</b> ' + esc(fontesCap) + "</p>" : ""));
    cap.insertBefore(ab, corpo);
    infoCaps.push({ n: n, n2: n2, titulo: cap.getAttribute("data-titulo"), pergunta: cap.getAttribute("data-pergunta"), termos: novos.length });
  });

  /* ---------- capa, como ler, sumário ---------- */
  var frente = document.getElementById("frente");
  var serie = ["Vendas", "Marketing", "Produto"];
  var capa = el("div", "capa",
    '<img src="img/' + DOC.prefixo + '-00-capa.jpg" alt="">' +
    '<div class="capa-topo">' + marca + '<span class="capa-conf">Documento interno · confidencial</span></div>' +
    '<div class="capa-titulo"><span class="kicker">Consolidado estratégico · documento ' + DOC.n + " de 3</span>" +
    "<h1>" + esc(DOC.titulo) + '</h1><p class="sub">' + esc(DOC.sub) + '</p><span class="data">' + esc(DOC.data) + "</span></div>" +
    '<div class="capa-pe"><div class="serie">' + serie.map(function (s) { return "<span" + (s === DOC.titulo ? ' class="atual"' : "") + ">" + s + "</span>"; }).join("") +
    "</div><span>Imagens ilustrativas geradas por IA</span></div>");
  frente.appendChild(capa);

  var trio = [
    ["Vendas", "Documento 1", "Como vender, o que dizer, quanto cobrar e que números acompanhar."],
    ["Marketing", "Documento 2", "Para quem falar, com qual marca e mensagem, por quais canais e em que ordem."],
    ["Produto", "Documento 3", "O que construir, em que ordem, com quais regras e quais riscos."]
  ].map(function (t) { return '<div' + (t[0] === DOC.titulo ? ' class="atual"' : "") + "><small>" + t[1] + "</small><b>" + t[0] + "</b>" + t[2] + "</div>"; }).join("");

  var nTermos = ordemUso.filter(function (k) { return g[k]; }).length;
  var ler = el("section", "frente",
    '<span class="kicker">Antes de começar</span><h1 id="como-ler">Como ler este documento</h1>' +
    '<p class="lead">' + esc(DOC.sobre) + "</p>" +
    '<div class="ler-grade">' +
    '<div class="ler-bloco"><div class="h3">Cada capítulo responde a uma pergunta</div><p>A abertura do capítulo mostra a pergunta, as seções e os termos novos. A primeira caixa, "Em 30 segundos", traz o resumo. Quem tem pouco tempo lê só as aberturas e os resumos.</p></div>' +
    '<div class="ler-bloco"><div class="h3">Todo termo técnico é explicado na hora</div><p>Na primeira vez que um termo aparece no capítulo, ele vem <span class="t novo">marcado assim</span>. Logo abaixo do bloco, a caixa "Em português claro" diz o que ele é. Na primeira vez no documento, a caixa traz também um exemplo. Os ' + nTermos + " termos estão reunidos no glossário do fim.</p></div>" +
    '<div class="ler-bloco"><div class="h3">As caixas coloridas</div><div class="legenda">' +
    '<div><i style="background:#0A7F55"></i><span><b>Regra.</b> Não se quebra.</span></div>' +
    '<div><i style="background:#C81E3A"></i><span><b>Proibido.</b> O que não pode ser dito nem feito.</span></div>' +
    '<div><i style="background:#FF8A3D"></i><span><b>Atenção.</b> Risco ou cuidado.</span></div>' +
    '<div><i style="background:#2340FF"></i><span><b>Exemplo.</b> Um caso prático.</span></div>' +
    '<div><i style="background:#101114"></i><span><b>Decisão dos sócios.</b> Depende de vocês.</span></div>' +
    '<div><i style="background:#fff;border:1pt dashed #8A8F99"></i><span><b>Ainda não validado.</b> Hipótese ou estimativa.</span></div>' +
    "</div></div>" +
    '<div class="ler-bloco"><div class="h3">De onde vem o conteúdo</div><p>' + esc(DOC.origem) + "</p><p>No pé da abertura de cada capítulo está a lista das fontes usadas. Códigos pequenos como " + '<span class="ref">DEC-014</span>' + " apontam a decisão ou o registro original, para quem quiser conferir.</p></div>" +
    "</div>" +
    "<div class=\"h3\">Os três documentos da série</div><div class=\"trio\">" + trio + "</div>");
  frente.appendChild(ler);

  var itens = '<li class="extra"><span class="n">·</span><a href="#como-ler"><span class="tit">Como ler este documento</span></a><span class="pg">' + pg("como-ler") + "</span></li>";
  itens += infoCaps.map(function (c) {
    return '<li><span class="n">' + c.n2 + '</span><a href="#cap-' + c.n + '"><span class="tit">' + esc(c.titulo) + '</span><span class="perg">' + esc(c.pergunta) + '</span></a><span class="pg">' + pg("cap-" + c.n) + "</span></li>";
  }).join("");
  itens += '<li class="extra"><span class="n">·</span><a href="#glossario"><span class="tit">Glossário: os ' + nTermos + ' termos em ordem alfabética</span></a><span class="pg">' + pg("glossario") + "</span></li>";
  if ((DOC.divergencias || []).length) itens += '<li class="extra"><span class="n">·</span><a href="#divergencias"><span class="tit">Onde as fontes ainda divergem</span></a><span class="pg">' + pg("divergencias") + "</span></li>";
  itens += '<li class="extra"><span class="n">·</span><a href="#fontes-metodo"><span class="tit">Fontes e método</span></a><span class="pg">' + pg("fontes-metodo") + "</span></li>";
  frente.appendChild(el("section", "frente", '<span class="kicker">Sumário</span><h1 id="sumario">O que tem aqui</h1><ol class="sumario">' + itens + "</ol>"));

  /* ---------- glossário final ---------- */
  var fim = document.getElementById("fim");
  var chaves = ordemUso.filter(function (k) { return g[k]; });
  var semAcento = function (s) { return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase(); };
  chaves.sort(function (a, b) { return semAcento(g[a].termo).localeCompare(semAcento(g[b].termo), "pt"); });
  var html = "", letra = "";
  chaves.forEach(function (k) {
    var e = g[k], L = semAcento(e.termo).charAt(0);
    if (!/[A-Z]/.test(L)) L = "#";
    if (L !== letra) { letra = L; html += '<div class="gl-letra">' + L + "</div>"; }
    var capsUso = usados[k].map(Number).sort(function (a, b) { return a - b; });
    html += '<div class="gl-item"><div class="h4">' + esc(maiuscula(e.termo)) + "</div>" +
      (e.nome && e.nome.toLowerCase() !== String(e.termo).toLowerCase() ? '<p class="ext">' + esc(e.nome) + "</p>" : "") +
      '<p><span class="rot">O que é</span>' + esc(ponto(e.o_que_e)) + "</p>" +
      (e.exemplo ? '<p><span class="rot">Exemplo</span>' + esc(ponto(e.exemplo)) + "</p>" : "") +
      (e.no_redepill ? '<p><span class="rot">No RedePill</span>' + esc(ponto(e.no_redepill)) + "</p>" : "") +
      '<p class="onde">Aparece ' + (capsUso.length > 1 ? "nos capítulos " : "no capítulo ") + capsUso.join(", ").replace(/, (\d+)$/, " e $1") + "</p></div>";
  });
  fim.appendChild(el("section", "glossario",
    '<span class="kicker">Para consultar</span><h1 id="glossario">Glossário</h1>' +
    '<p class="lead">Os ' + nTermos + " termos técnicos, siglas e rótulos internos usados neste documento, em ordem alfabética. Cada um diz o que é, dá um exemplo e, quando existe, a regra do RedePill.</p>" +
    '<div class="gl-colunas">' + html + "</div>"));

  var divs = DOC.divergencias || [];
  if (divs.length) {
    fim.appendChild(el("section", "final",
      '<span class="kicker">Para acertar</span><h1 id="divergencias">Onde as fontes ainda divergem</h1>' +
      '<p class="lead">Os documentos de estratégia foram revisados, mas ainda trazem valores diferentes para o mesmo assunto em ' + divs.length + ' pontos. A tabela mostra cada caso, o valor que este consolidado usa e o que falta acertar.</p>' +
      '<table class="tabela compacta zebra tab-div"><colgroup><col style="width:16%"><col style="width:22%"><col style="width:22%"><col style="width:20%"><col style="width:20%"></colgroup><thead><tr><th>Assunto</th><th>Um documento diz</th><th>Outro diz</th><th>Este consolidado usa</th><th>O que fazer</th></tr></thead><tbody>' +
      divs.map(function (d) { return "<tr><th>" + esc(d.tema) + "</th><td>" + esc(d.lado_a) + "</td><td>" + esc(d.lado_b) + "</td><td>" + esc(d.adotado) + "</td><td>" + esc(d.o_que_fazer) + "</td></tr>"; }).join("") +
      "</tbody></table>"));
  }
  var li = function (x) { return "<tr><td>docs2.0/" + esc(x) + "</td></tr>"; };
  fim.appendChild(el("section", "final",
    '<span class="kicker">Bastidores</span><h1 id="fontes-metodo">Fontes e método</h1>' +
    '<div class="duas"><div>' +
    "<div class=\"h3\">Documentos da área</div><table class=\"tabela compacta\"><tbody>" + (DOC.fontes || []).map(li).join("") + "</tbody></table>" +
    "<div class=\"h3\">Documentos comuns</div><table class=\"tabela compacta\"><tbody>" + (DOC.comuns || []).map(li).join("") + "</tbody></table>" +
    "</div><div>" +
    "<div class=\"h3\">Como foi feito</div><ol class=\"passos\">" +
    "<li><b>Leitura</b><p>As fontes ao lado foram lidas inteiras, na versão de 05/12/2026, já revisada depois das quatro auditorias.</p></li>" +
    "<li><b>Consolidação</b><p>O conteúdo foi reorganizado em " + total + " capítulos, cada um respondendo a uma pergunta. Nada foi acrescentado: números, regras e roteiros vêm das fontes. Em caso de divergência, vale a tabela de números de 06_MODELO_NEGOCIO.</p></li>" +
    "<li><b>Termos</b><p>Os " + nTermos + " termos técnicos foram marcados no texto e explicados com definição e exemplo. Os exemplos que começam com \"Se\" são hipotéticos e servem só para explicar a conta.</p></li>" +
    "<li><b>Revisão</b><p>Cada capítulo foi conferido contra as fontes por um revisor e, depois, por um verificador independente, que tentou derrubar cada apontamento. " + ((DOC.revisao || {}).aplicadas ? "Dos " + DOC.revisao.achados + " apontamentos, " + DOC.revisao.aplicadas + " se confirmaram e foram corrigidos neste documento." : "") + "</p></li>" +
    "<li><b>Montagem</b><p>O PDF sai de um HTML impresso pelo Chromium. A montagem confere que todo termo marcado tem definição e que nenhum bloco passa da largura da página. As páginas foram revisadas uma a uma.</p></li>" +
    "</ol>" +
    "<div class=\"h3\">Imagens</div><p>As " + (total + 1) + " imagens foram geradas por inteligência artificial (Codex, modelo gpt-6.2-sol), em 1536 por 1024 pixels, sem ampliação. São ilustrativas: usam o conceito \"mundos em uma cápsula\" da marca e não mostram produto, remédio nem pessoa real.</p>" +
    "</div></div>"));

  window.RELATORIO = { doc: DOC.id, capitulos: total, termos: nTermos, semDefinicao: Object.keys(faltando), termosPorCapitulo: infoCaps.map(function (c) { return c.n + ":" + c.termos; }).join(" ") };
  function acabamento() {
    var MM = 96 / 25.4;
    var NB = String.fromCharCode(160), ZW = String.fromCharCode(8203);
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), nos = [], no;
    while ((no = w.nextNode())) nos.push(no);
    nos.forEach(function (t) {
      var pai = t.parentNode;
      if (!pai || /^(SCRIPT|STYLE)$/.test(pai.nodeName)) return;
      var v = t.nodeValue, r = v;
      // R$ e o número na mesma linha; número curto preso à palavra anterior ("Onda 0", "Fase 2")
      r = r.replace(/(R\$|US\$|£|€) (?=\d)/g, "$1" + NB);
      r = r.replace(/(\S) (\d{1,2}[A-Z]?)(?=$|[\s.,;:)\]])/g, "$1" + NB + "$2");
      // nomes de arquivo nos anexos: pode quebrar depois de _ e de /
      if (pai.closest && pai.closest(".final")) r = r.replace(/([_\/])(?=[A-Za-z0-9])/g, "$1" + ZW);
      if (r !== v) t.nodeValue = r;
      // nomes curtos com hífen ("ICP-Brasil", "Co-Rosto", "GLP-1") não quebram no hífen
      if (pai.closest && pai.closest(".corpo, .glossario") && /[A-ZÀ-Ý][A-Za-zÀ-ÿ0-9]{0,10}-[A-Za-zÀ-ÿ0-9]{1,10}/.test(t.nodeValue)) {
        var frag = document.createDocumentFragment(), resto = t.nodeValue, m, re = /[A-ZÀ-Ý][A-Za-zÀ-ÿ0-9]{0,10}-[A-Za-zÀ-ÿ0-9]{1,10}/;
        while ((m = re.exec(resto))) {
          frag.appendChild(document.createTextNode(resto.slice(0, m.index)));
          var sp = document.createElement("span"); sp.className = "nq-hifen"; sp.textContent = m[0]; frag.appendChild(sp);
          resto = resto.slice(m.index + m[0].length);
        }
        frag.appendChild(document.createTextNode(resto));
        pai.replaceChild(frag, t);
      }
    });
    // cartões lado a lado: rótulo e título com a mesma altura em toda a linha
    [].slice.call(document.querySelectorAll(".corpo .cards")).forEach(function (g) {
      var linhas = {};
      [].slice.call(g.children).forEach(function (c) { var k = Math.round(c.getBoundingClientRect().top); (linhas[k] = linhas[k] || []).push(c); });
      Object.keys(linhas).forEach(function (k) {
        ["etiqueta", "h4"].forEach(function (cls) {
          var els = linhas[k].map(function (c) { return c.querySelector(":scope > ." + cls); }).filter(Boolean);
          if (els.length < 2) return;
          var alt = Math.max.apply(null, els.map(function (e) { return e.getBoundingClientRect().height; }));
          els.forEach(function (e) { e.style.minHeight = alt + "px"; });
        });
      });
    });
    [].slice.call(document.querySelectorAll(".corpo .ref")).forEach(function (r) {
      var ant = r.previousSibling;
      if (ant && ant.nodeType === 3 && / $/.test(ant.nodeValue)) ant.nodeValue = ant.nodeValue.replace(/ $/, String.fromCharCode(160));
    });
    [].slice.call(document.querySelectorAll(".corpo table.tabela, .final table.tabela")).forEach(function (tb) {
      var linhas = [].slice.call(tb.querySelectorAll("tbody > tr"));
      var cab = tb.querySelectorAll("thead th");
      // coluna de números: o título acompanha o alinhamento à direita
      for (var c = 0; c < cab.length; c++) {
        var cel = linhas.map(function (l) { return l.children[c]; }).filter(Boolean);
        var numCol = cel.filter(function (x) { return x.classList.contains("num"); });
        if (!numCol.length) continue;
        // valor curto com número ("15 min", "R$ 99,90") fica à direita; frase ("Até 3 meses: pausar") vira texto comum
        var curto = numCol.every(function (x) { var t = x.textContent.trim(); return t.length <= 12 && /\d/.test(t); });
        if (curto && numCol.length === cel.length) cab[c].classList.add("num");
        if (!curto) numCol.forEach(function (x) { x.classList.remove("num"); });
      }
      // células curtas não quebram ("Onda 0", "4 a 10")
      [].slice.call(tb.querySelectorAll("tbody th, tbody td")).forEach(function (x) {
        if (!x.children.length && x.textContent.trim().length <= 12) x.classList.add("nq");
      });
      // se as células sem quebra fizeram a tabela passar da largura da página, volta a deixar quebrar
      var largura = tb.parentNode.getBoundingClientRect().width;
      if (tb.getBoundingClientRect().width > largura + 1) {
        [].slice.call(tb.querySelectorAll(".nq")).forEach(function (x) { x.classList.remove("nq"); });
        if (tb.getBoundingClientRect().width > largura + 1) tb.classList.add("quebra-num");
      }
      if (tb.getBoundingClientRect().height <= 60 * MM) tb.classList.add("junto");
    });
    [].slice.call(document.querySelectorAll(".corpo > ul, .corpo > ol, .corpo > .duas")).forEach(function (x) {
      if (x.getBoundingClientRect().height <= 50 * MM) x.classList.add("junto");
    });
    // caixa de termos depois de um bloco alto (tabela, cartões): pode ir inteira para a página seguinte,
    // em vez de ficar colada ao bloco e acabar partida ao meio
    [].slice.call(document.querySelectorAll(".corpo .dic")).forEach(function (d) {
      var ant = d.previousElementSibling;
      if (ant && ant.getBoundingClientRect().height > 40 * MM) d.classList.add("solta");
    });
    document.documentElement.setAttribute("data-pronto", "1");
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(acabamento, acabamento); else acabamento();
})();
