document.addEventListener("DOMContentLoaded", function () {
  const botoes = document.querySelectorAll(".botao");
  const galerias = document.querySelectorAll(".galeria");

  galerias[0].classList.add("ativa");

  botoes.forEach((botao, index) => {
    botao.addEventListener("click", () => {
      botoes.forEach(b => b.classList.remove("selecionado"));
      botao.classList.add("selecionado");
      galerias.forEach(g => g.classList.remove("ativa"));
      galerias[index].classList.add("ativa");
    });
  });
});