/**
 * ============================================
 * MAIN ENTRY POINT (index.js)
 * ============================================
 *
 * This file is the starting point of your application.
 * It handles:
 * - Getting DOM elements
 * - Form validation
 * - Starting the quiz
 * - Loading/error states
 *
 * DOM ELEMENTS TO GET:
 * - quizOptionsForm: #quizOptions
 * - playerNameInput: #playerName
 * - categoryInput: #categoryMenu
 * - difficultyOptions: #difficultyOptions
 * - questionsNumber: #questionsNumber
 * - startQuizBtn: #startQuiz
 * - questionsContainer: .questions-container
 *
 * FUNCTIONS TO IMPLEMENT:
 * - showLoading() - Display loading spinner
 * - hideLoading() - Remove loading spinner
 * - showError(message) - Display error card
 * - validateForm() - Check if form is valid
 * - showFormError(message) - Show error on form
 * - resetToStart() - Reset to initial state
 * - startQuiz() - Main function to start quiz
 */
// ============================================
// TODO: Get DOM Element References
// ============================================
// Use document.getElementById() and document.querySelector()
// ============================================
// TODO: Create variable to store current quiz
// ============================================
// let currentQuiz = null;
// ============================================
// TODO: Create showLoading() function
// ============================================
// Set questionsContainer.innerHTML to loading HTML
// See index.html for the HTML structure
// ============================================
// TODO: Create hideLoading() function
// ============================================
// Find and remove the loading overlay
// function hideLoading() {
//   questionsContainer.innerHTML = '';
// }
// ============================================
// TODO: Create showError(message) function
// ============================================
// Set questionsContainer.innerHTML to error HTML
// Include the message parameter in the display
// Add click listener to retry button that calls resetToStart()
// if (
//   playerNameInput.value.trim() === "" ||
//   categoryInput.value === "" ||
//   difficultyOptions.value === "" ||
//   questionsNumber.value === ""
// ) {
//   quizOptionsForm.style.display = "none";
//   showError();
//   return false;
// }
// ============================================
// TODO: Create validateForm() function
// ============================================
// Return object: { isValid: boolean, error: string | null }
// Check:
// 1. questionsNumber has a value
// 2. Value is >= 1 (minimum questions)
// 3. Value is <= 50 (maximum questions)

// ============================================
// TODO: Create showFormError(message) function
// ============================================
// Create error div with class 'form-error'
// Insert before the start button
// Remove after 3 seconds with fade effect

// ============================================
// TODO: Create resetToStart() function
// ============================================
// 1. Clear questionsContainer
// 2. Reset form values
// 3. Show the form (remove 'hidden' class)
// 4. Set currentQuiz = null

// ============================================
// TODO: Create async startQuiz() function
// ============================================
// This is the main function, called when Start button is clicked
//
// Steps:
// 1. Validate the form
// 2. If not valid, show error and return
// 3. Get form values:
//    - playerName (use 'Player' if empty)
//    - category
//    - difficulty
//    - numberOfQuestions
// 4. Create new Quiz instance
// 5. Hide the form (add 'hidden' class)
// 6. Show loading spinner
// 7. Try to fetch questions:
//    - await currentQuiz.getQuestions()
//    - Hide loading
//    - Check if questions exist
//    - Create first Question and display it
// 8. Catch any errors:
//    - Hide loading
//    - Show error message
// ============================================
// TODO: Add Event Listeners
// ============================================
// 1. startQuizBtn click -> call startQuiz()
// 2. questionsNumber keydown -> if Enter, call startQuiz()
const quizOptionsForm = document.getElementById("quizOptions");
const playerNameInput = document.getElementById("playerName");
const categoryInput = document.getElementById("categoryMenu");
const difficultyOptions = document.getElementById("difficultyOptions");
const questionsNumber = document.getElementById("questionsNumber");
const startQuizBtn = document.getElementById("startQuiz");
const questionsContainer = document.querySelector(".questions-container");
let currentQuiz = null;
let allQuiz = [];
let score = 0;
let currentIndex = 0;
let xpFill = null;
let timer;
function startQuiz(event) {
  event.preventDefault();
  if (!validateForm()) {
    return;
  }
  quizOptionsForm.style.display = "none";
  showLoading();
  getQuiz();
}
startQuizBtn.addEventListener("click", startQuiz);
function validateForm() {
  if (
    playerNameInput.value.trim() === "" ||
    // categoryInput.value === "" ||
    difficultyOptions.value === "" ||
    questionsNumber.value === ""
  ) {
    quizOptionsForm.style.display = "none";
    showError();
    return false;
  }
  return true;
}
function showLoading() {
  questionsContainer.innerHTML = `
    <div class="loading-overlay">
      <div class="loading-spinner"></div>
      <p class="loading-text">Loading Questions...</p>
    </div>
  `;
}
function showError(message) {
  questionsContainer.innerHTML = `
    <div class="game-card error-card">
      <div class="error-icon">
        <i class="fa-solid fa-triangle-exclamation"></i>
      </div>
      <h3 class="error-title">Oops! Something went wrong</h3>
      <p class="error-message">${message}</p>
      <button class="btn-play retry-btn">
        <i class="fa-solid fa-rotate-right"></i> Try Again
      </button>
    </div>
  `;
  const retryBtn = document.querySelector(".retry-btn");
  retryBtn.addEventListener("click", resetToStart);
}
function resetToStart() {
  questionsContainer.innerHTML = "";
  quizOptionsForm.style.display = "block";
}
async function getQuiz() {
  try {
    const response = await fetch(
      `https://opentdb.com/api.php?amount=${questionsNumber.value}&difficulty=${difficultyOptions.value}&category=${categoryInput.value}`,
    );
    const data = await response.json();
    allQuiz = data.results;
    console.log(allQuiz);
    display();
  } catch (x) {
    console.log(x);
  } finally {
    console.log("done");
  }
}
function display() {
  let answers = [
    allQuiz[currentIndex].correct_answer,
    ...allQuiz[currentIndex].incorrect_answers,
  ];
  answers.sort(() => Math.random() - 0.5);
  let cartoona = "";
  for (let i = 0; i < answers.length; i++) {
    cartoona += `

       <button class="answer-btn" data-answer="${answers[i]}">
          <span class="answer-key">${i + 1}</span>
          <span class="answer-text">${answers[i]}</span>
        </button>
    `;
  }
  questionsContainer.innerHTML = `
    <div class="game-card question-card">
          <div class="xp-bar-container">
        <div class="xp-bar-header">
          <span class="xp-label"><i class="fa-solid fa-bolt"></i> Progress</span>
          <span class="xp-value">Question ${currentIndex + 1}/${allQuiz.length}</span>
        </div>
        <div class="xp-bar">
          <div class="xp-bar-fill"></div>
        </div>
      </div>
    <div class="stats-row">
        <div class="stat-badge category ${allQuiz[currentIndex].category}">
          <i class="fa-solid fa-bookmark"></i>
          <span>${allQuiz[currentIndex].category}</span>
        </div>
        <div class="stat-badge difficulty ${allQuiz[currentIndex].difficulty}">
          <i class="fa-solid fa-face-smile"></i>
          <span>${allQuiz[currentIndex].difficulty}</span>
        </div>
        <div class="stat-badge timer">
          <i class="fa-solid fa-stopwatch"></i>
          <span class="timer-value">15</span>s
        </div>
       <div class="stat-badge counter">
        <i class="fa-solid fa-gamepad"></i>
        <span>${currentIndex + 1}/${allQuiz.length}</span>
       </div>
      </div>
      <h2 class="question-text"> ${allQuiz[currentIndex].question}</h2>
      <div class="answers-grid">${cartoona}</div>
       <p class="keyboard-hint">
        <i class="fa-regular fa-keyboard"></i> Press 1-4 to select
      </p>
       <div class="time-up-message">
      <i class="fa-solid fa-clock"></i> TIME'S UP!
    </div>
      <div class="score-panel">
        <div class="score-item">
          <div class="score-item-label">Score</div>
          <div class="score-item-value">${score}</div>
        </div>
      </div>
    </div>
  `;
  let timeUpMessage = document.querySelector(".time-up-message");
timeUpMessage.classList.add("hidden");
  xpFill = document.querySelector(".xp-bar-fill");
  updateXPBar();
clearInterval(timer);
let time = 15;
let timerElement = document.querySelector(".timer-value");
let timerBox = document.querySelector(".timer");
timerBox.classList.remove("warning");
timerElement.textContent = time;
timer = setInterval(() => {
  time--;
  timerElement.textContent = time;
  if (time < 5) {
    timerBox.classList.add("warning");
  } else {
    timerBox.classList.remove("warning");
  }
  if (time === 0) {
    clearInterval(timer);
    document.querySelectorAll(".answer-btn").forEach(function (btn) {
  btn.disabled = true;
});
let correctAnswer = allQuiz[currentIndex].correct_answer;

document.querySelectorAll(".answer-btn").forEach(function (btn) {
  if (btn.getAttribute("data-answer") === correctAnswer) {
    btn.classList.add("correct");
  }
});
    document.querySelector(".time-up-message").classList.remove("hidden");
clearInterval(timer);
    setTimeout(function () {
      document.querySelector(".time-up-message").classList.add("hidden");
      nextQuestion();
    }, 1000);
  }
}, 1000);
addAnswerEvents();
}
function addAnswerEvents() {
  let buttons = document.querySelectorAll(".answer-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", function () {
      clearInterval(timer);

buttons.forEach(function (btn) {
  if (btn !== this) {
    btn.disabled = true;
  }
}, this);
      let userAnswer = this.getAttribute("data-answer");
      let correctAnswer = allQuiz[currentIndex].correct_answer;
      // document.querySelectorAll(".answer-btn").forEach(function(b) {
      //   b.classList.add("disabled");
      // });
      if (userAnswer === correctAnswer) {
        this.classList.add("correct");
        score++;
      } else {
        this.classList.add("wrong");
     buttons.forEach(b => {
  if (b.getAttribute("data-answer") === correctAnswer) {
    b.classList.add("correct");
    b.disabled = false;
  }
});
      }
      setTimeout(() => {
        nextQuestion();
      }, 800);
    });
  });
}
function nextQuestion() {
  currentIndex++;
  if (currentIndex < allQuiz.length) {
    display();
  } else {
    showFinal();
  }
}
function showFinal() {
   questionsContainer.innerHTML = `
    <div class="game-card results-card">
      <h2 class="results-title">Quiz Complete!</h2>
      <p class="results-score-display">
        ${score}/${allQuiz.length}
      </p>
      <p class="results-percentage">
        ${Math.round((score / allQuiz.length) * 100)}% Accuracy
      </p>
      <div class="new-record-badge">
        <i class="fa-solid fa-star"></i> New High Score!
      </div>
      <div class="leaderboard">
        <h4 class="leaderboard-title">
          <i class="fa-solid fa-trophy"></i> Leaderboard
        </h4>
        <ul class="leaderboard-list">
          <li class="leaderboard-item gold">
            <span class="leaderboard-rank">#1</span>
            <span class="leaderboard-name">You</span>
            <span class="leaderboard-score">
              ${Math.round((score / allQuiz.length) * 100)}%
            </span>
          </li>
        </ul>
      </div>
      <div class="action-buttons">
        <button class="btn-restart">
          <i class="fa-solid fa-rotate-right"></i> Play Again
        </button>
      </div>
    </div>
  `;
  const restartBtn = document.querySelector(".btn-restart");
  restartBtn.addEventListener("click", function () {
    currentIndex = 0;
    score = 0;
    allQuiz = [];
    quizOptionsForm.style.display = "block";
    questionsContainer.innerHTML = "";
  });
}
function updateXPBar() {
  let progress = ((currentIndex + 1) / allQuiz.length) * 100;
  if (xpFill) {
    xpFill.style.width = progress + "%";
  }
}