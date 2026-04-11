let red = document.querySelector(".red");
let blue = document.querySelector(".blue");
let yellow = document.querySelector(".yellow");
let green = document.querySelector(".green");

let body = document.querySelector("body");
let startAgain = document.querySelector("#startAgain");
let levelHeading = document.querySelector("#level");

let level = 0;
let isStarted = false;

let gameSequence = [];
let userSequence = [];

document.addEventListener("keypress", function () {
  if (!isStarted) {
    isStarted = true;
    level = 0;
    gameSequence = [];
    userSequence = [];

    startAgain.textContent = "";
    goToNextLevel();
  }
});

red.addEventListener("click", () => handleUserClick(1, red));
blue.addEventListener("click", () => handleUserClick(2, blue));
yellow.addEventListener("click", () => handleUserClick(3, yellow));
green.addEventListener("click", () => handleUserClick(4, green));

function handleUserClick(colorNumber, element) {
  if (!isStarted) return;

  element.classList.add("clicked");
  setTimeout(() => element.classList.remove("clicked"), 150);

  userSequence.push(colorNumber);
  check();
}

function getRandomColor() {
  return Math.floor(Math.random() * 4 + 1);
}

function goToNextLevel() {
  userSequence = [];
  level++;
  levelHeading.textContent = `Level ${level}`;

  let randomColor = getRandomColor();
  gameSequence.push(randomColor);

  showColor(randomColor);

  console.log("Game Sequence:", gameSequence);
}

function showColor(color) {
  let element;

  if (color == 1) element = red;
  else if (color == 2) element = blue;
  else if (color == 3) element = yellow;
  else if (color == 4) element = green;

  element.classList.add("glow");
  setTimeout(() => element.classList.remove("glow"), 400);
}

function check() {
  let index = userSequence.length - 1;

  if (userSequence[index] === gameSequence[index]) {
    // ✅ if user completed full sequence
    if (userSequence.length === gameSequence.length) {
      setTimeout(() => {
        goToNextLevel();
      }, 600);
    }
  } else {
    body.classList.add("alert");
    setTimeout(() => body.classList.remove("alert"), 300);

    levelHeading.textContent = `Game Over! Score: ${level}`;
    startAgain.textContent = "Press any key to restart";

    resetGame();
  }
}

function resetGame() {
  level = 0;
  isStarted = false;
  gameSequence = [];
  userSequence = [];
}
