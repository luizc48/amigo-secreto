//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let conteiner = document.getElementById('retorno');
let amigos = [];
conteiner.innerHTML = amigos;

function adiciona(){
    let novo = document.getElementById('novo').value;
    let adiciona = amigos.push(novo);

    conteiner.innerHTML = amigos;
    
}
