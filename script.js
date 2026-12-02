//Get Username to use in site
    let playerName = prompt("what is your name?");

    if (playerName === "" || playerName === null) {
        playerName = "Hooligan";
    }
    document.getElementById("greeting").textContent = "Welcome, " +playerName + "!";
    document.getElementById("playerLabel").textContent = playerName;

//Set Scoring Variables
    let playerWins = 0;
    let computerWins = 0;

//Function that plays the round
    function playRound(playerChoice) {
        console.log("Player picked: " + playerChoice);
    }