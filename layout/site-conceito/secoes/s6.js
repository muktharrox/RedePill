/* Seção 6 · Preços · dono: agente da seção 6.
   Seção de confiança: um gesto de chegada, uma vez (degraus, seta, objetos); depois, nada se move.
   O mundo troca a imagem da cápsula (coluna no computador, domo no celular); o acrílico muda de cor
   pelo CSS (--mundo-luz). A troca da imagem leva 200 ms (some em 100, volta em 100);
   com RP.semMov() é imediata. Preço, textos e estrutura nunca mudam.
   Mundo "Em breve" (RP.MUNDOS[id].disponivel === false): a caixa de aviso acima das etapas aparece
   (o CSS lê html[data-disponivel]); aqui só escrevemos o texto. Nada trata um mundo pelo nome. */
RP.secao(6, (raiz) => {
  "use strict";
  const imagens = [...raiz.querySelectorAll("[data-s6-capsula]")];
  const MEIA = 100; // metade dos 200 ms
  let relogio = null;

  const fonte = (mundo) => {
    const m = RP.MUNDOS[mundo] || RP.MUNDOS.neutro;
    const codigo = m && /^m\d$/.test(m.codigo) ? m.codigo : "m0";
    return `midia/s6-${codigo}-capsula.webp`;
  };

  // Texto do aviso: "<Nome> abre em breve. Estes preços valem hoje para <cuidados abertos>."
  const aviso = raiz.querySelector("[data-s6-breve]");
  const lista = (nomes) => (nomes.length > 1 ? nomes.slice(0, -1).join(", ") + " e " + nomes[nomes.length - 1] : nomes.join(""));
  function escreverAviso(mundo) {
    if (!aviso) return;
    const todos = Object.values(RP.MUNDOS).filter((m) => m.id !== "neutro");
    const abertos = todos.filter((m) => m.disponivel !== false).map((m) => m.nome);
    const breves = todos.filter((m) => m.disponivel === false);
    if (!breves.length) return;
    // A caixa guarda sempre a altura do texto mais longo (molde invisível empilhado no mesmo lugar),
    // para as etapas não pularem entre um mundo "Em breve" e outro.
    const frase = (m) => `${m.nome} abre em breve. Estes preços valem hoje para ${lista(abertos)}.`;
    const atual = RP.MUNDOS[mundo];
    const longo = breves.reduce((a, m) => (m.nome.length > a.nome.length ? m : a));
    const txt = frase(atual && atual.disponivel === false ? atual : longo);
    if (!txtEl) {
      aviso.textContent = "";
      molde = document.createElement("span"); molde.className = "s6-breve-molde"; molde.setAttribute("aria-hidden", "true");
      txtEl = document.createElement("span"); txtEl.className = "s6-breve-txt";
      aviso.append(molde, txtEl);
    }
    if (molde.textContent !== frase(longo)) molde.textContent = frase(longo);
    if (txtEl.textContent !== txt) txtEl.textContent = txt;
  }
  let txtEl = null, molde = null;

  function aplicar(mundo, instantaneo) {
    escreverAviso(mundo);
    const src = fonte(mundo);
    clearTimeout(relogio);
    if (instantaneo || RP.semMov()) {
      imagens.forEach((img) => { img.classList.remove("s6-trocando"); if (img.getAttribute("src") !== src) img.setAttribute("src", src); });
      return;
    }
    if (imagens.every((img) => img.getAttribute("src") === src)) return;
    imagens.forEach((img) => img.classList.add("s6-trocando"));
    relogio = setTimeout(() => {
      imagens.forEach((img) => {
        img.setAttribute("src", src);
        const mostrar = () => img.classList.remove("s6-trocando");
        if (img.complete) mostrar(); else { img.addEventListener("load", mostrar, { once: true }); img.addEventListener("error", mostrar, { once: true }); }
      });
    }, MEIA);
  }

  // Pré-carrega as cápsulas de todos os mundos quando a seção chega perto, para a troca não piscar
  RP.aoVer(raiz, () => { Object.keys(RP.MUNDOS).forEach((m) => { const i = new Image(); i.src = fonte(m); }); }, { uma: true, margem: "600px" });

  // Chegada, uma vez: os degraus sobem, a seta se desenha, os objetos entram (o CSS faz o gesto).
  // Sem JavaScript ou com RP.semMov(), nada fica escondido: .s6-anima só entra quando há movimento.
  const palco = raiz.querySelector(".s6-palco");
  const assentar = () => { palco.classList.remove("s6-anima"); palco.classList.add("s6-entrou"); };
  if (palco && !RP.semMov()) {
    palco.classList.add("s6-anima");
    RP.aoVer(palco.querySelector(".s6-etapas") || palco, () => {
      if (RP.semMov()) return assentar();
      palco.classList.add("s6-entrou");
      setTimeout(() => palco.classList.remove("s6-anima"), 1400); // fim do gesto: volta ao estado parado
    }, { uma: true });
  }

  aplicar(RP.mundo(), true);
  addEventListener("redepill:mundo", (e) => aplicar(e.detail.mundo, false));
  addEventListener("redepill:movimento", () => { if (RP.semMov() && palco) assentar(); aplicar(RP.mundo(), true); });
});
