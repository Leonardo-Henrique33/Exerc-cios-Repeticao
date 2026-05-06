let contagem = ""; //Contagem sendo definida como uma string vazia pois vai apresentar o valor de i.

//Definindo que este loop vai se repetir enquanto a condição apresentada for falsa.

for (let i = 10; i >= 1; i = i - 1) {

    contagem = `${contagem} ${i}`; // Utilizando crases para interpolação.

}

alert(contagem)