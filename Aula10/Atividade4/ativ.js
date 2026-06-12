const texto = document.querySelector('input')
const paragrafo = document.querySelector('p')
texto.addEventListener('input',(event)=>{
    paragrafo.innerHTML = event.target.value.toUpperCase();

});