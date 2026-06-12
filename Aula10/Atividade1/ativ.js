const botao = document.getElementById('btn-pena')
const paragrafo = document.querySelector('p')

botao.addEventListener('click', ()=> {
    paragrafo.innerText = 'A pena está flutuando'
});
