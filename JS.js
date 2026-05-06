let soma = 0
let numeroDigitado;
let contagemNumeros = -1

while (numeroSomado != 0) { //Enquanto o número digitado for diferente de 0, o código continuará pedindo para que digite mais um número.
    
    numeroDigitado = Number(prompt("Insira números para um cálculo de soma e média. Quando quiser parar, digite 0!"))
    if (isNaN(numeroDigitado)) {

        alert("Dite um número válido!")
    } else {

        soma = soma + numeroDigitado
        contagemNumeros = contagemNumeros + 1

    }

} alert(`Você inseriu ${contagemNumeros} números. A soma dos números é ${soma}, e a média é ${soma.toFixed(2) / contagemNumeros.toFixed(2)}`)
