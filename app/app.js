import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js";
import { getDatabase, ref, onChildAdded } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBgnfLuUfuHxdED8T2pSLmLksaONI68C-Y",
  authDomain: "quizappwithfirebase-7708c.firebaseapp.com",
  projectId: "quizappwithfirebase-7708c",
  storageBucket: "quizappwithfirebase-7708c.appspot.com",
  messagingSenderId: "690414317015",
  appId: "1:690414317015:web:6dac79609657352c5c2f92",
  measurementId: "G-SRG9BJTX6X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// UI references
const currentQuestion = document.getElementById("currentQuestion");
const totalQuestion = document.getElementById("totalQuestions");
const questionElement = document.getElementById("questionDisplay");
const answerParent = document.getElementById("answerParent");
let questions = [];
let indexNum = 0;
let score = 0;

// Fetch data from Firebase
function getDataFromDatabase() {
  const reference = ref(db, 'questions/');
  onChildAdded(reference, function (data) {
    const val = data.val();
    questions.push(val);
    totalQuestion.innerHTML = questions.length;

    // Start quiz after first question is loaded
    if (questions.length === 1) {
      renderQuestion();
    }
  });
}
getDataFromDatabase();

// Render question
function renderQuestion() {
  if (!questions[indexNum]) return;

  const obj = questions[indexNum];
  currentQuestion.innerHTML = indexNum + 1;
  totalQuestion.innerHTML = questions.length;
  questionElement.innerHTML = obj.question;
  answerParent.innerHTML = "";

  for (let i = 0; i < obj.options.length; i++) {
    answerParent.innerHTML += `
      <div class="col-md-6">
        <div class="py-2">
          <button onclick="checkQuestion('${obj.options[i]}', '${obj.correctAnswer}')" class="btn btn-dark fs-5 rounded-pill w-100">
            ${obj.options[i]}
          </button>
        </div>
      </div>
    `;
  }
}

// Check answer
function checkQuestion(selected, correct) {
  if (selected === correct) {
    score++;
  }
  nextQuestion();
}

// Move to next question
function nextQuestion() {
  indexNum++;
  if (indexNum < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

// Show result
function showResult() {
  document.querySelector(".container").innerHTML = `
    <div class="text-center p-5 bg-white rounded">
      <h2>Quiz Completed!</h2>
      <p class="fs-3">Your score is ${score} out of ${questions.length}</p>
    </div>
  `;
}
window.renderQuestion=renderQuestion(); // Initial render
// Expose functions
window.checkQuestion = checkQuestion;
window.nextQuestion = nextQuestion;
