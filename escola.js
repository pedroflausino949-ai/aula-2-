function calcularMedia() {
    var inNome = document.getElementById("inNome");
    var inNota1 = document.getElementById("inNota1");
    var inNota2 = document.getElementById("inNota2");
    var inNota3 = document.getElementById("inNota3");
    var outMedia = document.getElementById("outMedia");
    var outSituacao = document.getElementById("outSituacao");

    var nome = inNome.value;
    var nota1 = Number(inNota1.value);
    var nota2 = Number(inNota2.value);
    var nota3 = Number(inNota3.value);

    // Validação
    if (!nome || isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    var media = (nota1 + nota2 + nota3) / 3;

    outMedia.textContent = "Média das notas: " + media.toFixed(1);

    if (media >= 5) {
        outSituacao.textContent = "Parabéns " + nome + "! Você foi aprovado(a).";
        outSituacao.style.color = "blue";
    } else {
        outSituacao.textContent = "Ops " + nome + "! Você foi reprovado(a).";
        outSituacao.style.color = "red";
    }
}

var btResultado = document.getElementById("btResultado");
btResultado.addEventListener("click", calcularMedia);