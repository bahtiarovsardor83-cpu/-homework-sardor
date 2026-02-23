const btn = document.getElementById("btn");
const questionText = document.getElementById("question");
const answerInput = document.getElementById("answer");
const message = document.getElementById("message");

const questions = [
    {
        question: "1. Как объявить переменную?",
        answers: ["let", "var", "const"]
    },
    {
        question: "2. Какой оператор строгого сравнения?",
        answers: ["==="]
    },
    {
        question: "3. Функция для вывода в консоль?",
        answers: ["console.log"]
    },
    {
        question: "4. Метод получения элемента по id?",
        answers: ["getelementbyid"]
    },
    {
        question: "5. Какой язык используется для стилей?",
        answers: ["css"]
    }
];

let currentQuestion = 0;

function showQuestion() {
    questionText.textContent = questions[currentQuestion].question;
    answerInput.value = "";
}

showQuestion();

btn.addEventListener("click", function () {

    const userAnswer = answerInput.value.toLowerCase();

    if (questions[currentQuestion].answers.includes(userAnswer)) {
        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
            message.textContent = "Правильно ✅";
            message.style.color = "green";
        } else {
            questionText.textContent = "";
            answerInput.style.display = "none";
            btn.style.display = "none";
            message.textContent = "Поздравляю! Ты прошёл тест 🎉";
            message.style.color = "green";
        }

    } else {
        message.textContent = "Неправильно ❌ Попробуй ещё раз";
        message.style.color = "red";
    }

});