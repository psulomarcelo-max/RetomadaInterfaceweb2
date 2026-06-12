const agentes = document.getElementById('agentes')
const mensagem = prompt("Qual a mensagem do glitch?")
const paragrafo = document.createElement('p')
paragrafo.innerHTML = (mensagem)
paragrafo.className = 'glitch'
agentes.appendChild(paragrafo);


