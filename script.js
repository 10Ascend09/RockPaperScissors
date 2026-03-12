function getComputerChoice() {
    computerChoice = Math.random()
    if (computerChoice <= 0.33){
        return 'rock';
    }
    else if (computerChoice > 0.33 && computerChoice < 0.66){
        return 'paper';
    }
    else if (computerChoice >= 0.66) {
        return 'scissors';
    }
}

function getHumanChoice(params) {
    let humanChoice = prompt("Choose: rock, paper, scissors?").toLowerCase();
    return humanChoice;   
}


function playGame(params) {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
    //condition for computer victory
    if (humanChoice === 'rock' && computerChoice === 'paper' || humanChoice === 'paper' && computerChoice ==='scissors' || humanChoice === 'scissors' && computerChoice === 'rock') {
        computerScore += 1;
        console.log(`You lose! ro${computerChoice} beats ${humanChoice}`);
    }
    //condition for human victory
    else if (humanChoice === 'rock' && computerChoice === 'scissors' || humanChoice === 'paper' && computerChoice ==='rock' || humanChoice === 'scissors' && computerChoice === 'paper'){
        humanScore += 1;
        console.log(`You win! ${humanChoice} beats ${computerChoice}`);
    }
    // condition for draw
    else {
        console.log("It's a draw!");
        
        }
    }

    // Game Loop
    for (let i = 0; i < 5; i++) {
        playRound(getHumanChoice(),getComputerChoice());
    }
    console.log(`Your score: ${humanScore}\nComputer score: ${computerScore}`);
    return;
}


playGame();