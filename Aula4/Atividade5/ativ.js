function gerarNomeAranha (nome, sobrenome){
    return "Aranha-" +nome[0]+ sobrenome[0];
}
const heroi = gerarNomeAranha("Peter", "Parker");
console.log(heroi)