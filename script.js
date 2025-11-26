// EXEMPLO 1 → Evento "input": acontece TODA VEZ que o usuário digita

const campo = document.getElementById('campo');   // pega o input
const msg   = document.getElementById('msg');     // pega o <p> que vai mostrar a mensagem

// toda vez que digitar ou apagar uma letra, isso aqui roda
campo.addEventListener('input', function() {
    // .value pega o que está escrito dentro do input
    // .length conta quantos caracteres tem
    if (campo.value.length >= 5) {
        msg.innerText = "Tudo certo!";          // muda o texto
        msg.style.color = "green";              // deixa verde (válido)
    } else {
        msg.innerText = "Precisa de pelo menos 5 letras";
        msg.style.color = "red";                // deixa vermelho (inválido)
    }
});

// EXEMPLO 2 → Event Delegation (só 1 listener para muitos itens)

const lista = document.getElementById('lista');   // pega a <ul> inteira

// colocamos o listener na <ul> (pai) e não em cada <li>
// assim funciona mesmo se adicionarmos novos itens depois!
lista.addEventListener('click', function(e) {
    // e.target é o elemento que realmente foi clicado
    // verificamos se foi um <li>
    if (e.target.tagName === 'LI') {
        e.target.style.textDecoration = "line-through";  // risca o texto
        e.target.style.color = "gray";                   // deixa cinza (feito)
    }
});

// função chamada pelo botão no HTML para adicionar mais tarefas
function adicionar() {
    const novoItem = document.createElement('li');       // cria um novo <li>
    novoItem.innerText = "Tarefa nova " + Date.now();    // texto único (usando timestamp)
    lista.appendChild(novoItem);                         // coloca dentro da <ul>
}

// EXEMPLO 3 → Botão mágico que mostra/esconde foto aleatória

const botaoMagico = document.getElementById('botaoMagico');  // botão
const foto        = document.getElementById('foto');          // <img>

let mostrando = false;   // variável para saber se a foto está visível ou não

botaoMagico.addEventListener('click', function() {
    if (mostrando) {
        // se já está mostrando → esconde
        foto.style.display = 'none';                    // esconde a imagem
        botaoMagico.innerText = "Mostrar foto surpresa"; // muda o texto do botão
        mostrando = false;
    } else {
        // se está escondida → mostra uma foto nova
        // o "? + Date.now()" faz a URL mudar toda vez → foto sempre diferente!
        foto.src = "https://source.unsplash.com/random/600x400/?" + Date.now();
        foto.style.display = 'block';                   // mostra a imagem
        botaoMagico.innerText = "Esconder foto";        // muda o texto do botão
        mostrando = true;
    }
});

