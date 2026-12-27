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
let gameOver = false;



function playGames(userselection, computerSelection) {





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
const scoreBox = document.querySelector(".scoreBox")
const resetBtn = document.createElement("button")
resetBtn.textContent = "Play Again!"
resetBtn.style.backgroundColor = "blue"
resetBtn.style.height = "50px"
resetBtn.style.width = "60px"
resetBtn.style.fontSize = "10px"
resetBtn.style.padding = "10px"
const thwWinner = document.createElement("p")
btn.forEach((button) => {
    button.addEventListener("click", (e) => {
        e.preventDefault()
        if (gameOver) {
            return;
        }
        const humanSelection = getHumanChoice(button.textContent)
        const cSelection = getComputerChoice();
        results.textContent = `human choice:${humanSelection} and computer choice:${cSelection} so   ${playGames(humanSelection, cSelection)}`
        humanScorepoint.textContent = humanScore;
        computerScorepoint.textContent = computerScore;

        if (humanScore === 5) {




            scoreBox.appendChild(resetBtn);
            thwWinner.textContent = "Congratulations! You won!"
            scoreBox.appendChild(thwWinner)
            button.disabled = true
            gameOver = true;
        }
        else if (computerScore === 5) {


            scoreBox.appendChild(resetBtn);
            thwWinner.textContent = "Hard luck You lost"
            scoreBox.appendChild(thwWinner)
            button.disabled = true
            gameOver = true;
        }

    }
    )
})


resetBtn.addEventListener("click", (e) => {
    humanScore = 0;
    computerScore = 0;
    humanScorepoint.textContent = 0
    computerScorepoint.textContent = 0
    gameOver = false;
    btn.forEach((b) => {
        b.disabled = false;
    })
    thwWinner.remove()
    resetBtn.remove()
    results.textContent = " "
})
