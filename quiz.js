const questions = [
  {
    question: "Which Raspberry Pi model is the smallest?",
    answers: ["Model 3 B+", "Model 4", "Zero", "Model A+"],
    correct: "Zero"
  },
  {
    question: "Which Raspberry Pi has built-in Wi-Fi and Bluetooth?",
    answers: ["Model A", "Model Zero", "Model 3 B+", "Model B"],
    correct: "Model 3 B+"
  },
  {
    question: "Which programming language is most commonly used with Raspberry Pi?",
    answers: ["Java", "Python", "C++", "Ruby"],
    correct: "Python"
  },
  {
    question: "Which Raspberry Pi version introduced USB-C power?",
    answers: ["Model 3 B+", "Model Zero", "Model 4", "Model A+"],
    correct: "Model 4"
  },
  {
    question: "Which OS is commonly used on Raspberry Pi?",
    answers: ["Ubuntu", "Raspbian", "Windows XP", "Fedora"],
    correct: "Raspbian"
  },
  {
    question: "What is the primary use of GPIO pins?",
    answers: ["Audio output", "Networking", "Camera input", "Connecting sensors and devices"],
    correct: "Connecting sensors and devices"
  },
  {
    question: "Which component is NOT present on the Pi Zero?",
    answers: ["HDMI", "Wi-Fi", "Ethernet", "Micro USB"],
    correct: "Ethernet"
  },
  {
    question: "What does 'Pi' stand for in Raspberry Pi?",
    answers: ["Private Internet", "Personal Intelligence", "Python Interpreter", "Just a name"],
    correct: "Python Interpreter"
  },
  {
    question: "Which Raspberry Pi has the most RAM options?",
    answers: ["Model 4", "Model 3 A+", "Zero", "Model B"],
    correct: "Model 4"
  },
  {
    question: "Which port is used to connect a Raspberry Pi to a display?",
    answers: ["USB", "Ethernet", "HDMI", "Audio Jack"],
    correct: "HDMI"
  },
  {
    question: "What’s the best way to program Raspberry Pi for beginners?",
    answers: ["Assembly", "Binary", "Python & Scratch", "C++ only"],
    correct: "Python & Scratch"
  },
  {
    question: "Which accessory helps store your Raspberry Pi OS?",
    answers: ["USB Stick", "CD Drive", "microSD Card", "RAM"],
    correct: "microSD Card"
  },
  {
    question: "Which Raspberry Pi is ideal for compact IoT projects?",
    answers: ["Model B", "Model 3 B+", "Zero W", "Model 4"],
    correct: "Zero W"
  },
  {
    question: "Which company develops Raspberry Pi?",
    answers: ["Microsoft", "Intel", "Raspberry Pi Foundation", "Apple"],
    correct: "Raspberry Pi Foundation"
  },
  {
    question: "What is a Hat in Raspberry Pi?",
    answers: ["A toy", "A programming language", "An add-on board", "A cooling device"],
    correct: "An add-on board"
  }
];

let shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
let current = 0;
let score = 0;

const questionText = document.getElementById("question-text");
const optionsDiv = document.getElementById("options");
const quizBox = document.getElementById("quiz-box");
const startScreen = document.getElementById("start-screen");
const resultBox = document.getElementById("result-box");
const scoreText = document.getElementById("score-text");
const feedbackText = document.getElementById("feedback-text");
const nextBtn = document.getElementById("next-btn");

function startQuiz() {
  startScreen.style.display = "none";
  quizBox.style.display = "flex";
  current = 0;
  score = 0;
  shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
  showQuestion();
}

function showQuestion() {
  const q = shuffledQuestions[current];
  document.getElementById("quiz-progress").textContent = `Question ${current + 1} of ${shuffledQuestions.length}`;
  questionText.textContent = `Q${current + 1}: ${q.question}`;
  optionsDiv.innerHTML = "";
  nextBtn.style.display = "none";

  q.answers.forEach(answer => {
    const btn = document.createElement("button");
    btn.textContent = answer;
    btn.classList.add("quiz-option-btn");
    btn.addEventListener("click", () => selectAnswer(btn, answer, q.correct));
    optionsDiv.appendChild(btn);
  });
}

function selectAnswer(selectedBtn, selected, correct) {
  const buttons = document.querySelectorAll(".quiz-option-btn");
  buttons.forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === correct) {
      btn.classList.add("correct");
    } else if (btn.textContent === selected) {
      btn.classList.add("incorrect");
    }
  });

  if (selected === correct) score++;
  nextBtn.style.display = "inline-block";
}

nextBtn.addEventListener("click", () => {
  current++;
  if (current < shuffledQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quizBox.style.display = "none";
  resultBox.style.display = "flex";
  scoreText.textContent = `🎯 You scored ${score} / ${shuffledQuestions.length}`;
  if (score <= 5) {
    feedbackText.textContent = "Keep going! You’re learning more every time!";
  } else if (score <= 10) {
    feedbackText.textContent = "Great job! You’re getting there!";
  } else {
    feedbackText.textContent = "Excellent! You're a Pi Master!";
  }
  launchConfetti();
}

function showResult() {
  quizBox.style.display = "none";
  resultBox.style.display = "flex";

  scoreText.textContent = `🎯 You scored ${score} / ${shuffledQuestions.length}`;

  if (score <= 5) {
    feedbackText.textContent = "Keep going! You’re learning more every time!";
  } else if (score <= 10) {
    feedbackText.textContent = "Great job! You’re getting there!";
  } else {
    feedbackText.textContent = "Excellent! You're a Pi Master!";
  }

  launchConfetti();
}

function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = [];
  for (let i = 0; i < 150; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: Math.random() * 10 + 5,
      speed: Math.random() * 3 + 2,
      color: `hsl(${Math.random() * 360}, 70%, 60%)`
    });
  }

  function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.y += p.speed;
      if (p.y > canvas.height) {
        p.y = -p.size;
        p.x = Math.random() * canvas.width;
      }
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    });

    requestAnimationFrame(update);
  }

  update();
}