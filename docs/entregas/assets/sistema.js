// RedePill · Check-up de lançamento: apoio às páginas dos PDFs.
(function () {
  const paginas = Array.from(document.querySelectorAll(".pg"));
  const total = paginas.length;

  // Numeração: preenche .num com "03 / 11".
  paginas.forEach((pg, i) => {
    const num = pg.querySelector(".cab .num");
    if (num) num.textContent = String(i + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0");
  });

  // Cartela: <div class="cartela" data-cheios="39" data-total="100"></div>
  document.querySelectorAll(".cartela").forEach((c) => {
    const totalCaps = Number(c.dataset.total || 100);
    const cheios = Number(c.dataset.cheios || 0);
    c.setAttribute("role", "img");
    for (let i = 0; i < totalCaps; i++) {
      const cap = document.createElement("i");
      if (i < cheios) cap.className = "cheio";
      c.appendChild(cap);
    }
  });


  // Revisão: com ?pg=N mostra só a página N, sem margens, para captura de tela.
  const so = Number(new URLSearchParams(location.search).get("pg") || 0);
  if (so) {
    paginas.forEach((pg, i) => { if (i + 1 !== so) pg.style.display = "none"; else { pg.style.margin = "0"; pg.style.boxShadow = "none"; } });
    document.body.style.padding = "0";
  }

  // Revisão: com ?revisar=1 na URL, marca a página cujo miolo ficou maior que a área útil.
  if (new URLSearchParams(location.search).get("revisar") === "1") {
    const conferir = () => {
      const cortadas = [];
      paginas.forEach((pg, i) => {
        const miolo = pg.querySelector(".miolo");
        const estourou = miolo && miolo.scrollHeight > miolo.clientHeight + 2;
        pg.classList.toggle("estourou", Boolean(estourou));
        if (estourou) cortadas.push(i + 1);
      });
      document.documentElement.dataset.cortadas = cortadas.join(",");
    };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(conferir);
    window.addEventListener("load", conferir);
  }
})();
