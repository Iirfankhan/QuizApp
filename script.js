// Landing page script
let selectedSubject = '';
let currentUser = '';

// Initialize landing page
document.addEventListener('DOMContentLoaded', function() {
    // Add fade-in animation to elements
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

// Start quiz function
function startQuiz(subject) {
    selectedSubject = subject;
    
    // Show username modal
    const modal = new bootstrap.Modal(document.getElementById('usernameModal'));
    modal.show();
    
    // Focus on username input
    document.getElementById('username').focus();
    
    // Handle form submission
    document.getElementById('usernameForm').addEventListener('submit', function(e) {
        e.preventDefault();
        submitUsername();
    });
}

// Submit username and start quiz
function submitUsername() {
    const username = document.getElementById('username').value.trim();
    
    if (username === '') {
        showAlert('Please enter your name!', 'warning');
        return;
    }
    
    if (username.length > 20) {
        showAlert('Name must be 20 characters or less!', 'warning');
        return;
    }
    
    // Store user data
    sessionStorage.setItem('currentUser', username);
    sessionStorage.setItem('currentSubject', selectedSubject);
    
    // Redirect to quiz page
    window.location.href = 'quiz.html';
}

// Show alert function
function showAlert(message, type = 'info') {
    // Create alert element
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
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 3000);
}

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        const modal = bootstrap.Modal.getInstance(document.getElementById('usernameModal'));
        if (modal && modal._isShown) {
            submitUsername();
        }
    }
});

// Add hover effects to subject cards
document.querySelectorAll('.subject-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.querySelector('.card').style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.querySelector('.card').style.transform = 'translateY(0) scale(1)';
    });
});

// Smooth scrolling for better UX
document.documentElement.style.scrollBehavior = 'smooth';

// Add loading state management
function setLoadingState(element, isLoading) {
    if (isLoading) {
        element.disabled = true;
        element.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Loading...';
    } else {
        element.disabled = false;
        element.innerHTML = element.getAttribute('data-original-text') || 'Start Quiz';
    }
}

// Add form validation
document.getElementById('username').addEventListener('input', function() {
    const value = this.value.trim();
    const submitBtn = document.querySelector('#usernameModal .btn-primary');
    
    if (value.length === 0) {
        this.classList.add('is-invalid');
        submitBtn.disabled = true;
    } else if (value.length > 20) {
        this.classList.add('is-invalid');
        submitBtn.disabled = true;
    } else {
        this.classList.remove('is-invalid');
        this.classList.add('is-valid');
        submitBtn.disabled = false;
    }
});

// Check for existing session
document.addEventListener('DOMContentLoaded', function() {
    const existingUser = sessionStorage.getItem('currentUser');
    if (existingUser) {
        // Show welcome back message
        setTimeout(() => {
            showAlert(`Welcome back, ${existingUser}!`, 'info');
        }, 1000);
    }
});
