
let escolha
let produtoInserido = ""
let produtosListados = produtoInserido
while (escolha != 3) { // Enquanto a escolha for diferente de 3, o código repetirá este looping

    escolha = Number(prompt("Escolha um dos números para determinadas funções: 1- Inserir produto | 2 - Listar produtos | 3 - Sair "))

    if (escolha != 3 && escolha != 2 && escolha != 1) {
        alert("Você não inseriu nenhuma das escolhas disponíveis");
    } else {

        if (escolha == 3) {

            alert("Sistema encerrado")
        }

        else if (escolha == 1) {

            produtoInserido = prompt("Insira o produto para entrar na lista.")

        } else {

            produtosListados = `${produtosListados}${produtoInserido},`

            alert(`Os produtos que você listou até agora são: ${produtosListados}`)

        }

    }

}
