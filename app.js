// we need array of an object questions
const questions = [
  {
    question: "Which keyword declares a constant variable?",
    options: ["var", "let", "const", "static"],
    answer: "const"
  },
  {
    question: "Which symbol is used for strict equality in JS?",
    options: ["=", "==", "===", "!=="],
    answer: "==="
  },
  {
    question: "Which method converts a JSON string into a JS object?",
    options: ["JSON.stringify()", "JSON.parse()", "JSON.toObject()", "Object.parse()"],
    answer: "JSON.parse()"
  },
  {
    question: "What data type is returned by typeof []?",
    options: ["array", "object", "list", "undefined"],
    answer: "object"
  },
  {
    question: "Which method adds an element to the start of an array?",
    options: ["push()", "shift()", "unshift()", "pop()"],
    answer: "unshift()"
  },
  {
    question: "Which loop is best for iterating over array elements directly?",
    options: ["for...in", "for...of", "while", "do...while"],
    answer: "for...of"
  },
  {
    question: "What does DOM stand for?",
    options: [
      "Document Object Model",
      "Data Object Mapping",
      "Document Oriented Markup",
      "Display Object Manager"
    ],
    answer: "Document Object Model"
  },
  {
    question: "Which method selects a single element by its id?",
    options: [
      "document.querySelectorAll()",
      "document.getElementById()",
      "document.getElementsByClass()",
      "document.selectId()"
    ],
    answer: "document.getElementById()"
  },
  {
    question: "Which keyword creates a function that doesn't bind its own 'this'?",
    options: ["function", "class", "arrow function", "constructor"],
    answer: "arrow function"
  },
]

//empty array for storing answers
let answers = [];

let QuestionText = document.getElementById("question-text");
console.log(QuestionText);
let optionContainer = document.getElementById("options-container");
let nextBtn = document.getElementById("next-btn");
let resultScreen = document.getElementById("result-screen");
let quizScreen = document.getElementById("quiz-screen");


let currentIndex = 0;

nextBtn.addEventListener("click", () => {
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    showQuestions();
  } else {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    showScore();
    showReview();
  }
});

let restartBtn = document.getElementById("restart-btn");
console.log(restartBtn);
restartBtn.addEventListener("click", ()=>{
  currentIndex = 0;
  score = 0;
  answers = [];
  review.textContent = "";
  quizScreen.classList.remove("hidden");
  resultScreen.classList.add("hidden");
  showQuestions();
})






function showQuestions() {
  if (currentIndex >= questions.length) return;

  // clear previous options
  optionContainer.textContent = "";

  QuestionText.textContent = questions[currentIndex].question;
  let options = questions[currentIndex].options; // it give us array of string

  options.forEach(element => {
    let btn = document.createElement("button");
    btn.textContent = element;
    optionContainer.appendChild(btn);
    btn.classList.add("option");

    btn.addEventListener("click", () => {
      document.querySelectorAll(".option").forEach(el => el.classList.remove("selected"));
      btn.classList.add("selected");
      answers[currentIndex] = element;
      console.log(answers);
    });
  });
}
 

 showQuestions();

let scoreText = document.getElementById("score-text");

let score = 0;
function showScore(){
  score = 0;
  for(let i = 0; i < questions.length; i++){
    if(questions[i].answer === answers[i]){
      score ++;
    }
  }
  scoreText.innerHTML = `<h2>Total score:</h2>
  <h3> Total Questions: ${questions.length} </h3>
  <h3> Total corrected : ${score} </h3>
  `;
}


let review = document.getElementById("review-container");

function showReview(){
  review.textContent = "";

  questions.forEach((question, index) => {
    const userAnswer = answers[index] ?? "No answer";
    const isCorrect = userAnswer === question.answer;

    const item = document.createElement("div");
    item.className = `review-item ${isCorrect ? "correct" : "incorrect"}`;
    item.innerHTML = `
      <div><strong>Q${index + 1}:</strong> ${question.question}</div>
      <p>Your answer: <span class="${isCorrect ? "correct" : "incorrect"}">${userAnswer}</span></p>
      ${isCorrect ? "" : `<p>Correct answer: <span class=\"correct\">${question.answer}</span></p>`}
    `;

    review.appendChild(item);
  });
}