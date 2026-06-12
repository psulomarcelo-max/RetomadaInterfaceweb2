const botao = document.querySelector('button')
const texto = document.querySelector('input')
const listan = document.querySelector('li')
botao.addEventListener('click', (value) => {
    if (texto.value == ""){
        return;
    }
    const lista = document.createElement('li');
    lista.innerText = texto.value;
    listan.appendChild(lista)
    texto.value = ''
})
