let userInput = document.getElementById("userInput");
let gameResult = document.getElementById("gameResult");
let randomNumber = Math.ceil(Math.random() * 100);
function guessNumber() {
    let gussedNumber = parseInt(userInput.value);

    if (gussedNumber > randomNumber) {
        gameResult.textContent = "Too high, Try again";
        gameResult.style.backgroundColor = "#1e217c";
    }
    else if (gussedNumber < randomNumber) {
        gameResult.textContent = "Too low, try again";
        gameResult.style.backgroundColor = "#1e217c";
    }
    else if (gussedNumber === randomNumber) {
        gameResult.textContent = "Congrates , you have gussed the correct number";
        gameResult.style.backgroundColor = "#00ff3cff";
    }
}