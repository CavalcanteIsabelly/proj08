let numero;
while (true) {
    numero = parseFloat(prompt("Digite um número positivo:"));
    if (numero >= 0); // Sai do laço se for válido
    alert("Erro! O número deve ser positivo.");
}
console.log("Você digitou: " + numero);