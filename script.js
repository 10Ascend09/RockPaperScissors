function getComputerChoice() {
    computerChoice = Math.random()
    switch (computerChoice) {
        case (computerChoice <= 0.33):
            return 'rock'
            break;
        case (computerChoice >0.33 && computerChoice < 0.66):
            return 'paper'
            break;
        case (computerChoice >= 0.66):
            return 'scissors'
            break;
    }
}

console.log(getComputerChoice());
console.log(getComputerChoice());
console.log(getComputerChoice());
console.log(getComputerChoice());
console.log(getComputerChoice());