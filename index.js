let nivel = partidasRankeadas(10,5)

do{
    switch (true){
        case (nivel <= 10):
            console.log("O Herói tem saldo de", +nivel, "e está no nível Ferro.")
            break
        case (nivel >= 11 && nivel <= 20):
            console.log("O Herói tem saldo de", +nivel, "e está no nível Bronze.")
            break
        case (nivel >= 21 && nivel <= 50):
            console.log("O Herói tem saldo de", +nivel, "e está no nível Prata.")
            break
        case (nivel >= 51 && nivel <= 80):
            console.log("O Herói tem saldo de", +nivel, "e está no nível Ouro.")
            break
        case (nivel >= 81 && nivel <= 90):
            console.log("O Herói tem saldo de", +nivel, "e está no nível Diamante.")
            break
        case (nivel >= 91 && nivel <= 100):
            console.log("O Herói tem saldo de", +nivel, "e está no nível Lendário.")
            break
        case (nivel >= 101):
            console.log("O Herói tem saldo de", +nivel, "e está no nível Imortal.")
            break
        default:
            console.log("Isso não é um heroi.")
    }
    
    nivel += 15
    console.log("A nova pontuação do heroi é de: " +nivel)
} while (nivel < 300)

    console.log("Saindo do jogo.")

function partidasRankeadas(qtdVitorias, qtdDerrotas){
    let resultado = qtdVitorias - qtdDerrotas
    return resultado
}