const formulario = document.getElementById('novasenha');
formulario.addEventListener('submit',(event)=>{
    event.preventDefault();
    const senha1 = document.getElementById('senha1').value;
    const senha2 = document.getElementById('senha2').value;
    if(senha1 !== senha2){
        senha1.style.border = "2px solid red";
        senha2.style.border = "2px solid red";
        alert("As senhas nao se coincidem!!!");
    };
})