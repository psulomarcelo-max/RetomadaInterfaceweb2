const forcaNavio = prompt("Qual é a força do navio?(1 a 10) ");
const tripulantes = prompt("Quantos tripulantes inimigos tem?");
const mar = confirm("O mar esta calmo?");
const nossaForca = 8;
const podemosVencer = ( nossaForca && tripulantes < 50) || mar ;
console.log(`Podemos vencer? ${podemosVencer}`)