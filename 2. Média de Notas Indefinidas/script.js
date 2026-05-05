let soma = 0;
let contador = 0;
let nota;

while (true) {
    nota = parseFloat(prompt("Digie uma nota (0 a 10) ou um número negativo para sair"));
    if (nota < 0) break;

    if (nota >= 0 && nota <= 10) {
        soma+= nota;
        contadpr++;
    } else {
        alert("Nota inváçida! Digite entre 0 a 10.");
    }
}    
if (contador > 0) {
    console.log("A média das notas é: " + (soma / contador).toFixed(2));
}