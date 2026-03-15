// Quiz Data (Derived from Chapter 1 provided text)
const questions = [
    {
        question: "What does software architecture provide compared to design?",
        options: [
            "The structures such as rooms, stair cases, and basic services",
            "The interior materials, decorations & art",
            "The how of a software development process",
            "The detailed algorithmic representation"
        ],
        correct: 0 // Index 0
    },
    {
        question: "Which software design approach takes the whole system as one entity and decomposes it?",
        options: [
            "Bottom-up design",
            "Functional Design",
            "Top-down design",
            "Hybrid Design"
        ],
        correct: 2
    },
    {
        question: "What does the 'API Gateway' act as in a microservices architecture?",
        options: [
            "The Memory",
            "The Health Monitor",
            "The Post Office",
            "The Brain"
        ],
        correct: 3
    },
    {
        question: "What is the scope of Software Design?",
        options: [
            "The whole building",
            "Parts of the building",
            "What, where, and why",
            "State what the software should do"
        ],
        correct: 1
    },
    {
        question: "Which UI design level describes the sequences of inputs and outputs required to invoke functions?",
        options: [
            "Conceptual Level",
            "Semantic Level",
            "Syntactic Level",
            "Lexical Level"
        ],
        correct: 2
    },
    {
        question: "What does 'Progressive Disclosure' in UI design mean?",
        options: [
            "Hide less common features and actions and allow users to navigate them",
            "Use a textual UI instead of GUI",
            "Keep interaction results the same across the product",
            "Let the user's mental model shape how they perceive the interface"
        ],
        correct: 0
    },
    {
        question: "Which of the following is NOT one of the four design models needed from a technical point of view?",
        options: [
            "Data design",
            "Architectural design",
            "Client design",
            "Interface design"
        ],
        correct: 2
    },
    {
        question: "What is the main characteristic of an Object-Oriented Design strategy?",
        options: [
            "The system state is centralized",
            "The system is viewed as a collection of interacting objects managing their own state",
            "It produces a hierarchy of tasks",
            "It focuses only on data structures"
        ],
        correct: 1
    },
    {
        question: "Which component in an Ecommerce architecture acts as the 'Traffic Cop' sending requests to the healthiest server?",
        options: [
            "Global CDN",
            "API Gateway",
            "Load Balancer",
            "Content Management System"
        ],
        correct: 2
    },
    {
        question: "What does the 'Semantic Level' of UI design describe?",
        options: [
            "Basic entities and actions possible upon them",
            "Sequences of inputs and outputs to invoke functions",
            "Actual hardware or system operations",
            "Functions performed by the system without addressing how the user invokes them"
        ],
        correct: 3
    }
];

// State Variables
let currentQuestionIndex = 0;
let score = 0;
let selectedOptionIndex = null;
let userAnswers = []; // Store user's choices for review

// DOM Elements
const screens = {
    start: document.getElementById('start-screen'),
    quiz: document.getElementById('quiz-screen'),
    result: document.getElementById('result-screen'),
    review: document.getElementById('review-screen')
};

const elements = {
    startBtn: document.getElementById('start-btn'),
    restartBtn: document.getElementById('restart-btn'),
    viewAnswersBtn: document.getElementById('view-answers-btn'),
    backToResultBtn: document.getElementById('back-to-result-btn'),
    submitBtn: document.getElementById('submit-btn'),
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    questionTracker: document.getElementById('question-tracker'),
    scoreTracker: document.getElementById('score-tracker'),
    finalScore: document.getElementById('final-score'),
    scoreMessage: document.getElementById('score-message'),
    reviewContainer: document.getElementById('review-container'),
    backFromDocsBtn: document.getElementById('back-from-docs-btn'),
    reviewDocsBtn: document.getElementById('review-docs-btn')
};

// Functions

function switchScreen(screenKey) {
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });
    screens[screenKey].classList.add('active');
}

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    selectedOptionIndex = null;
    updateTrackers();
    loadQuestion();
    switchScreen('quiz');
}

function loadQuestion() {
    const q = questions[currentQuestionIndex];
    elements.questionText.textContent = q.question;
    elements.optionsContainer.innerHTML = '';
    selectedOptionIndex = null;
    elements.submitBtn.disabled = true;

    q.options.forEach((optStr, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.textContent = optStr;
        btn.onclick = () => selectOption(index, btn);
        elements.optionsContainer.appendChild(btn);
    });
    
    updateTrackers();
}

function selectOption(index, btnElement) {
    // Remove selected class from all
    const allOptions = elements.optionsContainer.querySelectorAll('.option-btn');
    allOptions.forEach(btn => btn.classList.remove('selected'));
    
    // Add selected class to chosen
    btnElement.classList.add('selected');
    selectedOptionIndex = index;
    
    // Enable submit button
    elements.submitBtn.disabled = false;
}

function submitAnswer() {
    if (selectedOptionIndex === null) return;
    
    const isCorrect = selectedOptionIndex === questions[currentQuestionIndex].correct;
    
    // Save user answer
    userAnswers.push({
        qIndex: currentQuestionIndex,
        selected: selectedOptionIndex,
        isCorrect: isCorrect
    });

    // Score calc (FR6)
    if (isCorrect) {
        score++;
    }

    // Visualize correctness before moving on
    const allOptions = elements.optionsContainer.querySelectorAll('.option-btn');
    allOptions[questions[currentQuestionIndex].correct].classList.add('correct');
    
    if (!isCorrect) {
        allOptions[selectedOptionIndex].classList.add('wrong');
    }

    // Disable options
    allOptions.forEach(btn => btn.style.pointerEvents = 'none');
    elements.submitBtn.disabled = true;

    // Wait a brief moment before next question for UX
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 1200);
}

function updateTrackers() {
    elements.questionTracker.textContent = `Question ${currentQuestionIndex + 1}/${questions.length}`;
    elements.scoreTracker.textContent = `Score: ${score}`;
}

function showResults() {
    elements.finalScore.textContent = `${score}/${questions.length}`;
    
    // Dynamic message based on score
    const percentage = score / questions.length;
    if (percentage === 1) {
        elements.scoreMessage.textContent = "Perfect! You're a software architect master!";
    } else if (percentage >= 0.7) {
        elements.scoreMessage.textContent = "Great job! You have a solid grasp of the design concepts.";
    } else {
        elements.scoreMessage.textContent = "Good effort, but you might want to review Chapter 1 again.";
    }

    switchScreen('result');
}

function showReview() {
    elements.reviewContainer.innerHTML = '';
    
    questions.forEach((q, i) => {
        const item = document.createElement('div');
        item.classList.add('review-item');
        
        const qText = document.createElement('div');
        qText.classList.add('review-q');
        qText.textContent = `${i + 1}. ${q.question}`;
        
        const correctAns = document.createElement('div');
        correctAns.classList.add('review-a');
        correctAns.textContent = `Correct Answer: ${q.options[q.correct]}`;
        
        const userAnswerObj = userAnswers.find(ua => ua.qIndex === i);
        const userText = document.createElement('div');
        userText.classList.add('review-user-a');
        
        if (userAnswerObj) {
            userText.textContent = `Your Answer: ${q.options[userAnswerObj.selected]}`;
            userText.classList.add(userAnswerObj.isCorrect ? 'user-correct' : 'user-wrong');
        } else {
            userText.textContent = "Your Answer: (Skipped)";
            userText.classList.add('user-wrong');
        }

        item.appendChild(qText);
        item.appendChild(correctAns);
        item.appendChild(userText);
        elements.reviewContainer.appendChild(item);
    });
    
    switchScreen('review');
}

// Event Listeners
elements.startBtn.addEventListener('click', startQuiz);
elements.submitBtn.addEventListener('click', submitAnswer);
elements.restartBtn.addEventListener('click', startQuiz);
elements.viewAnswersBtn.addEventListener('click', showReview);
elements.backToResultBtn.addEventListener('click', () => switchScreen('result'));
elements.backFromDocsBtn.addEventListener('click', () => switchScreen('start'));
elements.reviewDocsBtn.addEventListener('click', () => switchScreen('docs'));

// Ensure nav links trigger somewhat intuitively
document.getElementById('nav-home').addEventListener('click', (e) => {
    e.preventDefault();
    switchScreen('start');
});

document.getElementById('nav-docs').addEventListener('click', (e) => {
    e.preventDefault();
    switchScreen('docs');
});
