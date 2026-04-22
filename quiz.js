const QUESTIONS = [
  {
    category: "Science",
    question: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    answer: 2
  },
  {
    category: "Geography",
    question: "Which country has the largest land area in the world?",
    options: ["Canada", "China", "USA", "Russia"],
    answer: 3
  },
  {
    category: "History",
    question: "In which year did World War II end?",
    options: ["1943", "1944", "1945", "1946"],
    answer: 2
  },
  {
    category: "Science",
    question: "How many bones are in the adult human body?",
    options: ["196", "206", "216", "226"],
    answer: 1
  },
  {
    category: "Pop Culture",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Jupiter", "Saturn", "Mars"],
    answer: 3
  },
  {
    category: "Language",
    question: "How many letters are in the English alphabet?",
    options: ["24", "25", "26", "27"],
    answer: 2
  },
  {
    category: "History",
    question: "Who was the first person to walk on the Moon?",
    options: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "John Glenn"],
    answer: 2
  },
  {
    category: "Nature",
    question: "What is the fastest land animal?",
    options: ["Lion", "Cheetah", "Pronghorn", "Greyhound"],
    answer: 1
  },
  {
    category: "Math",
    question: "What is the square root of 144?",
    options: ["10", "11", "12", "13"],
    answer: 2
  },
  {
    category: "Geography",
    question: "What is the capital city of Australia?",
    options: ["Sydney", "Melbourne", "Brisbane", "Canberra"],
    answer: 3
  }
];

const LETTERS = ["A", "B", "C", "D"];
const TIME_PER_Q = 15;

let current = 0;
let score = 0;
let timer = null;
let timeLeft = TIME_PER_Q;
let answered = false;
let history = [];

const $ = id => document.getElementById(id);

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
}

function startGame() {
  current = 0;
  score = 0;
  history = [];
  showScreen('quiz-screen');
  loadQuestion();
}

function loadQuestion() {
  answered = false;
  timeLeft = TIME_PER_Q;

  const q = QUESTIONS[current];
  $('q-num').textContent = current + 1;
  $('score').textContent = score;
  $('category-label').textContent = q.category;
  $('question-text').textContent = q.question;

  const grid = $('options-grid');
  grid.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="option-letter">${LETTERS[i]}</span><span>${opt}</span>`;
    btn.addEventListener('click', () => selectAnswer(i));
    grid.appendChild(btn);
  });

  const fb = $('feedback-bar');
  fb.className = 'feedback-bar hidden';
  fb.textContent = '';

  updateTimer();
  clearInterval(timer);
  timer = setInterval(tick, 1000);
}

function tick() {
  timeLeft--;
  updateTimer();
  if (timeLeft <= 0) {
    clearInterval(timer);
    onTimeout();
  }
}

function updateTimer() {
  $('timer-count').textContent = timeLeft;
  const pct = (timeLeft / TIME_PER_Q) * 100;
  const fill = $('timer-fill');
  fill.style.width = pct + '%';
  fill.className = timeLeft <= 5 ? 'danger' : timeLeft <= 8 ? 'warn' : '';
}

function selectAnswer(idx) {
  if (answered) return;
  answered = true;
  clearInterval(timer);

  const q = QUESTIONS[current];
  const correct = idx === q.answer;
  const btns = $('options-grid').querySelectorAll('.option-btn');

  btns.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add('correct');
    else if (i === idx) btn.classList.add('wrong');
  });

  const fb = $('feedback-bar');
  if (correct) {
    score++;
    $('score').textContent = score;
    fb.className = 'feedback-bar correct-fb';
    fb.textContent = '✓ CORRECT!';
  } else {
    fb.className = 'feedback-bar wrong-fb';
    fb.textContent = `✗ WRONG — Answer: ${LETTERS[q.answer]}. ${q.options[q.answer]}`;
  }

  history.push({ q: q.question, result: correct ? 'correct' : 'wrong' });
  setTimeout(nextQuestion, 1400);
}

function onTimeout() {
  if (answered) return;
  answered = true;

  const q = QUESTIONS[current];
  const btns = $('options-grid').querySelectorAll('.option-btn');
  btns.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add('correct');
  });

  const fb = $('feedback-bar');
  fb.className = 'feedback-bar timeout-fb';
  fb.textContent = `⏱ TIME'S UP — Answer: ${LETTERS[q.answer]}. ${q.options[q.answer]}`;

  history.push({ q: q.question, result: 'skip' });
  setTimeout(nextQuestion, 1600);
}

function nextQuestion() {
  current++;
  if (current >= QUESTIONS.length) {
    showResults();
  } else {
    loadQuestion();
  }
}

function showResults() {
  showScreen('results-screen');

  $('final-score').textContent = `${score} / 10`;

  const icon = score >= 9 ? '🏆' : score >= 7 ? '⚡' : score >= 5 ? '📊' : '📉';
  const msg = score >= 9 ? 'EXCEPTIONAL PERFORMANCE' :
              score >= 7 ? 'STRONG RESULT' :
              score >= 5 ? 'AVERAGE POSITION' : 'REVIEW YOUR POSITIONS';

  $('result-icon').textContent = icon;
  $('result-msg').textContent = msg;

  const bd = $('result-breakdown');
  bd.innerHTML = '';
  history.forEach((h, i) => {
    const row = document.createElement('div');
    const cls = h.result === 'correct' ? 'bd-correct' : h.result === 'wrong' ? 'bd-wrong' : 'bd-skip';
    const icon = h.result === 'correct' ? '✓' : h.result === 'wrong' ? '✗' : '⏱';
    row.className = `breakdown-row ${cls}`;
    row.innerHTML = `<span class="bd-icon">${icon}</span><span class="bd-q">Q${i + 1}. ${h.q}</span>`;
    bd.appendChild(row);
  });
}

$('start-btn').addEventListener('click', startGame);
$('restart-btn').addEventListener('click', startGame);
