// Verifica a resposta escolhida no quiz.
const botao = document.getElementById("verificar");
const resultado = document.getElementById("resultado");

botao.addEventListener("click", function () {
    const resposta = document.querySelector('input[name="resposta"]:checked');

    if (resposta === null) {
        resultado.textContent = "Escolha uma alternativa antes de conferir.";
        resultado.style.color = "#9a5b24";
    } else if (resposta.value === "certa") {
        resultado.textContent = "Isso mesmo! O ODS 2 busca acabar com a fome e promover uma agricultura sustentável.";
        resultado.style.color = "#376b35";
    } else {
        resultado.textContent = "Ainda não! Leia novamente a parte sobre o ODS 2 e tente mais uma vez.";
        resultado.style.color = "#9a5b24";
    }
});
