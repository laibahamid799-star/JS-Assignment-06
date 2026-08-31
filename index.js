// ===============================
// GAME SETTINGS
// ===============================

const levels = {
    easy: {
        min: 1,
        max: 10,
        attempts: 5
    },

    medium: {
        min: 1,
        max: 50,
        attempts: 7
    },

    hard: {
        min: 1,
        max: 100,
        attempts: 10
    }
};


// ===============================
// DOM ELEMENTS
// ===============================

const levelButtons = document.querySelectorAll(".level-btn");

const rangeText = document.getElementById("range");
const attemptsText = document.getElementById("attempts");

const message = document.getElementById("message");

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");

const guessList = document.getElementById("guessList");

const newGameBtn = document.getElementById("newGameBtn");


// ===============================
// GAME VARIABLES
// ===============================

let currentLevel = "easy";

let secretNumber;

let attemptsLeft;

let previousGuesses = [];


// ===============================
// START GAME FUNCTION
// ===============================

function startGame() {

    const level = levels[currentLevel];

    secretNumber = generateRandomNumber(
        level.min,
        level.max
    );

    attemptsLeft = level.attempts;

    previousGuesses = [];

    rangeText.textContent =
        `${level.min} - ${level.max}`;

    attemptsText.textContent =
        attemptsLeft;

    guessInput.value = "";

    guessInput.disabled = false;

    guessBtn.disabled = false;

    guessList.innerHTML =
        `<span class="empty">No guesses yet</span>`;

    message.textContent =
        "🤔 Make your first guess!";

    guessInput.focus();

    console.log("Secret Number:", secretNumber);
}


// ===============================
// RANDOM NUMBER FUNCTION
// ===============================

function generateRandomNumber(min, max) {

    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;
}


// ===============================
// CHECK GUESS FUNCTION
// ===============================

function checkGuess() {

    const guess = Number(guessInput.value);

    const level = levels[currentLevel];

    // Empty input
    if (guessInput.value === "") {

        message.textContent =
            "⚠️ Please enter a number!";

        return;
    }


    // Range validation
    if (guess < level.min || guess > level.max) {

        message.textContent =
            `⚠️ Enter a number between ${level.min} and ${level.max}`;

        return;
    }


    // Duplicate guess
    if (previousGuesses.includes(guess)) {

        message.textContent =
            "🔁 You already tried this number!";

        return;
    }


    // Store guess
    previousGuesses.push(guess);

    displayGuess(guess);


    // Decrease attempts
    attemptsLeft--;

    attemptsText.textContent =
        attemptsLeft;


    // Correct answer
    if (guess === secretNumber) {

        message.textContent =
            `🎉 Congratulations! ${secretNumber} is correct!`;

        message.style.background =
            "rgba(34, 197, 94, 0.25)";

        endGame();

        return;
    }


    // Higher / Lower hint
    if (guess < secretNumber) {

        message.textContent =
            "📈 Too low! Try a higher number.";

    } else {

        message.textContent =
            "📉 Too high! Try a lower number.";
    }


    // Game over
    if (attemptsLeft === 0) {

        message.textContent =
            `💀 Game Over! The number was ${secretNumber}.`;

        message.style.background =
            "rgba(239, 68, 68, 0.25)";

        endGame();
    }


    guessInput.value = "";
    guessInput.focus();
}


// ===============================
// DISPLAY GUESS FUNCTION
// ===============================

function displayGuess(guess) {

    // Remove empty message
    const empty =
        guessList.querySelector(".empty");

    if (empty) {
        empty.remove();
    }


    const guessElement =
        document.createElement("span");

    guessElement.classList.add("guess");

    guessElement.textContent =
        guess;

    guessList.appendChild(
        guessElement
    );
}


// ===============================
// END GAME FUNCTION
// ===============================

function endGame() {

    guessInput.disabled = true;

    guessBtn.disabled = true;
}


// ===============================
// LEVEL CHANGE FUNCTION
// ===============================

function changeLevel(level) {

    currentLevel = level;

    // Remove active class
    levelButtons.forEach(button => {
        button.classList.remove("active");
    });


    // Add active class
    const selectedButton =
        document.querySelector(
            `[data-level="${level}"]`
        );

    selectedButton.classList.add("active");


    // Start new game
    message.style.background =
        "rgba(255,255,255,0.08)";

    startGame();
}


// ===============================
// EVENTS
// ===============================

// Guess button click
guessBtn.addEventListener(
    "click",
    checkGuess
);


// Enter key
guessInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {
            checkGuess();
        }

    }
);


// Level buttons
levelButtons.forEach(button => {

    button.addEventListener(
        "click",
        function() {

            const level =
                this.dataset.level;

            changeLevel(level);

        }
    );

});


// New game button
newGameBtn.addEventListener(
    "click",
    function() {

        message.style.background =
            "rgba(255,255,255,0.08)";

        startGame();

    }
);


// ===============================
// INITIAL GAME
// ===============================

startGame();
