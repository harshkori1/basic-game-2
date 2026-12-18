function getResult(userChoice, compChoice) {
  if (userChoice === compChoice) {
    return "draw";
  }

  if (
    (userChoice === "rock" && compChoice === "scissors") ||
    (userChoice === "paper" && compChoice === "rock") ||
    (userChoice === "scissors" && compChoice === "paper")
  ) {
    return "win";
  }

  return "lose";
}

if (typeof module !== "undefined") {
  module.exports = { getResult };
}