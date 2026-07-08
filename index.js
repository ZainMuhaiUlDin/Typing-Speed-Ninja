const sentences = [
    "The quick brown fox jumps over the lazy dog.",
    "Practice makes perfect when learning to type fast.",
    "A ninja moves with speed, precision, and silence.",
    "Consistency beats intensity when building any skill.",
    "Code is read far more often than it is written."
  ];

// Selecting DOM Elements...

const timeStat = document.getElementById('time-stat');
const wpmStat = document.getElementById('wpm-stat');
const accuracyStat = document.getElementById('accuracy-stat');

const display = document.getElementById('demo-text');
const input = document.querySelector('input');
const button = document.querySelector('button');


// Variables to use....

let currentSentence = '';
let startTime = null;
let timerInterval = null;
let totalTyped = 0;
let correctTyped = 0;

function loadSentence() {
    currentSentence = sentences[Math.floor(Math.random() * sentences.length)];
    display.innerHTML = currentSentence
      .split('')
      .map(char => `<span>${char}</span>`)
      .join('');
    resetStats();
  }

  function resetStats() {
    clearInterval(timerInterval);
    startTime = null;
    totalTyped = 0;
    correctTyped = 0;
    input.value = '';
    timeStat.textContent = '0.0s';
    wpmStat.textContent = '0';
    accuracyStat.textContent = '100%';
  }

// stat-Time...

function startTimer() {
    startTime = Date.now();
    
    timerInterval = setInterval(() => {
      const formula = (Date.now() - startTime) / 1000;
      timeStat.textContent = formula.toFixed(1) + 's';
      updateWPM(formula);
    }, 100);
  }

// Stat-WPM...

 function updateWPM(elapsedSeconds) {
    const minutes = elapsedSeconds / 60;
    if (minutes > 0) {
      const wpm = Math.round((correctTyped / 5) / minutes);
      wpmStat.textContent = wpm;
    }
  }

// Stat-Accuracy...

function updateAccuracy() {
    const accuracy = totalTyped === 0 ? 100 : Math.round((correctTyped / totalTyped) * 100);
    accuracyStat.textContent = accuracy + '%';
  }

// input 
input.addEventListener('input', () => {

    if (!startTime) startTimer();

    const typedText = input.value;
    const spans = display.querySelectorAll('span');
    totalTyped = typedText.length;
    correctTyped = 0;

    spans.forEach((span, i) => {
      const typedChar = typedText[i];
      span.classList.remove('correct', 'incorrect', 'current');

      if (typedChar == null) {
        // not typed yet
      } else if (typedChar === currentSentence[i]) {
        span.classList.add('correct');
        correctTyped++;
      } else {
        span.classList.add('incorrect');
      }

      if (i === typedText.length) {
        span.classList.add('current');
      }
    });

    updateAccuracy();

    // finished the sentence
    if (typedText.length >= currentSentence.length) {
      clearInterval(timerInterval);
      input.disabled = true;
    }
});

  button.addEventListener('click', () => {
    input.disabled = false;
    loadSentence();
    input.focus();
  });

  loadSentence();


