// DOM Elements
const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');

const btnStart = document.getElementById('btn-start');
const btnRestart = document.getElementById('btn-restart');

const progressBar = document.getElementById('progress-bar');
const currentQEl = document.getElementById('current-q');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers');

const resultType = document.getElementById('result-type');
const resultTitle = document.getElementById('result-title');
const resultKeyword = document.getElementById('result-keyword');
const resultDesc = document.getElementById('result-desc');
const resultBest = document.getElementById('result-best');
const resultWorst = document.getElementById('result-worst');
const resultJobs = document.getElementById('result-jobs');
const resultImg = document.getElementById('result-img');

// State Variables
let currentQuestionIndex = 0;
let scores = {
  E: 0, I: 0,
  S: 0, N: 0,
  T: 0, F: 0,
  J: 0, P: 0
};

// Event Listeners
btnStart.addEventListener('click', startTest);
btnRestart.addEventListener('click', restartTest);

// Start MBTI Test
function startTest() {
  // Hide Start Screen with Fade Out animation
  startScreen.classList.add('hidden');
  
  // Reset States
  currentQuestionIndex = 0;
  scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
  
  // Show Question Screen with Fade In
  questionScreen.classList.remove('hidden');
  questionScreen.classList.add('fade-in');
  
  showQuestion();
}

// Render Current Question
function showQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  
  // Update Progress Bar
  const progressPercent = Math.round((currentQuestionIndex / questions.length) * 100);
  progressBar.style.width = `${progressPercent}%`;
  progressBar.setAttribute('aria-valuenow', progressPercent);
  
  // Update Question Counter
  currentQEl.textContent = currentQuestionIndex + 1;
  
  // Set Question Text
  questionText.textContent = currentQuestion.question;
  
  // Clear and Render Answers
  answersContainer.innerHTML = '';
  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement('button');
    button.className = 'answer-btn';
    button.textContent = answer.text;
    button.id = `answer-${answer.score}-${Math.random().toString(36).substr(2, 5)}`; // Unique ID
    
    // Add Click Interaction
    button.addEventListener('click', () => selectAnswer(answer.score));
    answersContainer.appendChild(button);
  });
}

// Select Answer & Score Accumulation
function selectAnswer(scoreType) {
  // Accumulate Score
  scores[scoreType]++;
  
  // Move to Next Question
  currentQuestionIndex++;
  
  if (currentQuestionIndex < questions.length) {
    // Subtle transition effect between questions
    questionScreen.classList.remove('fade-in');
    // Trigger reflow to restart animation
    void questionScreen.offsetWidth; 
    questionScreen.classList.add('fade-in');
    
    showQuestion();
  } else {
    // Show Final Progress (100%) before result transition
    progressBar.style.width = '100%';
    progressBar.setAttribute('aria-valuenow', 100);
    
    setTimeout(showResult, 500); // Small delay to let progress bar fill
  }
}

// Calculate MBTI and Display Result Screen
function showResult() {
  // Hide Question Screen
  questionScreen.classList.add('hidden');
  
  // Determine MBTI personality type
  const mbti = 
    (scores.E >= scores.I ? 'E' : 'I') +
    (scores.S >= scores.N ? 'S' : 'N') +
    (scores.T >= scores.F ? 'T' : 'F') +
    (scores.J >= scores.P ? 'J' : 'P');
    
  const result = mbtiResults[mbti];
  
  if (result) {
    // Populate Results UI
    resultType.textContent = mbti;
    resultTitle.textContent = result.title;
    resultKeyword.textContent = result.keyword;
    resultDesc.textContent = result.description;
    
    // Set character avatar image
    resultImg.src = `images/${mbti.toLowerCase()}.png`;
    resultImg.alt = `${mbti} Character`;
    
    // Map Best and Worst MBTI Types to their full Title for rich UI
    const bestType = result.best;
    const worstType = result.worst;
    
    resultBest.textContent = `${bestType} (${mbtiResults[bestType]?.title || ''})`;
    resultWorst.textContent = `${worstType} (${mbtiResults[worstType]?.title || ''})`;
    resultJobs.textContent = result.jobs;
    
    // Apply Customized Theme Gradient to Result Card
    resultScreen.style.background = `${result.gradient}`;
    // Blend with transparency to maintain glassmorphic glow
    resultScreen.style.backgroundImage = `${result.gradient}`;
    
    // Show Result Screen
    resultScreen.classList.remove('hidden');
    resultScreen.classList.add('fade-in');
  } else {
    alert("오류가 발생했습니다. 테스트를 다시 시작해 주세요.");
    restartTest();
  }
}

// Restart Test (Reset styles & screens)
function restartTest() {
  resultScreen.classList.add('hidden');
  // Reset custom background from result card
  resultScreen.style.background = '';
  resultScreen.style.backgroundImage = '';
  
  startScreen.classList.remove('hidden');
  startScreen.classList.add('fade-in');
}
