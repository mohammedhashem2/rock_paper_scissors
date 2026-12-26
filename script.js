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




function playGames(userselection, computerSelection) {


    console.log("Computer:", computerSelection);
    console.log("Human:", userselection);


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

    return playRound(userselection, computerSelection);

}

const humanScorepoint = document.querySelector(".humanscore")
const computerScorepoint = document.querySelector(".computerscore")
const btn = document.querySelectorAll("button");
const results = document.querySelector(".results")
btn.forEach((button) => {
    button.addEventListener("click", (e) => {
        e.preventDefault()
        const humanSelection = getHumanChoice(button.textContent)
        const cSelection = getComputerChoice();
        results.textContent = playGames(humanSelection, cSelection)
        humanScorepoint.textContent = humanScore;
        computerScorepoint.textContent = computerScore;
        for (let i = 0; i < 5; i++) { }
        if (humanScore === 5) {
            alert("You Win!")
        }
        else if (computerScore === 5) {
            alert("You Lose!")
        }
        else {
            alert("it's draw")
        }

    }
    )
})








