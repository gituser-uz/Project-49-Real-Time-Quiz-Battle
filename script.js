const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const scoreEl = document.getElementById("score");
const comboEl = document.getElementById("combo");
const timerFill = document.getElementById("timerFill");
const startBtn = document.getElementById("startBtn");

const questions = [
  {
    q: "JavaScript qaysi til?",
    a: ["Backend", "Frontend", "Database", "OS"],
    correct: 1
  },
  {
    q: "HTML nimani anglatadi?",
    a: ["Hyper Text Markup Language", "High Tool ML", "Home Tool Markup", "Hyper Transfer"],
    correct: 0
  },
  {
    q: "CSS nimaga kerak?",
    a: ["Ma'lumot saqlash", "Dizayn", "Server", "Hisoblash"],
    correct: 1
  },
  {
    q: "React bu nima?",
    a: ["Framework", "Kutubxona", "Til", "Server"],
    correct: 1
  }
];

let index = 0;
let score = 0;
let combo = 0;
let timer;
let timeLeft = 15;

startBtn.onclick = startGame;

function startGame() {
  score = 0;
  combo = 0;
  index = 0;
  startBtn.style.display = "none";
  loadQuestion();
}

function loadQuestion() {
  clearInterval(timer);
  timeLeft = 15;
  updateTimer();

  const current = questions[index];
  questionEl.textContent = current.q;
  answersEl.innerHTML = "";

  current.a.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.textContent = text;
    btn.onclick = () => checkAnswer(i, btn);
    answersEl.appendChild(btn);
  });

  timer = setInterval(countdown, 1000);
}

function countdown() {
  timeLeft--;
  updateTimer();

  if (timeLeft === 0) {
    combo = 0;
    comboEl.textContent = combo;
    nextQuestion();
  }
}

function updateTimer() {
  timerFill.style.width = (timeLeft / 15) * 100 + "%";
}

function checkAnswer(selected, btn) {
  clearInterval(timer);

  const correctIndex = questions[index].correct;

  if (selected === correctIndex) {
    btn.classList.add("correct");
    combo++;
    score += 10 + combo * 2;
  } else {
    btn.classList.add("wrong");
    combo = 0;
    score -= 5;
  }

  scoreEl.textContent = score;
  comboEl.textContent = combo;

  setTimeout(nextQuestion, 800);
}

function nextQuestion() {
  index++;

  if (index >= questions.length) {
    endGame();
  } else {
    loadQuestion();
  }
}

function endGame() {
  questionEl.textContent = "Game Over!";
  answersEl.innerHTML = `<h3 style="text-align:center">Your Score: ${score}</h3>`;
  startBtn.style.display = "block";
}
