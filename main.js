// Setting Game Name
let gameName = "Guess The Word";
document.title = gameName;
document.querySelector("h1").innerHTML = gameName;
document.querySelector(
  "footer"
).innerHTML = `${gameName} Game Created By Magd Wahbi`;
// Setting Game Options
let numberOfTries = 6;
let numberOfLetters = 6;
let cuurntTry = 1;
let numberOfHints = 2;
// Manage Words
let wordToGuess = "";
const words = [
  "Create",
  "Update",
  "Delete",
  "Master",
  "Branch",
  "Mainly",
  "Elzero",
  "School",
];
// Manage Hints
document.querySelector(".hint span").innerHTML = numberOfHints;
const getHintButton = document.querySelector(".hint");
getHintButton.addEventListener("click", getHint);
// Get Random Word To Guess
wordToGuess = words[Math.floor(Math.random() * words.length)].toLowerCase();
let massageArea = document.querySelector(".message");
function generateInput() {
  const inputContainer = document.querySelector(".inputs");
  // Create Main Try Div
  for (let i = 1; i <= numberOfTries; i++) {
    const tryDiv = document.createElement("div");
    tryDiv.classList.add(`try-${i}`);
    tryDiv.innerHTML = `<span>Try ${i}</span>`;
    if (i !== 1) {
      tryDiv.classList.add("disabled-inputs");
    }
    // Create Inputs
    for (let j = 1; j <= numberOfLetters; j++) {
      const input = document.createElement("input");
      input.type = "text";
      input.id = `guess-${i}-letter-${j}`;
      input.setAttribute("maxlength", "1");
      tryDiv.appendChild(input);
    }
    inputContainer.appendChild(tryDiv);
  }
  // Focus on First Input In First Try Element
  inputContainer.children[0].children[1].focus();
  // Diable All Inputs Except First One
  const inputsInDisabledDiv = document.querySelectorAll(
    ".disabled-inputs input"
  );
  inputsInDisabledDiv.forEach((input) => (input.disabled = true));
  const inputs = document.querySelectorAll("input");
  inputs.forEach((input, index) => {
    // Convert Input To UpperCase
    input.addEventListener("input", function () {
      this.value = this.value.toUpperCase();
      const nextInput = inputs[index + 1];
      if (nextInput) nextInput.focus();
    });
    input.addEventListener("keydown", function (event) {
      const currentInedx = Array.from(inputs).indexOf(event.target); // Or This
      // console.log(currentInedx);
      if (event.key === "ArrowRight") {
        const nextInput = currentInedx + 1;
        if (nextInput < inputs.length) inputs[nextInput].focus();
      }
      if (event.key === "ArrowLeft") {
        const prevInput = currentInedx - 1;
        if (prevInput >= 0) inputs[prevInput].focus();
      }
    });
  });
}
const guessButton = document.querySelector(".check");
guessButton.addEventListener("click", handleGuesses);
function handleGuesses() {
  let successGuess = true;
  for (let i = 1; i <= numberOfLetters; i++) {
    const inputField = document.querySelector(
      `#guess-${cuurntTry}-letter-${i}`
    );
    const letter = inputField.value.toLowerCase();
    const actualLetter = wordToGuess[i - 1];
    // Game Logic
    if (letter === actualLetter) {
      // Letter Is Correct And In Place
      inputField.classList.add("in-place");
    } else if (wordToGuess.includes(letter) && letter !== "") {
      // Letter Is Correct But Not In Place
      inputField.classList.add("not-in-place");
      successGuess = false;
    } else {
      // Letter Is Not Correct And Not In Place
      inputField.classList.add("no");
      successGuess = false;
    }
  }
  // Check If User Win Or Lose
  if (successGuess === true) {
    massageArea.innerHTML = `You Win The Word Is <span>${wordToGuess}</span>`;
    if (numberOfHints === 2) {
      massageArea.innerHTML = `<p>Congratz You Didn't Use Hints</p>`;
    }
    // Add Disabled Class On AllTries Div
    let allTries = document.querySelectorAll(".inputs > div");
    allTries.forEach((tryDiv) => tryDiv.classList.add("disabled-inputs"));
    // Disabled guess Button
    guessButton.disabled = true;
    getHintButton.disabled = true;
  } else {
    document
      .querySelector(`.try-${cuurntTry}`)
      .classList.add("disabled-inputs");
    const cuurntTryInputs = document.querySelectorAll(
      `.try-${cuurntTry} input`
    );
    cuurntTryInputs.forEach((input) => (input.disabled = true));
    cuurntTry++;
    const nextTryInput = document.querySelectorAll(`.try-${cuurntTry} input`);
    nextTryInput.forEach((input) => (input.disabled = false));
    let ele = document.querySelector(`.try-${cuurntTry}`);
    if (ele) {
      document
        .querySelector(`.try-${cuurntTry}`)
        .classList.remove("disabled-inputs");
      ele.children[1].focus();
    } else {
      // Disabled Guess Button
      guessButton.disabled = true;
      getHintButton.disabled = true;
      massageArea.innerHTML = `You Lose The Word Is <span>${wordToGuess}</span>`;
    }
  }
}
function getHint() {
  if (numberOfHints > 0) {
    numberOfHints--;
    document.querySelector(".hint span").innerHTML = numberOfHints;
  }
  if (numberOfHints === 0) {
    getHintButton.disabled = true;
  }
  const enabledInputs = document.querySelectorAll("input:not([disabled])");
  const emptyEnabledInputs = Array.from(enabledInputs).filter(
    (input) => input.value === ""
  );
  if (emptyEnabledInputs.length > 0) {
    const randomIndex = Math.floor(Math.random() * emptyEnabledInputs.length);
    const randomInput = emptyEnabledInputs[randomIndex];
    const indexToFill = Array.from(enabledInputs).indexOf(randomInput);
    if (indexToFill !== -1) {
      randomInput.value = wordToGuess[indexToFill].toUpperCase();
    }
  }
}
function handleBackspace(event) {
  if (event.key === "Backspace") {
    const inputs = document.querySelectorAll("input:not([disabled])");
    const currentInedx = Array.from(inputs).indexOf(document.activeElement);
    if (currentInedx > 0) {
      const currentInput = inputs[currentInedx];
      const prevInput = inputs[currentInedx - 1];
      currentInput.value = "";
      prevInput.value = "";
      prevInput.focus();
    }
  }
}
document.addEventListener("keydown", handleBackspace);
window.onload = function () {
  generateInput();
};
/*
[1] clean the Code
[2] develope the game
*/
