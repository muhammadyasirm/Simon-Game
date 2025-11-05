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
  if (level == 0) {
    let randomColor = getRandomColor();
    console.log(randomColor);
    if (randomColor == 1) {
      gameSequence.push(1);
      red.classList.add("glow");
      setTimeout(() => {
        red.classList.remove("glow");
      }, 200);
    } else if (randomColor == 2) {
      gameSequence.push(2);
      blue.classList.add("glow");
      setTimeout(() => {
        blue.classList.remove("glow");
      }, 200);
    } else if (randomColor == 3) {
      gameSequence.push(3);
      yellow.classList.add("glow");
      setTimeout(() => {
        yellow.classList.remove("glow");
      }, 200);
    } else if (randomColor == 4) {
      gameSequence.push(4);
      green.classList.add("glow");
      setTimeout(() => {
        green.classList.remove("glow");
      }, 200);
    }

    level = 1;
    isStarted = true;
    levelHeading.textContent = `level ${level}`;
    startAgain.textContent = ``;
  }
});

red.addEventListener("click", function () {
  if (isStarted) {
    red.classList.add("clicked");
    setTimeout(() => {
      red.classList.remove("clicked");
    }, 150);
    userSequence.push(1);
    console.log(userSequence);
    check();
  }
});

blue.addEventListener("click", function () {
  if (isStarted) {
    blue.classList.add("clicked");
    setTimeout(() => {
      blue.classList.remove("clicked");
    }, 150);
    userSequence.push(2);
    console.log(userSequence);
    check();
  }
});

yellow.addEventListener("click", function () {
  if (isStarted) {
    yellow.classList.add("clicked");
    setTimeout(() => {
      yellow.classList.remove("clicked");
    }, 150);
    userSequence.push(3);
    console.log(userSequence);
    check();
  }
});

green.addEventListener("click", function () {
  if (isStarted) {
    green.classList.add("clicked");
    setTimeout(() => {
      green.classList.remove("clicked");
    }, 150);
    userSequence.push(4);
    console.log(userSequence);
    check();
  }
});

function getRandomColor() {
  return Math.floor(Math.random() * 4 + 1);
}

function goToNextLevel() {
  level++;
  levelHeading.textContent = `level ${level}`;
  let randomColor = getRandomColor();
  gameSequence.push(randomColor);
  if (randomColor == 1) {
    setTimeout(() => {
      red.classList.add("glow");
    }, 200);

    setTimeout(() => {
      red.classList.remove("glow");
    }, 600);
  } else if (randomColor == 2) {
    setTimeout(() => {
      blue.classList.add("glow");
    }, 200);

    setTimeout(() => {
      blue.classList.remove("glow");
    }, 600);
  } else if (randomColor == 3) {
    setTimeout(() => {
      yellow.classList.add("glow");
    }, 200);

    setTimeout(() => {
      yellow.classList.remove("glow");
    }, 600);
  } else if (randomColor == 4) {
    setTimeout(() => {
      green.classList.add("glow");
    }, 200);

    setTimeout(() => {
      green.classList.remove("glow");
    }, 600);
  }
  console.log("userSequence: " + gameSequence);
  console.log("Game seq : " + gameSequence);
}

function check() {
  if (
    userSequence[userSequence.length - 1] ===
    gameSequence[userSequence.length - 1]
  ) {
    if (userSequence.length == gameSequence.length) {
      userSequence = [];
      goToNextLevel();
    }
  } else {
    body.classList.add("alert");
    setTimeout(() => {
      body.classList.remove("alert");
    }, 300);
    levelHeading.textContent = `Your Score is: ${level}`;
    startAgain.textContent = `Press any to stat again..`;
    level = 0;
    isStarted = false;
  }
}
