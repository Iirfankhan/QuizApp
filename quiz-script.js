// Quiz script for quiz.html
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timer;
let currentSubject = '';
let currentUser = '';
let questions = [];
let userAnswers = [];
let quizStartTime;

// Initialize quiz
document.addEventListener('DOMContentLoaded', function() {
    // Get user and subject from session storage
    currentUser = sessionStorage.getItem('currentUser');
    currentSubject = sessionStorage.getItem('currentSubject');
    
    // Redirect if no user or subject
    if (!currentUser || !currentSubject) {
        window.location.href = 'index.html';
        return;
    }
    
    // Initialize quiz data
    questions = quizData[currentSubject];
    userAnswers = new Array(questions.length).fill(null);
    quizStartTime = new Date();
    
    // Update UI
    document.getElementById('subjectBadge').textContent = currentSubject.toUpperCase();
    document.getElementById('totalQuestions').textContent = questions.length;
    
    // Load first question
    loadQuestion();
    startTimer();
});

// Load current question
function loadQuestion() {
    const question = questions[currentQuestionIndex];
    
    // Update question text
    document.getElementById('questionText').innerHTML = question.question;
    
    // Update progress
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progressBar').style.width = progressPercent + '%';
    
    // Generate options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option-btn';
        optionDiv.innerHTML = `
            <span class="option-letter">${String.fromCharCode(65 + index)}.</span> 
            ${option}
        `;
        optionDiv.onclick = () => selectOption(index);
        optionsContainer.appendChild(optionDiv);
    });
    
    // Update navigation buttons
    updateNavigationButtons();
    
    // Restore previous answer if exists
    if (userAnswers[currentQuestionIndex] !== null) {
        selectOption(userAnswers[currentQuestionIndex], false);
    }
    
    // Reset and start timer
    resetTimer();
    
    // Add animation
    document.querySelector('.question-card').classList.add('fade-in');
}

// Select option
function selectOption(optionIndex, updateAnswer = true) {
    // Remove previous selection
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Add selection to clicked option
    document.querySelectorAll('.option-btn')[optionIndex].classList.add('selected');
    
    // Update user answer
    if (updateAnswer) {
        userAnswers[currentQuestionIndex] = optionIndex;
    }
    
    // Enable next button
    document.getElementById('nextBtn').disabled = false;
}

// Start timer
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            timeUp();
        }
    }, 1000);
}

// Reset timer
function resetTimer() {
    clearInterval(timer);
    timeLeft = 15;
    updateTimerDisplay();
    startTimer();
}

// Update timer display
function updateTimerDisplay() {
    const timerText = document.getElementById('timerText');
    const timerCircle = document.getElementById('timerCircle');
    
    timerText.textContent = timeLeft;
    
    // Calculate progress for circular timer
    const progress = (timeLeft / 15) * 100;
    const color = timeLeft > 10 ? '#28a745' : timeLeft > 5 ? '#ffc107' : '#dc3545';
    
    timerCircle.style.background = `conic-gradient(from 0deg, ${color} 0%, ${color} ${progress}%, #e9ecef ${progress}%)`;
    
    // Add warning classes
    timerCircle.classList.remove('timer-warning', 'timer-danger');
    if (timeLeft <= 5) {
        timerCircle.classList.add('timer-danger');
    } else if (timeLeft <= 10) {
        timerCircle.classList.add('timer-warning');
    }
}

// Time up function
function timeUp() {
    clearInterval(timer);
    
    // If no answer selected, mark as incorrect
    if (userAnswers[currentQuestionIndex] === null) {
        userAnswers[currentQuestionIndex] = -1; // -1 indicates no answer
    }
    
    // Move to next question automatically
    setTimeout(() => {
        if (currentQuestionIndex < questions.length - 1) {
            nextQuestion();
        } else {
            finishQuiz();
        }
    }, 1000);
}

// Next question
function nextQuestion() {
    if (userAnswers[currentQuestionIndex] === null) {
        showAlert('Please select an answer!', 'warning');
        return;
    }
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        finishQuiz();
    }
}

// Previous question
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

// Update navigation buttons
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    // Previous button
    prevBtn.disabled = currentQuestionIndex === 0;
    
    // Next button
    nextBtn.disabled = userAnswers[currentQuestionIndex] === null;
    
    // Change next button text for last question
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.innerHTML = 'Finish Quiz<i class="fas fa-check ms-2"></i>';
    } else {
        nextBtn.innerHTML = 'Next<i class="fas fa-arrow-right ms-2"></i>';
    }
}

// Finish quiz
function finishQuiz() {
    clearInterval(timer);
    
    // Calculate score
    score = 0;
    userAnswers.forEach((answer, index) => {
        if (answer === questions[index].correct) {
            score++;
        }
    });
    
    // Update current score display
    document.getElementById('currentScore').textContent = score;
    
    // Store results in session storage
    const quizResults = {
        subject: currentSubject,
        score: score,
        totalQuestions: questions.length,
        percentage: Math.round((score / questions.length) * 100),
        userAnswers: userAnswers,
        questions: questions,
        timeTaken: Math.round((new Date() - quizStartTime) / 1000),
        user: currentUser
    };
    
    sessionStorage.setItem('quizResults', JSON.stringify(quizResults));
    
    // Store in leaderboard
    saveToLeaderboard(quizResults);
    
    // Redirect to results page
    window.location.href = 'result.html';
}

// Save to leaderboard
function saveToLeaderboard(results) {
    let leaderboard = JSON.parse(localStorage.getItem('quizLeaderboard')) || [];
    
    const entry = {
        user: results.user,
        subject: results.subject,
        score: results.score,
        percentage: results.percentage,
        date: new Date().toLocaleDateString(),
        timestamp: new Date().getTime()
    };
    
    leaderboard.push(entry);
    
    // Sort by score (descending) and keep top 50 entries
    leaderboard.sort((a, b) => b.score - a.score || b.percentage - a.percentage);
    leaderboard = leaderboard.slice(0, 50);
    
    localStorage.setItem('quizLeaderboard', JSON.stringify(leaderboard));
}

// Show alert function
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.cssText = `
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
    `;
    
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 3000);
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key >= '1' && e.key <= '4') {
        const optionIndex = parseInt(e.key) - 1;
        if (optionIndex < questions[currentQuestionIndex].options.length) {
            selectOption(optionIndex);
        }
    } else if (e.key === 'ArrowLeft') {
        if (!document.getElementById('prevBtn').disabled) {
            previousQuestion();
        }
    } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        if (!document.getElementById('nextBtn').disabled) {
            nextQuestion();
        }
    }
});

// Prevent accidental page close
window.addEventListener('beforeunload', function(e) {
    if (currentQuestionIndex < questions.length) {
        e.preventDefault();
        e.returnValue = '';
    }
});

// Handle visibility change (tab switching)
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Pause timer when tab is not visible
        clearInterval(timer);
    } else {
        // Resume timer when tab becomes visible
        if (timeLeft > 0 && currentQuestionIndex < questions.length) {
            startTimer();
        }
    }
});
