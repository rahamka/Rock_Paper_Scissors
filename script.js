const buttons = document.querySelectorAll(".choices img");
const statusBtn = document.getElementById("statusBtn");
const myScore = document.getElementById("myScore");
const computerScore = document.getElementById("computerScore");

let user = 0;
let comp = 0;

// computer choice
function getComputerChoice() {
  const options = ["rock", "paper", "scissors"];
  return options[Math.floor(Math.random() * options.length)];
}

// winner check
function getWinner(userChoice, compChoice) {
  if (userChoice === compChoice) return "draw";

  if (
    (userChoice === "rock" && compChoice === "scissors") ||
    (userChoice === "paper" && compChoice === "rock") ||
    (userChoice === "scissors" && compChoice === "paper")
  ) {
    return "user";
  }

  return "comp";
}

// game logic
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const userChoice = btn.id;
    const compChoice = getComputerChoice();
    const winner = getWinner(userChoice, compChoice);

    if (winner === "user") {
      user++;
      statusBtn.textContent = `You Win! ${userChoice} beats ${compChoice}`;
    } else if (winner === "comp") {
      comp++;
      statusBtn.textContent = `You Lose! ${compChoice} beats ${userChoice}`;
    } else {
      statusBtn.textContent = `Draw! You both chose ${userChoice}`;
    }

    myScore.textContent = user;
    computerScore.textContent = comp;
  });
});
