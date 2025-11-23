const questions = [{
        question: "Who was the father of Arjuna?",
        answers: [
            { text: "Indra", correct: true },
            { text: "Surya", correct: false },
            { text: "Yama", correct: false },
            { text: "Varuna", correct: false },
        ]
    },
    {
        question: "What is the name of the battlefield where the Mahabharata war took place?",
        answers: [
            { text: "Panchala", correct: false },
            { text: "Hastinapura", correct: false },
            { text: "Kurukshetra", correct: true },
            { text: "Dwaraka", correct: false },
        ]
    },
    {
        question: "Who was the eldest of the Pandavas?",
        answers: [
            { text: "Bhima", correct: false },
            { text: "Arjuna", correct: false },
            { text: "Nakulu", correct: false },
            { text: "Yudhishtira", correct: true },
        ]
    },
    {
        question: "Who composed the Mahabharata?",
        answers: [
            { text: "Valmiki", correct: false },
            { text: "Ved Vyasa", correct: true },
            { text: "Tulsi Das", correct: false },
            { text: "Kali Das", correct: false },
        ]
    },
    {
        question: "What was the name of Arjuna’s famous bow?",
        answers: [
            { text: "Gandiva", correct: true },
            { text: "Pinaka", correct: false },
            { text: "Sharanga", correct: false },
            { text: "Kodanda", correct: false },
        ]
    },
];
const questionElement = document.querySelector(".question")
const answerElement = document.querySelector(".buttons")
const nextElement = document.querySelector(".next")

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextElement.innerHTML = "Next";
    showQuestions();
}

function showQuestions() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    let liveQuestion = questionNo + ". " + currentQuestion.question;
    questionElement.innerHTML = liveQuestion;

    currentQuestion.answers.forEach(answer => {
        const answerbtn = document.createElement("button")
        answerbtn.innerHTML = answer.text;
        answerbtn.classList.add("btn");
        answerElement.appendChild(answerbtn);
        if (answer.correct) {
            answerbtn.dataset.correct = answer.correct;
        }
        answerbtn.addEventListener("click", selectAnswer)
    })
}

function resetState() {
    nextElement.style.display = "none"
    while (answerElement.firstChild) {
        answerElement.removeChild(answerElement.firstChild)
    }
}

function selectAnswer(e) {
    const selectedbtn = e.target;
    const isCorrect = selectedbtn.dataset.correct == "true";
    if (isCorrect) {
        selectedbtn.classList.add("correct")
        score++;
    } else {
        selectedbtn.classList.add("incorrect")
    }
    Array.from(answerElement.children).forEach(buttons => {
        if (buttons.dataset.correct === "true") {
            buttons.classList.add("correct")
        }
        buttons.disabled = true
    })
    nextElement.style.display = "block"

}

function showScore() {
    resetState();
    questionElement.innerHTML = `Your final score: ${score}`
    nextElement.innerHTML = "Play Again"
    nextElement.style.display = "block"
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestions();
    } else {
        showScore()
    }
}
nextElement.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
})
startQuiz();