const nonBtn = document.getElementById("non");
const ouiBtn = document.getElementById("oui");
const coeursDiv = document.getElementById("coeurs");
const video = document.getElementById("video");
const questionDiv = document.getElementById("question");
const messageDiv = document.getElementById("message");

// Déplacement du bouton "Non"
nonBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);
  nonBtn.style.left = x + "px";
  nonBtn.style.top = y + "px";
});

// Action du bouton "Oui"
ouiBtn.addEventListener("click", () => {
  // Supprimer la question et les boutons
  questionDiv.style.display = "none";

  // Afficher le message romantique
  messageDiv.textContent = "Bon ne mélange pas les temps et les sentiments❤️";

  // Afficher et lancer la vidéo
  video.style.display = "block";
  video.play();

  // Générer des cœurs qui tombent
  setInterval(() => {
    const coeur = document.createElement("div");
    coeur.className = "coeur";
    coeur.innerHTML = "❤️";
    coeur.style.left = Math.random() * window.innerWidth + "px";
    coeursDiv.appendChild(coeur);
    setTimeout(() => coeur.remove(), 4000);
  }, 300);
});