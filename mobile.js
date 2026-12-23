//Get Username to use in site
let playerName = prompt("what is your name?");

if (playerName === "" || playerName === null) {
    playerName = "Hooligan";
}
document.getElementById("greetingName").textContent = playerName;
document.getElementById("playerLabel").textContent = playerName;

//Set Scoring Variables
let playerWins = 0;
let computerWins = 0;

//Function that plays the round
function playRound(playerChoice) {
    console.log("Player picked: " + playerChoice);

    //Get computer choice
    let randomNumber = Math.floor(Math.random() * 3);
    let computerChoice;

    if (randomNumber === 0) {
        computerChoice = "veil";
    } else if (randomNumber === 1) {
        computerChoice = "strike";
    } else {
        computerChoice = "slash";
    }
    console.log("Computer picked: " + computerChoice);

    //Determine winner
    let winner;

    if (playerChoice === computerChoice) {
        winner = "tie";
        document.getElementById("roundResult").textContent = `${playerName}: ${playerChoice}. \nComputer: ${computerChoice}. \nIt's a tie!`;

    } else if (
        (playerChoice === "veil" && computerChoice === "slash") ||
        (playerChoice === "strike" && computerChoice === "veil") ||
        (playerChoice === "slash" && computerChoice === "strike")
    ) {
        winner = "player"
        playerWins = playerWins + 1
        document.getElementById("roundResult").textContent = `${playerName}: ${playerChoice}. \nComputer: ${computerChoice}. \n${playerName} wins the round!`;
    } else {
        winner = "computer"
        computerWins = computerWins + 1
        document.getElementById("roundResult").textContent = `${playerName}: ${playerChoice}. \nComputer: ${computerChoice}. \nComputer wins the round!`;

    }
}
const winsNeeded = 2; //best of 3
const result = document.getElementById("roundResult");
const moveButtons = document.querySelectorAll("[data-move]");

//drain a wave by the number of rounds its owner has lost
function updateWave(id, losses) {
    const wave = document.getElementById(id);
    const hidden = (losses / winsNeeded) * 100;
    wave.querySelector(".fill").style.clipPath = `inset(-50% ${hidden}% -50% 0) view-box`;
    wave.setAttribute("aria-valuenow", winsNeeded - losses);
}

//update the waves, fade in the text and lock the moves when the match ends
function refresh() {
    updateWave("playerWave", computerWins);
    updateWave("shadowWave", playerWins);

    const matchIsOver = playerWins === winsNeeded || computerWins === winsNeeded;
    moveButtons.forEach(button => button.disabled = matchIsOver);

    result.classList.remove("fade-in");
    void result.offsetWidth;
    result.classList.add("fade-in");
}

moveButtons.forEach(button => {
    button.addEventListener("click", () => {
        playRound(button.dataset.move);

        if (playerWins === winsNeeded) {
            result.textContent = `${playerName} wins the match!`;
        } else if (computerWins === winsNeeded) {
            result.textContent = "Shadow wins the match!";
        }
        refresh();
    });
});

document.getElementById("playAgain").addEventListener("click", () => {
    playerWins = 0;
    computerWins = 0;
    result.textContent = "Best of 3. Choose your move.";
    refresh();
});