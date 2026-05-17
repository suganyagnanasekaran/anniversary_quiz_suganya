// ==================== QUIZ DATA ====================
const questions = [
  {
    question: "Where did we first meet?",
    options: ["At college", "Near park", "At a wedding", "Through friends"],
    correct: 1
  },
  {
    question: "Who said \"I love you\" first?",
    options: ["I did 🥰", "You did 😊", "We said it together", "Nobody yet 😄"],
    correct: 1
  },
  {
    question: "What is my favorite food?",
    options: ["Butter Chicken", "Pizza", "Biriyani", "Pasta"],
    correct: 2
  },
  {
    question: "Which movie did we watch on our first date?",
    options: ["Premam", "Kuttipulli", "Master", "Vikram"],
    correct: 1
  },
  {
    question: "What color do I wear the most?",
    options: ["Black", "Red", "Pink", "Blue"],
    correct: 2
  },
  {
    question: "Which place do I want to travel with you?",
    options: ["Paris", "Maldives", "Switzerland", "Bali"],
    correct: 2
  },
  {
    question: "What nickname do I call you?",
    options: ["Baby", "Pappu", "Cutie", "Honey"],
    correct: 1
  },
  {
    question: "What was our funniest moment together?",
    options: ["Playing together", "Getting lost on a trip", "Our first awkward photo", "A surprise that went wrong"],
    correct: 0
  },
  {
    question: "What is my favorite dessert?",
    options: ["Chocolate cake", "Ice cream", "Brownie", "Gulab Jamun"],
    correct: 2
  },
  {
    question: "Which song reminds me of us?",
    options: ["Perfect - Ed Sheeran", "Enakae Enaka", "Tum Hi Ho", "Kannazhaga"],
    correct: 1
  },
  {
    question: "What time do I usually wake up?",
    options: ["6:00 AM", "7:00 AM", "8:00 AM", "9:00 AM"],
    correct: 2
  },
  {
    question: "What is my dream destination?",
    options: ["London", "Switzerland", "New York", "Santorini"],
    correct: 1
  },
  {
    question: "What do I do when I'm angry?",
    options: ["Go silent", "Cry", "Eat something", "Listen to music"],
    correct: 1
  },
  {
    question: "Which app do I use the most?",
    options: ["Instagram", "WhatsApp", "YouTube", "Snapchat"],
    correct: 2
  },
  {
    question: "What is our special date?",
    options: ["June 1", "February 14", "May 16", "January 1"],
    correct: 0
  }
];

// ==================== STATE ====================
let currentQuestion = 0;
let score = 0;
let timerInterval = null;
let timerValue = 100;
let countdownInterval = null;
let musicPlaying = false;

// ==================== SCREEN MANAGEMENT ====================
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const screen = document.getElementById(screenId);
  screen.classList.add('active');
  // Re-trigger animation
  screen.style.animation = 'none';
  screen.offsetHeight; // reflow
  screen.style.animation = '';
}

// ==================== FLOATING HEARTS ====================
function createFloatingHearts() {
  const container = document.getElementById('heartsContainer');
  const hearts = ['❤️', '💕', '💗', '💖', '💝', '♥️', '🤍', '💜'];
  
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (12 + Math.random() * 20) + 'px';
    heart.style.animationDuration = (8 + Math.random() * 12) + 's';
    heart.style.animationDelay = Math.random() * 15 + 's';
    container.appendChild(heart);
  }
}

// ==================== QUIZ LOGIC ====================
function startQuiz() {
  currentQuestion = 0;
  score = 0;
  showScreen('quizScreen');
  loadQuestion();
  
  // Start music on first interaction
  const audio = document.getElementById('bgMusic');
  if (audio && !musicPlaying) {
    audio.play().then(() => {
      musicPlaying = true;
      document.getElementById('musicToggle').classList.add('playing');
      document.getElementById('musicToggle').textContent = '🎶';
    }).catch(e => console.log("Autoplay blocked:", e));
  }
}

function loadQuestion() {
  const q = questions[currentQuestion];
  const questionCard = document.getElementById('questionCard');
  
  // Animate card
  questionCard.style.animation = 'none';
  questionCard.offsetHeight;
  questionCard.style.animation = 'slideIn 0.5s ease';
  
  // Update progress
  document.getElementById('progressText').textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  document.getElementById('scoreText').textContent = `Score: ${score}`;
  document.getElementById('progressFill').style.width = ((currentQuestion) / questions.length * 100) + '%';
  
  // Update question
  document.getElementById('questionNumber').textContent = String(currentQuestion + 1).padStart(2, '0');
  document.getElementById('questionText').textContent = q.question;
  
  // Create options
  const grid = document.getElementById('optionsGrid');
  grid.innerHTML = '';
  const labels = ['A', 'B', 'C', 'D'];
  
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="option-label">${labels[i]}</span><span>${opt}</span>`;
    btn.addEventListener('click', () => selectAnswer(i, btn));
    grid.appendChild(btn);
  });
  
  // Start timer
  startTimer();
}

function selectAnswer(index, btnElement) {
  clearInterval(timerInterval);
  const q = questions[currentQuestion];
  const allBtns = document.querySelectorAll('.option-btn');
  
  // Disable all buttons
  allBtns.forEach(b => b.classList.add('disabled'));
  
  // Show correct/wrong
  if (index === q.correct) {
    btnElement.classList.add('correct');
    score++;
    createMiniHearts(btnElement);
  } else {
    btnElement.classList.add('wrong');
    allBtns[q.correct].classList.add('correct');
  }
  
  // Update score display
  document.getElementById('scoreText').textContent = `Score: ${score}`;
  
  // Next question after delay
  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
      loadQuestion();
    } else {
      showResult();
    }
  }, 1200);
}

function startTimer() {
  timerValue = 100;
  const timerFill = document.getElementById('timerFill');
  timerFill.style.width = '100%';
  
  clearInterval(timerInterval);
  const startTime = Date.now();
  const duration = 15000; // 15 seconds
  
  timerInterval = setInterval(() => {
    const elapsed = Date.now() - startTime;
    timerValue = Math.max(0, 100 - (elapsed / duration * 100));
    timerFill.style.width = timerValue + '%';
    
    if (timerValue <= 0) {
      clearInterval(timerInterval);
      // Auto-skip on timeout
      const allBtns = document.querySelectorAll('.option-btn');
      allBtns.forEach(b => b.classList.add('disabled'));
      allBtns[questions[currentQuestion].correct].classList.add('correct');
      
      setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
          loadQuestion();
        } else {
          showResult();
        }
      }, 1000);
    }
  }, 50);
}

function createMiniHearts(element) {
  const rect = element.getBoundingClientRect();
  for (let i = 0; i < 6; i++) {
    const heart = document.createElement('div');
    heart.textContent = '❤️';
    heart.style.cssText = `
      position: fixed;
      left: ${rect.left + rect.width / 2}px;
      top: ${rect.top}px;
      font-size: 18px;
      pointer-events: none;
      z-index: 1000;
      animation: miniHeartFloat 1s ease forwards;
      animation-delay: ${i * 0.08}s;
    `;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1200);
  }
}

// Add mini heart animation
const miniHeartStyle = document.createElement('style');
miniHeartStyle.textContent = `
  @keyframes miniHeartFloat {
    0% { transform: translate(0, 0) scale(1); opacity: 1; }
    100% { 
      transform: translate(${() => ''}var(--tx, 0px), -80px) scale(0.3); 
      opacity: 0; 
    }
  }
`;
document.head.appendChild(miniHeartStyle);

// ==================== RESULTS ====================
function showResult() {
  document.getElementById('progressFill').style.width = '100%';
  
  if (score >= 10) {
    document.getElementById('winScore').textContent = `You scored ${score} out of ${questions.length}! 🎉`;
    showScreen('winScreen');
    launchConfetti();
  } else {
    document.getElementById('failScore').textContent = `You scored ${score} out of ${questions.length}`;
    showScreen('failScreen');
  }
}

function retryQuiz() {
  currentQuestion = 0;
  score = 0;
  showScreen('quizScreen');
  loadQuestion();
}

function goHome() {
  clearInterval(timerInterval);
  clearInterval(countdownInterval);
  currentQuestion = 0;
  score = 0;
  showScreen('welcomeScreen');
}

// ==================== CONFETTI ====================
function launchConfetti() {
  const container = document.getElementById('confettiContainer');
  container.innerHTML = '';
  const colors = ['#ff0844', '#ff4d6d', '#ffd700', '#ff758f', '#ffb3c6', '#fff', '#c9184a'];
  
  for (let i = 0; i < 120; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = 6 + Math.random() * 10;
    const isCircle = Math.random() > 0.5;
    
    piece.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${isCircle ? size : size * 0.4}px;
      background: ${color};
      border-radius: ${isCircle ? '50%' : '2px'};
      animation-duration: ${2 + Math.random() * 3}s;
      animation-delay: ${Math.random() * 2}s;
    `;
    container.appendChild(piece);
  }
  
  // Clean up after animation
  setTimeout(() => { container.innerHTML = ''; }, 6000);
}

// ==================== SURPRISE SCREENS ====================
function showSurprise(type) {
  switch(type) {
    case 'gallery':
      showScreen('galleryScreen');
      break;
    case 'letter':
      showScreen('letterScreen');
      break;
    case 'countdown':
      showScreen('countdownScreen');
      startCountdown();
      break;
  }
}

function goBackToResult() {
  clearInterval(countdownInterval);
  showScreen('winScreen');
}

// ==================== COUNTDOWN ====================
function startCountdown() {
  // Set your anniversary date here (YYYY, Month-1, Day)
  const anniversaryDate = new Date(2020, 5, 1); // June 1, 2020
  
  function updateCountdown() {
    const now = new Date();
    const diff = now - anniversaryDate;
    
    const years = Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
    const remaining = diff - (years * 365.25 * 24 * 60 * 60 * 1000);
    const days = Math.floor(remaining / (24 * 60 * 60 * 1000));
    const hours = Math.floor((remaining % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
    const minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));
    const seconds = Math.floor((remaining % (60 * 1000)) / 1000);
    
    document.getElementById('cdYears').textContent = years;
    document.getElementById('cdDays').textContent = days;
    document.getElementById('cdHours').textContent = hours;
    document.getElementById('cdMinutes').textContent = minutes;
    document.getElementById('cdSeconds').textContent = seconds;
  }
  
  updateCountdown();
  clearInterval(countdownInterval);
  countdownInterval = setInterval(updateCountdown, 1000);
}

// ==================== FOREVER SCREEN ====================
function showForever() {
  clearInterval(countdownInterval);
  showScreen('foreverScreen');
  createForeverHearts();
  launchConfetti();
}

function createForeverHearts() {
  const container = document.getElementById('foreverHearts');
  container.innerHTML = '';
  const hearts = ['❤️', '💕', '💗', '💖', '💝'];
  
  for (let i = 0; i < 40; i++) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (16 + Math.random() * 30) + 'px';
    heart.style.animationDuration = (5 + Math.random() * 10) + 's';
    heart.style.animationDelay = Math.random() * 8 + 's';
    heart.style.opacity = '0.3';
    container.appendChild(heart);
  }
}

// ==================== MUSIC TOGGLE ====================
function toggleMusic() {
  const audio = document.getElementById('bgMusic');
  const btn = document.getElementById('musicToggle');
  
  if (musicPlaying) {
    audio.pause();
    btn.classList.remove('playing');
    btn.textContent = '🎵';
  } else {
    audio.play().catch(() => {
      // Autoplay blocked - that's fine
    });
    btn.classList.add('playing');
    btn.textContent = '🎶';
  }
  musicPlaying = !musicPlaying;
}

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
  createFloatingHearts();
});
