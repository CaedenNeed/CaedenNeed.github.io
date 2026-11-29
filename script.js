const questions = [
    {
        category: "superpowers",
        answers: ["Have super strength", "Have super speed"]
    },
    {
        category: "superpowers",
        answers: ["Be able to fly", "Be invisible"]
    },
    {
        category: "superpowers",
        answers: ["Read minds", "Teleport anywhere"]
    },
    {
        category: "lifestyle",
        answers: ["Always be hot", "Always be cold"]
    },
    {
        category: "lifestyle",
        answers: ["Be rich", "Be famous"]
    },
    {
        category: "lifestyle",
        answers: ["Live in the mountains", "Live on the beach"]
    },
    {
        category: "adventure",
        answers: ["Travel to the past", "Travel to the future"]
    },
    {
        category: "adventure",
        answers: ["Explore space", "Explore the ocean"]
    },
    {
        category: "adventure",
        answers: ["Visit every country", "Live on another planet"]
    }
];

let current = 0;
let activeQuestions = questions;

const choice1 = document.getElementById("choice1");
const choice2 = document.getElementById("choice2");
const result = document.getElementById("result");
const counter = document.getElementById("counter");
const next = document.getElementById("next");

function showQuestion() {
    choice1.textContent = activeQuestions[current].answers[0];
    choice2.textContent = activeQuestions[current].answers[1];

    counter.textContent = "Question " + (current + 1)
        + " of " + activeQuestions.length;

    choice1.setAttribute("aria-pressed", "false");
    choice2.setAttribute("aria-pressed", "false");

    result.textContent = "Select an answer.";

    if (current === activeQuestions.length - 1) {
        next.textContent = "Play Again";
    } else {
        next.textContent = "Next Question";
    }
}

function choose(number) {
    choice1.setAttribute("aria-pressed", number === 1);
    choice2.setAttribute("aria-pressed", number === 2);

    if (number === 1) {
        result.textContent = "You chose: " + choice1.textContent;
    } else {
        result.textContent = "You chose: " + choice2.textContent;
    }
}

function nextQuestion() {
    current++;

    if (current === activeQuestions.length) {
        current = 0;
    }

    showQuestion();
}

function changeCategory() {
    let category = document.getElementById("category").value;

    activeQuestions = [];

    for (let question of questions) {
        if (category === "all" || question.category === category) {
            activeQuestions.push(question);
        }
    }

    restart();
}

function restart() {
    current = 0;
    showQuestion();
}

showQuestion();
