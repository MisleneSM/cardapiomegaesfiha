function abrirImagem() {
  document.getElementById("imagem").style.display = "block";
}

function trocarImagem() {
  let img = document.getElementById("imagem");

  if (img.src.includes("Cardapio-parte-1.png")) {
    img.src = "./src/assets/Cardapio-parte-2.png";
  } else {
    img.src = "./src/assets/Cardapio-parte-1.png";
  }
}