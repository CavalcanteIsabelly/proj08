let total = 0;
let valor;

do{
    valor = parseFloat(prompt("Digite o valor do produto (ou 0 para finalizar):"));
    total += valor;
} while (valor !== 0);

console.log("Total da compra: R$ " + total.toFixed(2));
