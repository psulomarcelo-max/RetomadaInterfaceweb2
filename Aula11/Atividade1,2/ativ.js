const formulario = document.getElementById('login');
const botao = document.getElementById('botao');
formulario.addEventListener('submit',(event) =>{
    event.preventDefault();
    alert("Formulario foi bloqueado");
});
const heroi = document.getElementById('heroi');

formulario.addEventListener('submit',(event) => {
    event.preventDefault();
    console.log(heroi.value);
});

