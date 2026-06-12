
const alvo =  comunicacao = prompt("Com quem você quer se comunicar");
const reposta = document.getElementById(alvo)
if(reposta){
    reposta.innerText = "Estou aqui"
}else{
    alert("Contato nao encontrado no mundo invertido")
}