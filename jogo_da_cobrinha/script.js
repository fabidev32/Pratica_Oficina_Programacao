//Variáveis cobrinha
let cobrinha = document.querySelector("#cobrinha");
let tamanhoDaCobrinha = 1;
let totalQueComeu = 0;

//Variáveis frutas
let frutinha = document.querySelector("#frutinha");
let bomba = document.querySelector(".bomba");

//Variáveis movimento
let posicaox = 0;
let posicaoy = 0;
let posicaoFrutax = 0;
let posicaoFrutay = 0;
const botao_esquerda = document.querySelector("#esquerda");
const botao_direita = document.querySelector("#direita");
const botao_baixo = document.querySelector("#baixo");
const botao_cima = document.querySelector("#cima");

//Variáveis posição
const limite_posicao_x = 1500;
const limite_posicao_y = 450;

//Variáveis início e fim do jogo
const botao_iniciar = document.querySelector("#start");
const container_iniciar_jogo = document.querySelector(".iniciar-jogo");
const container_jogo = document.querySelector(".jogo");

//Padronização

function definirPosicaoXFruta() {
  posicaoFrutax = 80;
}

function definirPosicaoYFruta() {
  posicaoFrutay = 80;
}

//Lógica
botao_iniciar.addEventListener("click", () => {
  container_iniciar_jogo.style.display = "none";
  container_jogo.style.display = "flex";
  definirPosicaoXFruta();
  definirPosicaoYFruta();
  iniciarJogo();
});

function iniciarJogo() {
  botao_esquerda.addEventListener("click", () => {
    if (posicaox == limite_posicao_x) {
      posicaox = 0;
      posicaoy = 0;
      cobrinha.style.left = posicaox + "px";
      cobrinha.style.top = posicaoy + "px";
    } else {
      posicaox += 30;
      cobrinha.style.left = posicaox + "px";
    }
    verificarSeComeuFruta();
  });

  botao_direita.addEventListener("click", () => {
    if (posicaox == limite_posicao_x) {
      posicaox = 0;
      posicaoy = 0;
      cobrinha.style.left = posicaox + "px";
      cobrinha.style.top = posicaoy + "px";
    } else {
      posicaox -= 30;
      cobrinha.style.left = posicaox + "px";
    }
    verificarSeComeuFruta();
  });
  botao_baixo.addEventListener("click", () => {
    if (posicaoy == limite_posicao_y) {
      posicaox = 0;
      posicaoy = 0;
      cobrinha.style.top = posicaoy + "px";
    } else {
      posicaoy += 30;
      cobrinha.style.top = posicaoy + "px";
    }
    verificarSeComeuFruta();
  });
  botao_cima.addEventListener("click", () => {
    if (posicaoy == limite_posicao_y) {
      posicaox = 0;
      posicaoy = 0;
      cobrinha.style.top = posicaoy + "px";
    } else {
      posicaoy -= 30;
      cobrinha.style.top = posicaoy + "px";
    }
    verificarSeComeuFruta();
  });
}

function verificarSeComeuFruta() {
  if (
    posicaox == posicaoFrutax && posicaoy == posicaoFrutay
  ) {
    totalQueComeu++;
    tamanhoDaCobrinha++;
    alert("Você comeu a frutinha! Total que comeu: " + totalQueComeu);
    frutinha.style.display = "none";
  }
}
