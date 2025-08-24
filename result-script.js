// Result page script
let quizResults = null;

// Initialize result page
document.addEventListener('DOMContentLoaded', function() {
    // Get quiz results from session storage
    const resultsData = sessionStorage.getItem('quizResults');
    
    if (!resultsData) {
        window.location.href = 'index.html';
        return;
    }
    
    quizResults = JSON.parse(resultsData);
    displayResults();
    displayAnswerReview();
});

// Display quiz results
function displayResults() {
    const { score, totalQuestions, percentage, subject, user } = quizResults;
    
    // Update score display
    document.getElementById('finalScore').textContent = `${score}/${totalQuestions}`;
    document.getElementById('percentage').textContent = `${percentage}%`;
    document.getElementById('correctAnswers').textContent = `${score}/${totalQuestions}`;
    
    // Update result message based on performance
    const resultIcon = document.getElementById('resultIcon');
    const resultTitle = document.getElementById('resultTitle');
    const resultMessage = document.getElementById('resultMessage');
    
    if (percentage >= 90) {
        resultIcon.innerHTML = '<i class="fas fa-trophy fa-4x text-warning"></i>';
        resultTitle.textContent = 'Excellent Work!';
        resultMessage.textContent = `Outstanding performance, ${user}! You've mastered ${subject.toUpperCase()}.`;
    } else if (percentage >= 70) {
        resultIcon.innerHTML = '<i class="fas fa-medal fa-4x text-success"></i>';
        resultTitle.textContent = 'Great Job!';
        resultMessage.textContent = `Well done, ${user}! You have a good understanding of ${subject.toUpperCase()}.`;
    } else if (percentage >= 50) {
        resultIcon.innerHTML = '<i class="fas fa-thumbs-up fa-4x text-info"></i>';
        resultTitle.textContent = 'Good Effort!';
        resultMessage.textContent = `Nice try, ${user}! Keep practicing ${subject.toUpperCase()} to improve.`;
    } else {
        resultIcon.innerHTML = '<i class="fas fa-book fa-4x text-primary"></i>';
        resultTitle.textContent = 'Keep Learning!';
        resultMessage.textContent = `Don't give up, ${user}! More study of ${subject.toUpperCase()} will help you improve.`;
    }
    
    // Add animation to result card
    setTimeout(() => {
        document.querySelector('.result-card').classList.add('fade-in');
    }, 100);
}

// Display answer review
function displayAnswerReview() {
    const { questions, userAnswers } = quizResults;
    const reviewContainer = document.getElementById('answerReview');
    
    reviewContainer.innerHTML = '';
    
    questions.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const correctAnswer = question.correct;
        const isCorrect = userAnswer === correctAnswer;
        
        const reviewItem = document.createElement('div');
        reviewItem.className = `answer-review-item ${isCorrect ? 'correct' : 'incorrect'}`;
        
        let userAnswerText = 'No answer selected';
        if (userAnswer !== null && userAnswer !== -1) {
            userAnswerText = question.options[userAnswer];
        }
        
        reviewItem.innerHTML = `
            <div class="d-flex justify-content-between align-items-start mb-2">
                <div class="answer-review-question">
                    <strong>Question ${index + 1}:</strong> ${question.question}
                </div>
                <div class="ms-3">
                    ${isCorrect ? 
                        '<i class="fas fa-check-circle text-success fa-lg"></i>' : 
                        '<i class="fas fa-times-circle text-danger fa-lg"></i>'
                    }
                </div>
            </div>
            <div class="answer-review-details">
                <div class="row">
                    <div class="col-md-6">
                        <small class="text-muted">Your Answer:</small><br>
                        <span class="${isCorrect ? 'correct-answer' : 'user-answer'}">${userAnswerText}</span>
                    </div>
                    <div class="col-md-6">
                        <small class="text-muted">Correct Answer:</small><br>
                        <span class="correct-answer">${question.options[correctAnswer]}</span>
                    </div>
                </div>
            </div>
        `;
        
        reviewContainer.appendChild(reviewItem);
        
        // Add staggered animation
        setTimeout(() => {
            reviewItem.classList.add('slide-in');
        }, index * 100);
    });
}

// Retake quiz function
function retakeQuiz() {
    // Clear previous results
    sessionStorage.removeItem('quizResults');
    
    // Redirect to quiz page with same subject
    window.location.href = 'quiz.html';
}

// Show celebration animation for high scores
function showCelebration() {
    if (quizResults.percentage >= 90) {
        // Create confetti effect
        createConfetti();
    }
}

// Create confetti effect
function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dda0dd'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                top: -10px;
                left: ${Math.random() * 100}%;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                transform: rotate(${Math.random() * 360}deg);
                animation: confetti-fall 3s linear forwards;
                z-index: 9999;
                pointer-events: none;
            `;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 50);
    }
}

// Add confetti animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes confetti-fall {
        0% {
            transform: translateY(-10px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Call celebration after a delay
setTimeout(showCelebration, 1000);

// Print results function
function printResults() {
    window.print();
}

// Share results function
function shareResults() {
    const { score, totalQuestions, percentage, subject } = quizResults;
    const shareText = `I just scored ${score}/${totalQuestions} (${percentage}%) on the ${subject.toUpperCase()} quiz! 🎉`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Quiz Results',
            text: shareText,
            url: window.location.origin
        });
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(shareText).then(() => {
            showAlert('Results copied to clipboard!', 'success');
        });
    }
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

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.key === 'r' || e.key === 'R') {
        retakeQuiz();
    } else if (e.key === 'h' || e.key === 'H') {
        window.location.href = 'index.html';
    } else if (e.key === 'l' || e.key === 'L') {
        window.location.href = 'leaderboard.html';
    }
});

// Clean up session storage when leaving
window.addEventListener('beforeunload', function() {
    // Keep results for leaderboard but clean up after navigation
    setTimeout(() => {
        sessionStorage.removeItem('quizResults');
    }, 1000);
});
