let numero = Number(prompt("Insira o número desejado para mostrar a tabuada até o 10!"))

// Verifica se o valor digitado é um número válido
if (isNaN(numero)) {

    alert("Por favor, digite um número válido.");
} else {
    alert(`Vamos para tabuada do ${numero}`);

    // Repetindo a multiplicação 10 vezes (utilizando for justamente por ser uma quantidade definida de repetições)
    for (let i = 1; i <= 10; i++) {

        let resultado = numero * i;

        alert(`${numero} * ${i} = ${resultado}`);
    }
} 