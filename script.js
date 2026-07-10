function getComputerChoice() {

    let random = Math.floor((Math.random() * 3) + 1);
    if (random === 1) {
        return "rock";
    }
    else if (random === 2) {
        return "paper";
    }
    else {
        return "scissors"
    }
}

function getHumanChoice(userChoice) {
    return userChoice;
}



let humanScore = 0;
let computerScore = 0;


function playGames() {
    const humanSelection = getHumanChoice(prompt("Enter your choice Rock,Paper,Scissors: ").toLowerCase());
    const computerSelection = getComputerChoice();



    function playRound(humanChoice, computerChoice) {


        if (humanChoice === "rock" && computerChoice === "scissors") {
            ++humanScore
            return "You win";

        }
        else if (humanChoice === "scissors" && computerChoice === "paper") {
            ++humanScore;
            return "You win";

        }
        else if (humanChoice === "paper" && computerChoice === "rock") {
            ++humanScore;
            return "You win";
        }
        else if (humanChoice === computerChoice) {
            return "it's draw";

        }
        else {
            ++computerScore;
            return "You lose";

        }
    }

    return playRound(humanSelection, computerSelection);

}


console.log(playGames())
console.log(playGames())
console.log(playGames())
console.log(playGames())
console.log(playGames())



console.log(humanScore)
console.log(computerScore)




