//Get Username to use in site
let playerName = prompt("what is your name?");

if (playerName === "" || playerName === null) {
    playerName = "Hooligan";
}
document.getElementById("greeting").textContent = "Welcome, " + playerName + "!";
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
        computerChoice = "mask";
    } else if (randomNumber === 1) {
        computerChoice = "calling card";
    } else {
        computerChoice = "dagger2";
    }
    console.log("Computer picked: " + computerChoice);

    //show choices as images on screen
    document.getElementById("playerImg").src = "images/" + playerChoice + ".svg";
    document.getElementById("computerImg").src = "images/" + computerChoice + ".svg";

    //switches display from "dagger2" to "dagger"
    if (computerChoice === "dagger2") {
        computerChoice = "dagger"
        console.log('Swap Successful!')
    }
    //Determine winner
    let winner;

    if (playerChoice === computerChoice) {
        winner = "tie";
        document.getElementById("roundResult").textContent = `${playerName} picked ${playerChoice}. Computer picked ${computerChoice}. It's a tie!`;

    } else if (
        (playerChoice === "mask" && computerChoice === "dagger") ||
        (playerChoice === "calling card" && computerChoice === "mask") ||
        (playerChoice === "dagger" && computerChoice === "calling card")
    ) {
        winner = "player"
        playerWins = playerWins + 1

        document.getElementById("playerScore").textContent = playerWins;
        document.getElementById("roundResult").textContent = `${playerName} picked ${playerChoice}. Computer picked ${computerChoice}. ${playerName} wins the round!`;
    } else {
        winner = "computer"
        computerWins = computerWins + 1
        document.getElementById("computerScore").textContent = computerWins;
        document.getElementById("roundResult").textContent = `${playerName} picked ${playerChoice}. Computer picked ${computerChoice}. Computer wins the round!`;

    }
}
//fills in one pip for each win
let winsNeeded = 2;

//Show one pip for amount of wins win needed
function updatePips() {
    document.getElementById("pPips").textContent =
        "◆".repeat(playerWins) + "◇".repeat(winsNeeded - playerWins);
    document.getElementById("cPips").textContent =
        "◆".repeat(computerWins) + "◇".repeat(winsNeeded - computerWins);
    // hides choices
    const over = playerWins === winsNeeded || computerWins === winsNeeded;
    document.querySelectorAll('[onclick^="playRound"]').forEach(button => {
        button.classList.toggle("d-none", over);
    });
}

//fresh start logic for starting a new match
function startMatch(needed) {
    winsNeeded = needed;
    playerWins = 0;
    computerWins = 0;

    document.getElementById("playerScore").textContent = 0;
    document.getElementById("computerScore").textContent = 0;
    document.getElementById("playerImg").src = "images/mystery1.svg";
    document.getElementById("computerImg").src = "images/mystery2.svg";
    document.getElementById("roundResult").textContent =
        `Best of ${needed * 2 - 1}! Choose Mask, Calling Card, or Dagger`;
    updatePips();
}

//Run the original playRound, unless the match is over
const originalPlayRound = playRound;
playRound = function (playerChoice) {
    if (playerWins === winsNeeded || computerWins === winsNeeded) {
        return;
    }

    originalPlayRound(playerChoice);
    updatePips();

    if (playerWins === winsNeeded) {
        document.getElementById("roundResult").textContent = `${playerName} wins the match!`;
        showBanner("Shows over!", "win"); //calls verdict banner
    } else if (computerWins === winsNeeded) {
        document.getElementById("roundResult").textContent = "Shadow wins the match!";
        showBanner("Ambush!", "lose"); //calls verdict banner
    }
};

//Make the buttons start a new match
const matchButtons = document.querySelectorAll(".small");
matchButtons[0].addEventListener("click", () => startMatch(2)); //Best of 3
matchButtons[1].addEventListener("click", () => startMatch(3)); //Best of 5

updatePips();


//transitions
let matchWasOver = false;

function fadeReset() {
    const matchIsOver = playerWins === winsNeeded || computerWins === winsNeeded;

    //skips the fade once someone wins
    if (matchIsOver && matchWasOver) {
        return;
    }

    matchWasOver = matchIsOver; //runs for the next click

    const elements = document.querySelectorAll('.choice, #roundResult')

    elements.forEach(element => {
        element.classList.remove('fade-in')

        void element.offsetWidth

        element.classList.add('fade-in')
    });
}

//Show verdict banner with set timer
let bannerTimer;

function showBanner(text, type) {
    const verdict = document.getElementById("verdict")
    document.getElementById("band").textContent = text;

    //stops previous timer
    clearTimeout(bannerTimer);
    verdict.className = "verdict";
    void verdict.offsetWidth; //animation refresh
    verdict.className = "verdict show " + type;

    bannerTimer = setTimeout(() => {
        verdict.classList.remove("show");
    }, 2000);

}