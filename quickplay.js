const questions = [
    ["Control fire", "Control water"],
    ["Live in space", "Live underwater"],
    ["Read minds", "See the future"],
    ["Have super strength", "Have super speed"],
    ["Never need sleep", "Never need food"],
    ["Be extremely lucky", "Be extremely smart"],
    ["Live in the past", "Live in the future"],
    ["Always be early", "Always be late"],
    ["Travel for free", "Eat for free"],
    ["Be able to fly", "Be invisible"]
];

let current = 0;
let score = 0;
let time = 10;
let timer;
let untimed = false;

function startGame() {
    clearInterval(timer);

    current = 0;
    score = 0;
    untimed = document.getElementById("noTimer").checked;

    document.getElementById("startScreen").hidden = true;
    document.getElementById("endScreen").hidden = true;
    document.getElementById("gameScreen").hidden = false;

    showQuestion();
}

function showQuestion() {
    clearInterval(timer);

    if (current === questions.length) {
        endGame();
        return;
    }

    document.getElementById("choice1").textContent =
        questions[current][0];

    document.getElementById("choice2").textContent =
        questions[current][1];

    document.getElementById("counter").textContent =
        "Question " + (current + 1) + " of " + questions.length;

    document.getElementById("score").textContent =
        "Answered: " + score;

    document.getElementById("choice1").focus();

    time = 10;

    if (untimed) {
        document.getElementById("timer").textContent = "Untimed";
    } else {
        document.getElementById("timer").textContent =
            time + " seconds";

        timer = setInterval(countdown, 1000);
    }
}

function countdown() {
    time--;

    document.getElementById("timer").textContent =
        time + " seconds";

    if (time === 0) {
        nextQuestion();
    }
}

function answer() {
    score++;
    nextQuestion();
}

function nextQuestion() {
    clearInterval(timer);
    current++;
    showQuestion();
}

function endGame() {
    clearInterval(timer);

    document.getElementById("gameScreen").hidden = true;
    document.getElementById("endScreen").hidden = false;

    document.getElementById("finalScore").textContent =
        "You answered " + score + " out of " +
        questions.length + " questions.";

    document.getElementById("endTitle").focus();
}

function restartGame() {
    clearInterval(timer);

    document.getElementById("gameScreen").hidden = true;
    document.getElementById("endScreen").hidden = true;
    document.getElementById("startScreen").hidden = false;

    document.getElementById("noTimer").focus();
}
