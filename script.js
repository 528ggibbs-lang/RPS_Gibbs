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
        computerChoice = "Mask";
    } else if (randomNumber === 1) {
        computerChoice = "Calling card";
    } else {
        computerChoice = "Dagger2";
    }
    console.log("Computer picked: " + computerChoice);

    //show choices as images on screen
    document.getElementById("playerImg").src = "images/" + playerChoice + ".svg";
    document.getElementById("computerImg").src = "images/" + computerChoice + ".svg";

    //switches display from "dagger2" to "dagger"
    if (computerChoice === "Dagger2") {
            computerChoice = "Dagger"
            console.log('Swap Successful!')
        }
    //Determine winner
    let winner;

    if (playerChoice === computerChoice) {
        winner = "tie";
        document.getElementById("roundResult").textContent = `${playerName} picked ${playerChoice}. Computer picked ${computerChoice}. It's a tie!`;

    } else if (
        (playerChoice === "Mask" && computerChoice === "Dagger2") ||
        (playerChoice === "Calling card" && computerChoice === "Mask") ||
        (playerChoice === "Dagger" && computerChoice === "Calling card")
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

    console.log('Player wins: ' + playerWins)
    console.log('Computer wins: ' + computerWins)
    console.log('Winner: ' + winner)
}

