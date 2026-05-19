let lanchonete = "Sabor na Chapa"
let nome = prompt("Digite seu nome: ")
let produto1 = "X-Salada"
let produto2 = "X-Burguer"
let produto3 = "X-Tudo"
let produto4 = "X-Egg"
const preco1 = 20.00
const preco2 = 15.00
const preco3 = 30.00
const preco4 = 18.00
console.log(`
======== MENU ========
Escolha o número da opção desejada:
1 - X-Salada
2 - X-Burguer
3 - X-Tudo
4 - X-Egg
======================
`)
let pedido = Number(prompt(""))
let quantidade = Number(prompt("Quantas unidades você vai querer?"))

if (pedido == "1") {
    console.log(`
        =====HAMBURGUER=====
        Cliente: ${nome}
        Produto: ${produto1}
        Preço Unitário: ${preco1}
        Quantidade: ${quantidade}
        Total da compra: ${quantidade * preco1}
        Pedido realizado com sucesso!
        ${lanchonete} agradece pela preferência!
    `)
} else if (pedido == "2") {
    console.log(`
        =====HAMBURGUER=====
        Cliente: ${nome}
        Produto: ${produto2}
        Preço Unitário: ${preco2}
        Quantidade: ${quantidade}
        Total da compra: ${quantidade * preco2}
        Pedido realizado com sucesso!
        ${lanchonete} agradece pela preferência!
    `)
} else if (pedido == "3") {
    console.log(`
        =====HAMBURGUER=====
        Cliente: ${nome}
        Produto: ${produto3}
        Preço Unitário: ${preco3}
        Quantidade: ${quantidade}
        Total da compra: ${quantidade * preco3}
        Pedido realizado com sucesso!
        ${lanchonete} agradece pela preferência!
    `)
} else if (pedido == "4") {
    console.log(`
        =====HAMBURGUER=====
        Cliente: ${nome}
        Produto: ${produto4}
        Preço Unitário: ${preco4}
        Quantidade: ${quantidade}
        Total da compra: ${quantidade * preco4}
        Pedido realizado com sucesso!
        ${lanchonete} agradece pela preferência!
    `)
} else {
    console.log("Opção invalida, tente novamente.");
    
}