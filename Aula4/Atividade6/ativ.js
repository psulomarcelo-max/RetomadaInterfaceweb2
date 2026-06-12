function ativarGoHomeMachine (){
    const universo = prompt("Qual é o seu universo de destino? ");
    const sos = confirm("É uma emergencia??")
    return sos ? "Emergencia: Abrindo portal para o universo "+universo+"!." :
    "Viagem agendada para o universo "+ universo + ".";
}
alert(ativarGoHomeMachine());