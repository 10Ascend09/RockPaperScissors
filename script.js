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

function createGameLayout() {
    const gameArea = document.createElement("div");
    gameArea.id = "gameArea";
    document.body.appendChild(gameArea);

    const rockButton = document.createElement("button");
    const paperButton = document.createElement("button");
    const scissorsButton = document.createElement("button");
    const scoreboard = document.createElement("div");

    scoreboard.setAttribute("style",`
        background-color:grey;
        width:200px;
        height:200px;
        text-align:center;
        color: white;
        border: 2px soild black;
        border-radius:8px;
        `);
    scoreboard.id = "scoreboard";
    scoreboard.innerText = "Computer Score: 0\n Human Score: 0"

    rockButton.id = "rock";
    paperButton.id = "paper";
    scissorsButton.id = "scissors";
    rockButton.innerText = "rock";
    paperButton.innerText = "paper";
    scissorsButton.innerText = "scissors";


    gameArea.appendChild(scoreboard);
    gameArea.appendChild(rockButton);
    gameArea.appendChild(paperButton);
    gameArea.appendChild(scissorsButton);
    gameArea.addEventListener("click", (e, computerScore, humanScore)=> {
        humanChoice = e.target.id;
        playRound(humanChoice, getComputerChoice(), humanScore, computerScore);
        updateScores(computerScore, humanScore)
        console.log(GameStats);
        if(GameStats.humanScore === 5){
            alert("HUMANITY WON")
            GameStats.humanScore = 0;
            GameStats.computerScore = 0;
            updateScores(computerScore, humanScore)
        } else if (GameStats.computerScore ===5) {
            GameStats.computerScore = 0;
            GameStats.humanScore = 0;
            updateScores(computerScore, humanScore)
            alert("COMPUTER WON")
        }

        
    })
}

function updateScores(humanScore, computerScore,) {
    const scoreboard = document.querySelector("#scoreboard");
    scoreboard.innerText = `Computer Score: ${GameStats.computerScore}\n Human Score: ${GameStats.humanScore}`;
}
function playRound(humanChoice, computerChoice, humanScore, computerScore) {
    //condition for computer victory
    if (humanChoice === 'rock' && computerChoice === 'paper' || humanChoice === 'paper' && computerChoice ==='scissors' || humanChoice === 'scissors' && computerChoice === 'rock') {
        GameStats.computerScore += 1;
    }
    //condition for human victory
    else if (humanChoice === 'rock' && computerChoice === 'scissors' || humanChoice === 'paper' && computerChoice ==='rock' || humanChoice === 'scissors' && computerChoice === 'paper'){
        GameStats.humanScore += 1;
    }
    // condition for draw
    else {
        
        }
    }

let GameStats = {
    humanScore: 0,
    computerScore: 0
}
function Game() {
    createGameLayout(GameStats.humanScore, GameStats.computerScore);
    
}
Game()