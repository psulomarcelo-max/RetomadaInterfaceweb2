const idade = document.getElementById('idade')
const paragrafo = document.getElementById('paragrafo');
idade.addEventListener('sumibt',(event) =>{
    console.log(idade.value);
    if(idade.value <= 18){
        paragrafo.innerText= 'Acesso Negado: Muito jovem'
    }else if(idade.value >= 18){
        paragrafo.innerText = 'Acesso Permitido'
    }
})