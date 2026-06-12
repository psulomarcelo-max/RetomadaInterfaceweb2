const esquadraoRogue = [
    { nome:"Paulo", nave:"2xttg"}
]
const novoPiloto = {
    nome:prompt("Qual é o seu nome? "),
    nave: prompt("Qual é o nome de sua nave: ")
}
esquadraoRogue.push(novoPiloto);
alert(`O esquadrao rogue agora tem ${esquadraoRogue.length} pilotos. Bem vindos ${novoPiloto.nome}`)
console.log(esquadraoRogue)
