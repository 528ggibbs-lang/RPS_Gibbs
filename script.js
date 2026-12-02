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

        //Get computer choice
        let randomNumber = Math.floor(Math.random() * 3);
        let computerChoice;

        if (randomNumber === 0) {
            computerChoice = "rock";
        } else if (randomNumber === 1) {
            computerChoice = "paper";
        } else {
            computerChoice = "scissors";
        }
        console.log("Computer picked: " + computerChoice);

    //show choices as images on screen
        document.getElementById("playerImg").src = "images/" + playerChoice + ".svg";
        document.getElementById("computerImg").src = "images/" + computerChoice + ".svg";
    }

