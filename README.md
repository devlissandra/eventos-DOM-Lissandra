# 📌 Eventos no DOM – JavaScript

**Lissandra Ester Santana Santos – TSI**

***Este repositório apresenta uma explicação clara e objetiva sobre **Eventos no DOM**, abordando sintaxe básica, conceitos avançados e exemplos reais de uso.  
Também inclui uma PoC (Prova de Conceito) prática com um **contador de cliques**, usando `addEventListener()`, como pedido na atividade.***

---

## 🌞 Exemplos nesse repositório:
1. ***Botão contador de cliques;***
2. ***Input com validação em tempo real;***
3. ***Delegation em lista dinâmica;***
4. ***Um botão de cliques, porém com uma surpresa***

---

## 🤔 O que são eventos no DOM?

Eventos no **DOM (Document Object Model)** são sinais de que algo aconteceu na página web, tipo um clique do mouse, o carregamento de uma página ou o envio de um formulário. E o JavaScript pode ser usado para *"ouvir"* esses eventos e executar ações, permitindo criar interações dinâmicas com a página.

***Como funciona:***

- ***Ocorrem ações:*  O usuário interage com a página (clica em um botão) ou o navegador executa uma ação (carrega a página).**
- ***O navegador dispara o evento:* O navegador detecta a ação e dispara o evento correspondente.**
- ***JavaScript "ouve" o evento:*  O código JavaScript é configurado para aguardar a ocorrência de um evento em um elemento específico.**
- ***JavaScript executa uma função:*  Quando o evento é detectado, a função (manipulador de eventos) associada a ele é executada para realizar uma ação.**

**Como exemplo temos:**
- ***clique do mouse;***
- ***digitação;***
- ***mudança de valor em inputs;***
- ***envio de formulário;***
- ***movimento do cursor***

O JavaScript permite “escutar” esses eventos e reagir a eles, tornando a interface interativa.

---

## 💀 Desafio (PoC):
Veja o arquivo [desafio.md](desafio.md)

Abra o `index.html` no navegador.
---

## 🧷 Links Úteis:
- Meu perfil: https://www.github.com/devlissandra
- MDN Web Docs
- W3school

---
## Sintaxe básica

O método **addEventListener()** é utilizado na maioria dos casos. É ele que ***"escuta"*** um evento específico em um elemento do DOM e executa uma função quando esse evento ocorre. 

```js
elemento.addEventListener("evento", funçãoCallback);




