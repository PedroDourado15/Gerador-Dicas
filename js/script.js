
const dicas = [
  "Use a técnica Pomodoro: estude 25 minutos e descanse 5.",
  "Comece pelas matérias que você acha mais difíceis.",
  "Faça resumos com suas próprias palavras.",
  "Use flashcards para revisar conteúdos importantes.",
  "Assista a videoaulas apenas depois de tentar entender o conteúdo sozinho.",
  "Anote suas dúvidas para perguntar depois, em vez de interromper o foco.",
  "Defina metas de estudo diárias e acompanhe seu progresso.",
  "Estude em horários em que você se sente mais produtivo.",
  "Evite estudar por longos períodos sem pausas — seu cérebro precisa respirar.",
  "Intercale as matérias para manter o foco e evitar monotonia."
];

const botao = document.querySelector("#botao-dica");
const paragrafoDica = document.querySelector("#dica");

function gerarDica() {
  const indice = Math.floor(Math.random() * dicas.length);
  paragrafoDica.textContent = dicas[indice];
  paragrafoDica.style.animation = "none"; 
  void paragrafoDica.offsetWidth; 
  paragrafoDica.style.animation = "fadeIn 0.5s ease-in-out";
}

botao.addEventListener("click", gerarDica);

