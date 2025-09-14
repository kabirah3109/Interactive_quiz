const quizContainer = document.getElementById("quizContainer");

const quizData = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Home Tool Management Layer",
      "Hyperlinks and Text Markup Language",
    ],
    correct: 0,
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["//", "/* */", "#", "<!-- -->"],
    correct: 0,
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Google", "Apple"],
    correct: 1,
  },
  {
    question: "What is the correct way to write a JavaScript array?",
    options: [
      "let colors = (1:'red', 2:'blue')",
      "let colors = ['red', 'blue']",
      "let colors = {red, blue}",
      "let colors = 'red', 'blue'",
    ],
    correct: 1,
  },
  {
    question: "How do you call a function named 'myFunction' in JavaScript?",
    options: [
      "call myFunction()",
      "execute myFunction()",
      "myFunction()",
      "run myFunction()",
    ],
    correct: 2,
  },
  {
    question:
      "Which CSS property is used to change the background color of an element?",
    options: ["color", "bg-color", "background-color", "bgcolor"],
    correct: 2,
  },
  {
    question:
      "How do you select an element with the ID 'header' in JavaScript?",
    options: [
      "document.querySelector('.header')",
      "document.getElementById('header')",
      "document.getElementByClassName('header')",
      "document.select('#header')",
    ],
    correct: 1,
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Colorful Style System",
      "Computer Style Script",
    ],
    correct: 1,
  },
  {
    question:
      "Which method is used to convert a JSON string into a JavaScript object?",
    options: [
      "JSON.stringify()",
      "JSON.parse()",
      "JSON.toObject()",
      "JSON.decode()",
    ],
    correct: 1,
  },
  {
    question: "What is the correct way to write a single-line comment in CSS?",
    options: [
      "// This is a comment",
      "/* This is a comment */",
      "# This is a comment",
      "<!-- This is a comment -->",
    ],
    correct: 1,
  },
];

// Quiz State
let currentQuestion = 0;
let score = 0;
let selectedOptionIndex = null;

// Load Question
function loadQuestion() {
  const q = quizData[currentQuestion];

  let optionsHtml = "";
  q.options.forEach((option, index) => {
    optionsHtml += `
            <li class="option ${
              selectedOptionIndex === index ? "selected" : ""
            }" 
                data-index="${index}">
                ${option}
            </li>
        `;
  });

  quizContainer.innerHTML = `
        <div class="quiz-header">
            <h2>Question ${currentQuestion + 1} of ${quizData.length}</h2>
            <p>${q.question}</p>
        </div>
        <ul class="options">
            ${optionsHtml}
        </ul>
        <button id="nextBtn" class="btn" ${
          selectedOptionIndex === null ? "disabled" : ""
        }>
            ${currentQuestion === quizData.length - 1 ? "Finish" : "Next"}
        </button>
    `;

  // listeners
  document.querySelectorAll(".option").forEach((option) => {
    option.addEventListener("click", selectOption);
  });

  const nextBtn = document.getElementById("nextBtn");
  if (nextBtn) {
    nextBtn.addEventListener("click", goToNext);
  }
}

// Select Option
function selectOption(e) {
  const clickedIndex = parseInt(e.target.getAttribute("data-index"));
  selectedOptionIndex = clickedIndex;

  // Update UI
  document.querySelectorAll(".option").forEach((opt) => {
    opt.classList.remove("selected");
  });
  e.target.classList.add("selected");

  // Enable Next button
  document.getElementById("nextBtn").disabled = false;
}

// Go to Next Question
function goToNext() {
  const q = quizData[currentQuestion];

  // Mark correct/incorrect
  const options = document.querySelectorAll(".option");
  options.forEach((opt, i) => {
    if (i === q.correct) {
      opt.classList.add("correct");
    } else if (i === selectedOptionIndex && i !== q.correct) {
      opt.classList.add("incorrect");
    }
  });

  document.getElementById("nextBtn").disabled = true;
  document.querySelectorAll(".option").forEach((opt) => {
    opt.style.pointerEvents = "none";
  });

  // Check answer
  if (selectedOptionIndex === q.correct) {
    score++;
  }

  // Show next after delay
  setTimeout(() => {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
      selectedOptionIndex = null;
      loadQuestion();
    } else {
      showResult();
    }
  }, 1000);
}

// Show Final Result
function showResult() {
  quizContainer.innerHTML = `
        <div class="quiz-header">
            <h2>🎉 Quiz Complete!</h2>
            <p>You scored <strong>${score}</strong> out of <strong>${
    quizData.length
  }</strong></p>
        </div>
        <div class="score-display">
            Accuracy: ${((score / quizData.length) * 100).toFixed(0)}%
        </div>
        <button id="restartBtn" class="btn">Restart Quiz</button>
    `;

  document.getElementById("restartBtn").addEventListener("click", restartQuiz);
}

// Restart Quiz
function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  selectedOptionIndex = null;
  loadQuestion();
}

// Start on page load
document.addEventListener("DOMContentLoaded", () => {
  if (quizContainer) {
    loadQuestion();
  } else {
    console.error("Quiz container not found!");
  }
});
