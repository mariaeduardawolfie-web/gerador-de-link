const config = {
  typingSpeed: 20,
  blockDelay: 1000,
  poemaTypingSpeed: 35
};

const elements = {
  imagemResumo: document.getElementById('imagemResumo'),
  imagemPoema: document.getElementById('imagemPoema'),
  resumo: document.getElementById('resumo'),
  poema: document.getElementById('poema'),
  closeResumo: document.getElementById('closeResumo'),
  closePoema: document.getElementById('closePoema'),
  conteudoResumo: document.getElementById('conteudoResumo'),
  conteudoPoema: document.getElementById('conteudoPoema'),
  modalOverlay: document.getElementById('modalOverlay'),
  progressFill: document.getElementById('progressFill'),
  progressPoema: document.getElementById('progressPoema'),
  titulo: document.getElementById('titulo'),
  tituloResumo: document.getElementById('tituloResumo'),
  tituloPoema: document.getElementById('tituloPoema')
};

const tituloTexto =
  "O Fardo do Homem Branco\ne o Etnocentrismo Racista\ndo Século XIX";

let tituloIndex = 0;

function typeTitle() {
  if (tituloIndex < tituloTexto.length) {
    const char = tituloTexto.charAt(tituloIndex);
    elements.titulo.innerHTML += char === '\n' ? '<br>' : char;
    tituloIndex++;
    setTimeout(typeTitle, 40);
  }
}
typeTitle();

const conteudoResumo = [
  "A ideia do “Fardo do Homem Branco\", difundida por Rudyard Kipling em seu poema de 1899, defendia que os europeus tinham a missão divina de \"civilizar\" outros povos, refletindo uma visão etnocêntrica e racista.",
  
  "No século XIX, durante o auge do imperialismo europeu, essa ideologia foi usada para justificar a colonização da África, Ásia e Oceania, apoiada por teorias pseudocientíficas como o darwinismo social.",
  
  "Na prática, resultou em exploração econômica, trabalho forçado, genocídios, deslocamento de povos e imposição cultural violenta.",
  
  "Seus impactos ainda existem hoje nas desigualdades globais e no racismo estrutural."
];

const conteudoPoema = [
  `Tomai o fardo do Homem Branco -
Envia teus melhores filhos
Vão, condenem seus filhos ao exílio
Para servirem aos seus cativos;
Para esperar, com arreios,
Com agitadores e selvagens
Seus cativos, servos obstinados,
Metade demônio, metade criança.`,

  `Tomai o fardo do Homem Branco -
Continua pacientemente
Encubra-se o terror ameaçador
E veja o espetáculo do orgulho;
Pela fala suave e simples
Explicando centenas de vezes
Procura outro lucro
E outro ganho do trabalho.`,

  `Tomai o fardo do Homem Branco -
As guerras selvagens pela paz -
Encha a boca dos famintos,
E proclama o cessar das doenças;
E quando seu objetivo estiver perto
(O fim que todos procuram)
Olha a indolência e loucura pagã
Levando sua esperança ao chão.`,

  `Tomai o fardo do Homem Branco -
Sem a mão-de-ferro dos reis,
Mas, sim, servir e limpar -`
];

let currentBlockResumo = 0;
let currentBlockPoema = 0;

// ABRIR RESUMO
function showResumo() {
  elements.resumo.classList.add("show");
  elements.modalOverlay.classList.add("show");

  elements.tituloResumo.textContent = "Resumo Histórico";

  elements.conteudoResumo.innerHTML = "";
  elements.progressFill.style.width = "0%";

  currentBlockResumo = 0;
  typeResumo();
}

// TYPE RESUMO
function typeResumo() {
  if (currentBlockResumo < conteudoResumo.length) {
    const p = document.createElement("p");
    elements.conteudoResumo.appendChild(p);

    let i = 0;

    function typeChar() {
      if (i < conteudoResumo[currentBlockResumo].length) {
        p.innerHTML += conteudoResumo[currentBlockResumo].charAt(i);
        i++;
        setTimeout(typeChar, config.typingSpeed);
      } else {
        const progress =
          ((currentBlockResumo + 1) / conteudoResumo.length) * 100;
        elements.progressFill.style.width = progress + "%";
        currentBlockResumo++;
        setTimeout(typeResumo, config.blockDelay);
      }
    }

    typeChar();
  }
}

function showPoema() {
  elements.poema.classList.add("show");
  elements.modalOverlay.classList.add("show");

  elements.tituloPoema.textContent =
    "O Fardo do Homem Branco - Rudyard Kipling (1899)";

  // ✅ LINHA REMOVIDA: elements.imagemPoema.src = "r.jpg"; 

  elements.conteudoPoema.innerHTML = "";
  elements.progressPoema.style.width = "0%";

  currentBlockPoema = 0;
  typePoema();
}

function typePoema() {
  if (currentBlockPoema < conteudoPoema.length) {
    const p = document.createElement("p");
    elements.conteudoPoema.appendChild(p);

    let i = 0;

    function typeChar() {
      if (i < conteudoPoema[currentBlockPoema].length) {
        p.innerHTML += conteudoPoema[currentBlockPoema].charAt(i);
        i++;
        setTimeout(typeChar, config.poemaTypingSpeed);
      } else {
        const progress =
          ((currentBlockPoema + 1) / conteudoPoema.length) * 100;
        elements.progressPoema.style.width = progress + "%";
        currentBlockPoema++;
        setTimeout(typePoema, config.blockDelay + 500);
      }
    }

    typeChar();
  }
}

function hideModal(modal) {
  modal.classList.remove("show");
  elements.modalOverlay.classList.remove("show");
}

elements.imagemResumo.addEventListener("click", showResumo);
elements.imagemPoema.addEventListener("click", showPoema);

elements.closeResumo.addEventListener("click", () =>
  hideModal(elements.resumo)
);

elements.closePoema.addEventListener("click", () =>
  hideModal(elements.poema)
);

elements.modalOverlay.addEventListener("click", () => {
  hideModal(elements.resumo);
  hideModal(elements.poema);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    hideModal(elements.resumo);
    hideModal(elements.poema);
  }
});


document.addEventListener("mousemove", (e) => {
  const imgContainers = document.querySelectorAll(".img-container");

  imgContainers.forEach((container) => {
    const rect = container.getBoundingClientRect();
    const x = (rect.left + rect.width / 2 - e.clientX) / 20;
    const y = (rect.top + rect.height / 2 - e.clientY) / 20;

    container.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
  });
});


window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});