
//por id
const titulo = document.getElementById("titulo");

//por classe
const textos = document.getElementsByClassName("texto");

//por seletor (mais moderno)

const primeiroParagrafo = document.querySelector(".texto");
const todos = document.querySelectorAll(".texto");

//alterando conteúdo

titulo.innerText = "Novo título!";

primeiroParagrafo.innerHTML = "<strong>Texto em negrito</strong>";

//alterando estilo css

titulo.style.color = "blue";
titulo.style.fontSize = "30px";

//adicionando ou removendo classes

titulo.classList.add("destaque");
titulo.classList.remove("destaque");

//Criando interações (eventos)

function mudarTexto() {
    const titulo = document.getElementById("titulo");
    titulo.innerText = "Você clicou!";
}

//Ou usando addEventListener:

const botao = document.querySelector("button");

botao.addEventListener("click", function () {
    alert("Botão clicado!");
});

//Criando e removendo elementos

//criar elemento

const novoParagrafo = document.createElement("p");
novoParagrafo.innerText = "Novo elemento criado!";
document.body.appendChild(novoParagrafo);

//Remover elemento

novoParagrafo.remove();

//Exemplo 1: Botão que muda cor do texto

function mudarTexto() {
    const titulo = document.getElementById("titulo");
    titulo.style.color = "green";
}

//Exemplo 2: Alternar classe
function mudarTexto() {
    const titulo = document.getElementById("titulo");
    titulo.classList.toggle("destaque");
}

//Exemplo 3: Contador de cliques
let count = 0;

document.getElementById("btn").addEventListener("click", () => {
    count++;
    document.getElementById("contador").innerText = count;
});


