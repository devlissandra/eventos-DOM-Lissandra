// Código comentado: PoC de contador de cliques
const btn = document.getElementById("btn"); //seleciona o botão
const valor = document.getElementById("valor"); //seleciona o parágrafo
let total = 0; //uma variável para contar cliques

//Adicionamos o listener para 'click' - Que é uma Vantagem: Podemos adicionar mais listeners se preciso/quiser
btn.addEventListener("click", () => {
total++;
valor.textContent = total;
});