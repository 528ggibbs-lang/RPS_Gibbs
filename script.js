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

    //fills in one pip for each win
    function updatePips() {
        const totalPips = 3;
        const playerFilled = Math.min(playerWins, totalPips);
        const computerFilled = Math.min(computerWins, totalPips);

        document.getElementById("pPips").textContent =
            "◆".repeat(playerFilled) + "◇".repeat(totalPips - playerFilled);
        document.getElementById("cPips").textContent =
            "◆".repeat(computerFilled) + "◇".repeat(totalPips - computerFilled);
    }

    //runs the round and then updates the pips
    const originalPlayRound = playRound;
    playRound = function (playerChoice) {
        originalPlayRound(playerChoice);
        updatePips();
    };
    console.log('Player wins: ' + playerWins)
    console.log('Computer wins: ' + computerWins)
    console.log('Winner: ' + winner)
}
    //comment for gabe, add best of 3/5 logic
