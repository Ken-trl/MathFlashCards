const defaultProblems = [
    { question: "2 + 3 = ?", answer: "5" },
    { question: "7 - 4 = ?", answer: "3" },
    { question: "1 + 6 = ?", answer: "7" },
    { question: "9 - 5 = ?", answer: "4" },
    { question: "4 + 4 = ?", answer: "8" },
    { question: "8 - 3 = ?", answer: "5" },
    { question: "3 + 5 = ?", answer: "8" },
    { question: "10 - 6 = ?", answer: "4" },
    { question: "2 + 7 = ?", answer: "9" },
    { question: "6 - 2 = ?", answer: "4" }
];

let problems = [...defaultProblems];

function generateRandomProblems() {
    const newProblems = [];
    
    for (let i = 0; i < 10; i++) {
        const isAddition = Math.random() < 0.5;
        
        if (isAddition) {
            const num1 = Math.floor(Math.random() * 9) + 1;
            const maxNum2 = Math.min(9, 10 - num1);
            const num2 = Math.floor(Math.random() * maxNum2) + 1;
            const answer = num1 + num2;
            
            newProblems.push({
                question: `${num1} + ${num2} = ?`,
                answer: answer.toString()
            });
        } else {
            const num1 = Math.floor(Math.random() * 10) + 1;
            const num2 = Math.floor(Math.random() * num1) + 1;
            const answer = num1 - num2;
            
            newProblems.push({
                question: `${num1} - ${num2} = ?`,
                answer: answer.toString()
            });
        }
    }
    
    return newProblems;
}

let currentCard = 0;
let correctAnswers = 0;
let isFlipped = false;
let hasAnswered = false;

// DOM elements
const flashcard = document.getElementById('flashcard');
const questionEl = document.getElementById('question');
const answerEl = document.getElementById('answer');
const flipBtn = document.getElementById('flip-btn');
const correctBtn = document.getElementById('correct-btn');
const wrongBtn = document.getElementById('wrong-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const currentCardEl = document.getElementById('current-card');
const totalCardsEl = document.getElementById('total-cards');
const correctCountEl = document.getElementById('correct-count');
const scorePercentEl = document.getElementById('score-percent');
const progressFill = document.getElementById('progress-fill');
const cardNumber = document.getElementById('card-number');
const completionMessage = document.getElementById('completion-message');
const finalScore = document.getElementById('final-score');

function loadCard() {
    const problem = problems[currentCard];
    questionEl.textContent = problem.question;
    answerEl.textContent = problem.answer;
    cardNumber.textContent = `${currentCard + 1}/10`;
    
    flashcard.classList.remove('flipped');
    isFlipped = false;
    hasAnswered = false;
    
    flipBtn.disabled = false;
    correctBtn.disabled = true;
    wrongBtn.disabled = true;
    nextBtn.disabled = true;
    
    updateStats();
}

function updateStats() {
    currentCardEl.textContent = currentCard + 1;
    totalCardsEl.textContent = problems.length;
    correctCountEl.textContent = correctAnswers;
    
    const percentage = currentCard === 0 ? 0 : Math.round((correctAnswers / currentCard) * 100);
    scorePercentEl.textContent = percentage + '%';
    
    const progress = ((currentCard) / problems.length) * 100;
    progressFill.style.width = progress + '%';
}

function flipCard() {
    flashcard.classList.toggle('flipped');
    isFlipped = !isFlipped;
    
    if (isFlipped) {
        flipBtn.textContent = '🔄 Flip Back';
        correctBtn.disabled = false;
        wrongBtn.disabled = false;
    } else {
        flipBtn.textContent = '🔄 Flip Card';
        if (!hasAnswered) {
            correctBtn.disabled = true;
            wrongBtn.disabled = true;
        }
    }
}

function markCorrect() {
    if (!hasAnswered) {
        correctAnswers++;
        hasAnswered = true;
        correct
