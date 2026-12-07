const choices = {
    rock: { icon: "✊", beats: "scissors" },
    paper: { icon: "✋", beats: "rock" },
    scissors: { icon: "✌️", beats: "paper" }
};

const playerScoreElement = document.querySelector("#player-score");
const computerScoreElement = document.querySelector("#computer-score");
const playerPickElement = document.querySelector("#player-pick");
const computerPickElement = document.querySelector("#computer-pick");
const playerNameElement = document.querySelector("#player-name");
const computerNameElement = document.querySelector("#computer-name");
const roundMessageElement = document.querySelector("#round-message");
const roundHintElement = document.querySelector("#round-hint");
const roundCard = document.querySelector(".round-card");

let playerScore = 0;
let computerScore = 0;

function playRound(playerChoice) {
    const computerChoices = Object.keys(choices);
    const computerChoice = computerChoices[Math.floor(Math.random() * computerChoices.length)];

    playerPickElement.textContent = choices[playerChoice].icon;
    computerPickElement.textContent = choices[computerChoice].icon;
    playerNameElement.textContent = playerChoice;
    computerNameElement.textContent = computerChoice;
    roundCard.classList.remove("is-win", "is-loss");

    if (playerChoice === computerChoice) {
        roundMessageElement.textContent = "It's a tie!";
        roundHintElement.textContent = "Try another round";
        return;
    }

    if (choices[playerChoice].beats === computerChoice) {
        playerScore += 1;
        playerScoreElement.textContent = playerScore;
        roundMessageElement.textContent = "You win!";
        roundHintElement.textContent = `${capitalize(playerChoice)} beats ${computerChoice}`;
        roundCard.classList.add("is-win");
        return;
    }

    computerScore += 1;
    computerScoreElement.textContent = computerScore;
    roundMessageElement.textContent = "Computer wins";
    roundHintElement.textContent = `${capitalize(computerChoice)} beats ${playerChoice}`;
    roundCard.classList.add("is-loss");
}

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    playerScoreElement.textContent = "0";
    computerScoreElement.textContent = "0";
    playerPickElement.textContent = "?";
    computerPickElement.textContent = "?";
    playerNameElement.textContent = "Waiting...";
    computerNameElement.textContent = "Waiting...";
    roundMessageElement.textContent = "Choose your move";
    roundHintElement.textContent = "Best of luck!";
    roundCard.classList.remove("is-win", "is-loss");
}

document.querySelectorAll(".move-button").forEach((button) => {
    button.addEventListener("click", () => playRound(button.dataset.choice));
});

document.querySelector("#reset-button").addEventListener("click", resetGame);
