/* Seção 5 · Ele e Ela (a porta do site) · dono: agente da seção 5.
   A porta é parada e neutra: não ouve redepill:mundo e não tem animação.
   Os botões usam data-s5-linha (e não data-linha-btn) para que a moldura não marque
   um dos dois como "pressionado" ao abrir: na porta, nenhuma entrada vem escolhida.
   O clique escolhe a linha pela API (RP.escolherLinha), avisa e contorna a entrada escolhida. */
RP.secao(5, (raiz) => {
  const entradas = [...raiz.querySelectorAll(".s5-entrada")];
  const nomes = { ele: "Ele", ela: "Ela" };

  function marcar(linha) {
    for (const e of entradas) {
      const sim = e.dataset.entrada === linha;
      e.classList.toggle("escolhida", sim);
      const tag = e.querySelector(".s5-escolhida");
      if (tag) tag.hidden = !sim;
    }
  }

  raiz.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-s5-linha]");
    if (!btn || !raiz.contains(btn)) return;
    const linha = btn.dataset.s5Linha;
    if (!nomes[linha]) return;
    RP.escolherLinha(linha);
    marcar(linha);
    RP.avisar(`Linha ${nomes[linha]} escolhida. No site real, abre a página da linha ${nomes[linha]}.`);
  });

  // Se a linha mudar pelo cabeçalho depois de uma escolha feita aqui, o contorno acompanha.
  // Antes de qualquer clique na porta, nenhuma entrada fica marcada.
  addEventListener("redepill:linha", (ev) => {
    if (entradas.some((e) => e.classList.contains("escolhida"))) marcar(ev.detail.linha);
  });
});
