// ============================================================
// APP.JS — INTERFACE
//=============================================================

const galeria = document.getElementById("galeriaPets");
const registro = document.getElementById("registro");
const formAdocao = document.getElementById("formAdocao");
const nomeNovoPet = document.getElementById("nomeNovoPet");
const aviso = document.getElementById("aviso");

const carinhas = { feliz: "😀", cansado: "😴", faminto: "🤤", tranquilo: "😎" };

const ACOES = [
  { acao: "alimentar", rotulo: "Alimentar!" },
  { acao: "brincar", rotulo: "Brincar!" },
  { acao: "dormir", rotulo: "Dormir!" },
];

const pets = [];
let proximoId = 0;

function adotar(nome) {
  const novoPet = new Pet(proximoId, nome);
  proximoId++;
  pets.push(novoPet);
  return novoPet;
}

adotar("Lua");
adotar("Bug");
adotar("Pixel");
//console.log(pets);

//substituir o avatar (🥚) pela carinha=humor;

function criarBarra(rotulo, classe, valor) {
  const linha = document.createElement("div");
  linha.className = "linha-status";

  const titulo = document.createElement("dt");
  titulo.textContent = rotulo;

  const dd = document.createElement("dd");
  const barra = document.createElement("progress");
  barra.className = classe;
  barra.max = 100;
  barra.value = valor;

  const numero = document.createElement("span");
  numero.textContent = valor;

  dd.append(barra, numero);
  linha.append(titulo, dd);
  return linha;
}

/**
 * Cria os buttons vinculados as ações seus rótulos e pet.id
 */
function criarBotao(acao, rotulo, pet) {
  //debugger;
  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = rotulo;
  botao.dataset.action = acao;
  botao.dataset.id = pet.id;
  return botao;
}

function criarCartao(pet) {
  const cartao = document.createElement("article");
  cartao.className = "pet";
  cartao.dataset.id = pet.id;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = carinhas[pet.humor()];

  const nome = document.createElement("h2");
  nome.textContent = pet.nome;

  const humor = document.createElement("p");
  humor.className = "humor";
  humor.textContent = "está " + pet.humor() + "!";

  const status = document.createElement("dl");
  status.className = "status";
  status.append(
    criarBarra("Fome", "fome", pet.fome),
    criarBarra("Energia", "energia", pet.energia),
    criarBarra("Felicidade", "felicidade", pet.felicidade)
  );

  const acoes = document.createElement("div");
  acoes.className = "acoes";
  ACOES.forEach(function (item) {
    acoes.appendChild(criarBotao(item.acao, item.rotulo, pet));
  });

  cartao.append(avatar, nome, humor, status, acoes);
  return cartao;
}

function descreverElemento(elemento) {
  if (elemento.id) {
    return elemento.tagName.toLowerCase() + "#" + elemento.id;
  }
  if (elemento.dataset && elemento.dataset.action) {
    return elemento.tagName.toLowerCase() + "[" + elemento.dataset.action + "]";
  }
  return elemento.tagName.toLowerCase();
}

function registrar(evento, chamada, resposta) {
  const item = document.createElement("li");

  const tipo = document.createElement("code");
  tipo.textContent = evento.type;

  const alvo = document.createElement("code");
  alvo.textContent = "target: " + descreverElemento(evento.target);

  const chamadaEl = document.createElement("code");
  chamadaEl.textContent = "chamada: " + chamada;

  const respostaEl = document.createElement("code");
  respostaEl.textContent = "resposta: " + resposta;

  item.append(tipo, " ", alvo, " ", chamadaEl, " ", respostaEl);

  registro.appendChild(item);
}

function renderizarPets(pets) {
  //console.log(pets);
  galeria.innerHTML = "";
  pets.forEach(function (pet) {
    galeria.appendChild(criarCartao(pet));
  });
}

/**
 * Chamada da ação do pet & reegistro no log
 */
function executarAcao(evento, pet, acao) {
  let resposta;
  let antes = {fome: pet.fome, energia: pet.energia, felicidade: pet.felicidade};


  if (acao === "alimentar") {
    resposta = pet.alimentar();
  } else if (acao === "brincar") {
    resposta = pet.brincar();
  } else if (acao === "dormir") {
    resposta = pet.dormir();
  } else {
    return;
  }

  registrar(evento, pet.nome + " " + acao + "()", resposta);
  renderizarPets(pets);
  animarAcao(pet, acao, antes)
}

formAdocao.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nome = nomeNovoPet.value.trim();

  if (nome === "") {
    aviso.textContent = "Dê um nome ao seu Pet!";
    return;
  }
  aviso.textContent = "";

  adotar(nome);
  renderizarPets(pets);
});

/*
 * find PET by ID
 */
function encontrarPet(id) {
  return pets.find(function (pet) {
    return pet.id === id;
  });
}

galeria.addEventListener("click", function (evento) {
  const botao = evento.target;

  //button sem action
  if (!botao.matches("button[data-action]")) {
    return;
  }

  const acao = botao.dataset.action;
  const id = Number(botao.dataset.id);
  const pet = encontrarPet(id); //resolver criando a encontrarPet()

  if (!pet) {
    return;
  }

  executarAcao(evento, pet, acao);
});

renderizarPets(pets);



// ============================================================
// JS ANIMAÇáO NATIVA
//=============================================================

const EMOJIS = { alimentar: "🍖", brincar: "⚽", dormir: "💤" };

const semMovimento = false;///window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function animarComClasse(elemento, classe) {
  elemento.classList.add(classe);
  elemento.addEventListener(
    "animationend",
    function () {
      elemento.classList.remove(classe); // limpa para poder repetir depois
    },
    { once: true }
  );
}

function soltarEmoji(cartao, emoji) {
  const bolha = document.createElement("span");
  bolha.className = "flutuante";
  bolha.textContent = emoji;
  cartao.appendChild(bolha);

  const animacao = bolha.animate(
    [
      { transform: "translate(-50%, 0) scale(1)", opacity: 1 },
      { transform: "translate(-50%, -90px) scale(1.4)", opacity: 0 },
    ],
    { duration: 900, easing: "ease-out" }
  );
  animacao.onfinish = function () {
    bolha.remove(); // terminou: tira o emoji da página
  };
}

function animarBarra(barra, numero, de, ate, duracao) {
  const inicio = performance.now();

  function passo(agora) {
    const t = Math.min(1, (agora - inicio) / duracao); // 0 → 1
    const valor = Math.round(de + (ate - de) * t);
    barra.value = valor;
    numero.textContent = valor;
    if (t < 1) {
      requestAnimationFrame(passo); // pede o próximo quadro
    }
  }

  requestAnimationFrame(passo);
}


function animarAcao(pet, acao, antes) {
  if (semMovimento) {
    return;
  }

  const cartao = galeria.querySelector('article[data-id="' + pet.id + '"]');
  if (!cartao) {
    return; // cartão não está na página (ex.: re-renderizado ou id não encontrado)
  }
  const avatar = cartao.querySelector(".avatar");

  const mudou =
    antes.fome !== pet.fome ||
    antes.energia !== pet.energia ||
    antes.felicidade !== pet.felicidade;

  if (!mudou) {
    animarComClasse(avatar, "tremer"); // o pet recusou: balança a cabeça
    return;
  }

  animarComClasse(avatar, "pulo");
  soltarEmoji(cartao, EMOJIS[acao]);

  ["fome", "energia", "felicidade"].forEach(function (propriedade) {
    const barra = cartao.querySelector("progress." + propriedade);
    const numero = barra.nextElementSibling;
    animarBarra(barra, numero, antes[propriedade], pet[propriedade], 500);
  });
}
