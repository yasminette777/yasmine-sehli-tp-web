
// Récupération des éléments HTML
const choices = document.querySelectorAll(".choice");
const playerChoice = document.getElementById("playerChoice");
const computerChoice = document.getElementById("computerChoice");
const message = document.getElementById("message");
const playerScore = document.getElementById("playerScore");
const computerScore = document.getElementById("computerScore");
const resetBtn = document.getElementById("reset");

// Initialisation des scores
let scorePlayer = 0;
let scoreComputer = 0;

// Les choix possibles
const options = ["pierre", "feuille", "ciseaux"];

// Fonction pour jouer
function playGame(event) {

    const player = event.currentTarget.dataset.choice;

    // Choix aléatoire de l'ordinateur
    const randomIndex = Math.floor(Math.random() * 3);
    const computer = options[randomIndex];

    // Affichage des choix
    playerChoice.textContent = player;
    computerChoice.textContent = computer;

    // Vérification du résultat
    if (player === computer) {
        message.textContent = "Égalité !";
    }

    else if (
        (player === "pierre" && computer === "ciseaux") ||
        (player === "feuille" && computer === "pierre") ||
        (player === "ciseaux" && computer === "feuille")
    ) {
        message.textContent = "Bravo ! Vous avez gagné !";
        scorePlayer++;
    }

    else {
        message.textContent = "Dommage ! L'ordinateur a gagné !";
        scoreComputer++;
    }

    // Mise à jour des scores
    playerScore.textContent = scorePlayer;
    computerScore.textContent = scoreComputer;
}

// Fonction pour réinitialiser le jeu
function resetGame() {
    scorePlayer = 0;
    scoreComputer = 0;

    playerScore.textContent = 0;
    computerScore.textContent = 0;

    playerChoice.textContent = "-";
    computerChoice.textContent = "-";

    message.textContent = "Faites votre choix !";
}

// Événements des boutons
choices.forEach(function(button) {
    button.addEventListener("click", playGame);
});

resetBtn.addEventListener("click", resetGame);
