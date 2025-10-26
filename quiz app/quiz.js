const questions = [
  {
    question: "1️⃣ What is the capital of Pakistan?",
    options: ["Karachi", "Lahore", "Islamabad", "Peshawar"],
    answer: "Islamabad"
  },
  {
    question: "2️⃣ Which language is used for web apps?",
    options: ["Python", "C++", "JavaScript", "Swift"],
    answer: "JavaScript"
  },
  {
    question: "3️⃣ 2 + 5 x 2 = ?",
    options: ["14", "9", "10", "12"],
    answer: "12"
  },
  {
    question: "4️⃣ What does HTML stand for?",
    options: [
      "Hyper Trainer Marking Language",
      "Hyper Text Markup Language",
      "Hyper Text Making Links",
      "High Text Machine Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "5️⃣ Who created Microsoft?",
    options: ["Steve Jobs", "Bill Gates", "Elon Musk", "Mark Zuckerberg"],
    answer: "Bill Gates"
  }
];

let currentQuestionIndex = 0;
let score = 0;


let quizBox = document.querySelector(".quiz");
let questionText = document.getElementById("question");
let optionList = document.querySelector(".option_group");
let submitButton = document.getElementById("submit");
let resultBox = document.querySelector(".result-box");
let scoreText = document.querySelector(".score-text");
let restartButton = document.getElementById("restart");
let scoreDisplay = document.querySelector(".score-texts");

function loadQuestion() {
    let currentQuestion = questions[currentQuestionIndex];
    questionText.innerHTML = currentQuestion.question;

    let option = document.querySelectorAll(".option_group li");
    option.forEach((option, index) => {
        option.innerHTML = currentQuestion.options[index];
        option.onclick = () => {
            optionList.querySelectorAll("li").forEach(li => {
                li.classList.remove("selected");
            });
            option.classList.add("selected");
        };
    });
    load()
}

submitButton.addEventListener("click", () => {
    let selectedOption = optionList.querySelector("li.selected");
    if(!selectedOption) return alert("Please select an option!");
    let answer = selectedOption.innerHTML;
    if(answer === questions[currentQuestionIndex].answer) {
        score++;
        scoreDisplay.innerHTML = `Score: ${score}`;
    }
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
   setTimeout(() => {
       quizBox.style.display = "none";
       resultBox.style.display = "block";
       scoreText.innerHTML = `You scored ${score} out of ${questions.length}`;
   }, 1000);
}

restartButton.addEventListener("click", () => {
    setTimeout(() => {
    currentQuestionIndex = 0;
    score = 0;
    resultBox.style.display = "none";
    quizBox.style.display = "block";
    loadQuestion();
    }, 1000);
   
});


loadQuestion();
