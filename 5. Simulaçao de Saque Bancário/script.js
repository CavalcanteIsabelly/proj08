let saldo = 1000; // Valor inicial simulado

while (saldo > 0) {
    let saque = parseFloat(prompt("Saldo atual: R$" + saldo + "\nQuanto deseja sacar?"));

    if (saque <= saldp && saque > 0) {
        saldo -= saque;
        alert("Saque realizado! Novo saldo: R$ + saldo");
    } else {
        alert("Saldo induficiente ou valor inválido!");
    }
}
console.log("Sessão encerrada. Saldo zerado.");
