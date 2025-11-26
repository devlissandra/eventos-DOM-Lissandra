# DESAFIO OFICIAL APLICADO NA SALA - Botão Contador de Cliques

## Objetivo!!
Criar um botão que aumenta um contador sempre que for clicado, utilizando eventos do DOM e o método `addEventListener()`.

## Instruções do Desafio

1. Crie um botão na sua página HTML chamado **"Clique aqui"**.
2. Exiba na tela um número inicial que começa em **0**.
3. Cada vez que o usuário clicar no botão:
   - o valor deve aumentar em **+1**
   - a interface deve atualizar o número de cliques em tempo real
4. O código deve ser escrito em **JavaScript externo**, dentro de um arquivo `script.js`.
5. Utilize obrigatoriamente:
   - `document.getElementById()` ou `querySelector()`
   - `addEventListener("click", ...)`


## 📝 Dicas
- Use uma variável para armazenar o total de cliques.
- Atualize o texto do contador usando `.textContent`.
- Teste no navegador abrindo o arquivo `index.html`.

## Objetivo de aprendizado
Este desafio reforça:
- Interação entre JavaScript e o DOM  
- Manipulação de elementos HTML  
- Uso correto de `addEventListener`  
- Atualização do conteúdo exibido na página  

<!-- Código base fornecido: -->
html
---
<button id="btn">Clique em mim!</button>
<p>Cliques: <span id="num">0</span></p>