//Todo mundo lembra como a gente soma no Javascript?
//De início quero que vocês criem uma nova pasta com o nome "calculadora".
//Dentro dessa pasta, vamos criar
//Vamos iniciar relembrando como que a gente soma no Javscript

/* ☀️ ETAPA 01
const numero_soma_1 = 20;
const numero_soma_2 = 10;
let resultado = numero_soma_1 + numero_soma_2;

- Mas, como que a gente faz para mostrar esse resultado na tela?
Alguém lembra o comando?

console.log("Resultado da soma: " + resultado);*/

/* ☀️ ETAPA 02
Bom, em um site, nós que escolhemos os números, correto?
Vocês acham que o usuário tá escolhendo o número que vai ser somado?
Lembrando que estamos trabalhando na construção do site, somos programadores e não usuários.
Dessa forma, vamos utilizar o HTML! 

☀️☀️ Código

let numero1 = (prompt("Digite o primeiro número:"));
let numero2 = (prompt("Digite o segundo número:"));
let resultado_soma = parseFloat(numero1) + parseFloat(numero2);
console.log("Resultado da soma: " + resultado_soma);


/* ☀️ ETAPA 03

Agora, quero exibir o resultado da soma na tela e não no console!
Além de exibir, podemos, também, estilizar nossa caixinha de resultado!

Então, agora, quero que vocês escrevam o código para todas as operações matemáticas

Em seguida, me falem, a calculadora está funcional?
Bom, ela exibe meus comandos assim que eu recarrego meu site, correto?
O que vocês gostariam que ela fizesse para que a calculadora fizesse mais sentido?
- Nesse caso, mostrar a caixinha só quando o usuário quiser, e quando que ele vai querer?
Não tem uma regra definida, é nós que estamos definindo!
Eu, por exemplo, quero que sempre que ele clique no botão, a caixinha seja exibida, então, vou adicionar essa função.

☀️☀️ Código

const resultado_soma = document.querySelector('.soma-resultado');
let numero1 = (prompt("Digite o primeiro número:"));
let numero2 = (prompt("Digite o segundo número:"));
let calculo_soma = parseFloat(numero1) + parseFloat(numero2);
resultado_soma.innerHTML = "Resultado da soma: " + calculo_soma;


const resultado_subtracao = document.querySelector('.subtracao-resultado');
numero1 = (prompt("Digite o primeiro número:"));
numero2 = (prompt("Digite o segundo número:"));
let calculo_subtracao = parseFloat(numero1) - parseFloat(numero2);
resultado_subtracao.innerHTML = "Resultado da subtração: " + calculo_subtracao;


const resultado_multiplicacao = document.querySelector('.multiplicacao-resultado');
numero1 = (prompt("Digite o primeiro número:"));
numero2 = (prompt("Digite o segundo número:"));
let calculo_multiplicacao = parseFloat(numero1) * parseFloat(numero2);
resultado_multiplicacao.innerHTML = "Resultado da multiplicação: " + calculo_multiplicacao;


const resultado_divisao = document.querySelector('.divisao-resultado');
numero1 = (prompt("Digite o primeiro número:"));
numero2 = (prompt("Digite o segundo número:"));
let calculo_divisao = parseFloat(numero1) / parseFloat(numero2);
resultado_divisao.innerHTML = "Resultado da divisão: " + calculo_divisao;


*/

/* ☀️ ETAPA 04 

Dessa forma, vamos criar um botão, para que o cálculo só ocorra quando o usuário clicar no botão
Já exibimos no console e alertamos nosso navegador, agora, que tal exibimos o resultado na tela?!
Para isso, preciso revisar um espaço no HTML, antes de exibir o meu valor

*/

const somar = document.querySelector("#somar");
const soma_numero_1 = document.querySelector("#soma_numero1");
const soma_numero_2 = document.querySelector("#soma_numero2");
const resultado_soma = document.querySelector("#resultado_soma");
const form_soma = document.querySelector(".form_soma");

form_soma.addEventListener("submit", function (e) {
  const soma = parseFloat(soma_numero_1.value) + parseFloat(soma_numero_2.value);
  resultado_soma.textContent = "Resultado da soma: " + soma;
  resultado_soma.classList.add("resultado_soma");
  e.preventDefault();

});

const subtrair = document.querySelector("#subtrair");
const subtracao_numero_1 = document.querySelector("#subtracao_numero1");
const subtracao_numero_2 = document.querySelector("#subtracao_numero2");
const resultado_subtracao = document.querySelector("#resultado_subtracao");
const form_subtracao = document.querySelector(".form_subtracao");

form_subtracao.addEventListener("submit", function (e) {
  const subtracao = parseFloat(subtracao_numero_1.value) - parseFloat(subtracao_numero_2.value);
  console.log(subtracao);
  resultado_subtracao.textContent = "Resultado da subtração: " + subtracao;
  resultado_subtracao.classList.add("resultado_subtracao");
  e.preventDefault();

});

const multiplicar = document.querySelector("#multiplicar");
const multiplicacao_numero_1 = document.querySelector("#multiplicacao_numero1");
const multiplicacao_numero_2 = document.querySelector("#multiplicacao_numero2");
const resultado_multiplicacao = document.querySelector("#resultado_multiplicacao");
const form_multiplicacao = document.querySelector(".form_multiplicacao");

form_multiplicacao.addEventListener("submit", function (e) {
  const multiplicacao = parseFloat(multiplicacao_numero_1.value) * parseFloat(multiplicacao_numero_2.value);
  resultado_multiplicacao.textContent = "Resultado da multiplicação: " + multiplicacao;
  resultado_multiplicacao.classList.add("resultado_multiplicacao");

  e.preventDefault();
});

const dividir = document.querySelector("#dividir");
const divisao_numero_1 = document.querySelector("#divisao_numero1");
const divisao_numero_2 = document.querySelector("#divisao_numero2");
const resultado_divisao = document.querySelector("#resultado_divisao");
const form_divisao = document.querySelector(".form_divisao");

form_divisao.addEventListener("submit", function (e) {
  const divisao = parseFloat(divisao_numero_1.value) / parseFloat(divisao_numero_2.value);
  resultado_divisao.textContent = "Resultado da divisão: " + divisao;
  resultado_divisao.classList.add("resultado_divisao");
  e.preventDefault();
});


