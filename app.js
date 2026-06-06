let userScores = 0;
let compScores = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
let userScoreBoard = document.querySelector("#user-scores");
let compScoresBoard = document.querySelector("#comp-scores");

const compGame = () => {
  let options = ["rock", "paper", "scissors"];
  let idx = Math.floor(Math.random() * 3);
  return options[idx];
};

const gameDraw = () => {
  console.log("Game was Draw");
  msg.innerText = "Game was Draw. Play again.";
  msg.style.backgroundColor = "#081b31";
  //   msg.innerText = `Your Game was Draw. Play again.`;
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScores++;
    userScoreBoard.innerText = userScores;
    msg.innerText = `Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
    // msg.innerText = `Your ${userChoice} beats ${compChoice}`;
  } else {
    compScores++;
    compScoresBoard.innerText = compScores;
    msg.innerText = `${compChoice} beats Your ${userChoice}`;
    msg.style.backgroundColor = "red";
    // msg.innerText = ;
  }
};

const playGame = (userChoice) => {
  let compChoice = compGame();
  console.log("User choice", userChoice);
  console.log("Comp CHoice", compChoice);

  if (userChoice === compChoice) {
    gameDraw();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      // Paper, Scissors
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      // Rock, Scissors
      userWin = compChoice === "scissors" ? false : true;
    } else {
      // Rock, Paper
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    // console.log("choice was clicked", userChoice);
    playGame(userChoice);
  });
});
