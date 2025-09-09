let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let wrongNumbers = [];

const userInput = document.getElementById("userInput");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const wrongGuessesDisplay = document.getElementById("wrongGuesses");

document.getElementById("sendNumber").addEventListener("click", function () {
  const userGuess = Number(userInput.value);
  attempts++;
  attemptsDisplay.textContent = attempts;

  if (userGuess === secretNumber) {
    message.textContent = "Вітаю! Ви вгадали число!";
    message.style.color = "green";
  } else {
    wrongNumbers.push(userGuess);
    wrongGuessesDisplay.textContent = wrongNumbers.join(", ");

    if (userGuess < secretNumber) {
      message.textContent = "Загадане число більше!";
      message.style.color = "blue";
    } else {
      message.textContent = "Загадане число менше!";
      message.style.color = "red";
    }
  }

  userInput.value = "";
  userInput.focus();
});

document.getElementById("newGame").addEventListener("click", function () {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  attemptsDisplay.textContent = attempts;
  message.textContent = "";
  userInput.value = "";
  wrongNumbers = [];
  wrongGuessesDisplay.textContent = "";
  userInput.focus();
});

userInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    document.getElementById("sendNumber").click();
  }
});

userInput.addEventListener("focus", function () {
  this.placeholder = "";
});

userInput.addEventListener("blur", function () {
  if (this.value === "") {
    this.placeholder = "Введіть число";
  }
});

userInput.addEventListener("input", function () {
  if (this.value === "") return;
  if (this.value > 100) this.value = 100;
  if (this.value < 1) this.value = 1;
});
