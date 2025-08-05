
function calcularMassa() {

    let valorPeso = document.getElementById("Peso").value;
    let valorAltura = document.getElementById("Altura").value;

    let valorMassa = valorPeso/ (valorAltura* valorAltura);

        document.getElementById("resultado").textContent = "Seu IMC é: " + valorMassa.toFixed(2)

}