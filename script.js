const ofertas = [
    "Banana Nanica - R$2,99/kg",
    "Tomate Italiano - R$5,49/kg",
    "Alface Crespa - R$1,99/unidade",
    "Cenoura Orgânica - R$4,29/kg"
  ];
  
  document.getElementById("ofertaBtn").addEventListener("click", () => {
    const ofertaAleatoria = ofertas[Math.floor(Math.random() * ofertas.length)];
    document.getElementById("ofertaTexto").innerText = "Oferta do dia: " + ofertaAleatoria;
  });
  