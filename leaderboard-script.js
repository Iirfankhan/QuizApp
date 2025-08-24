// Leaderboard script
let allScores = [];
let filteredScores = [];

// Initialize leaderboard
document.addEventListener('DOMContentLoaded', function() {
    loadLeaderboard();
    displayLeaderboard();
});

// Load leaderboard data
function loadLeaderboard() {
    allScores = JSON.parse(localStorage.getItem('quizLeaderboard')) || [];
    filteredScores = [...allScores];
}

// Display leaderboard
function displayLeaderboard() {
    const tbody = document.getElementById('leaderboardBody');
    const noScoresCard = document.getElementById('noScoresCard');
    
    tbody.innerHTML = '';
    
    if (filteredScores.length === 0) {
        // Show no scores message
        noScoresCard.classList.remove('d-none');
        tbody.innerHTML = '<tr><td colspan="6" class="text-center py-4 text-muted">No scores available</td></tr>';
        return;
    } else {
        noScoresCard.classList.add('d-none');
    }
    
    // Get top 5 scores
    const topScores = filteredScores.slice(0, 5);
    
    topScores.forEach((entry, index) => {
        const row = document.createElement('tr');
        row.className = 'leaderboard-row';
        
        // Add animation delay
        row.style.animationDelay = `${index * 0.1}s`;
        
        const rank = index + 1;
        const rankBadge = getRankBadge(rank);
        
        row.innerHTML = `
            <td class="text-center">
                <div class="leaderboard-rank ${getRankClass(rank)}">
                    ${rank <= 3 ? getRankIcon(rank) : rank}
                </div>
            </td>
            <td>
                <div class="d-flex align-items-center">
                    <div class="user-avatar me-2">
                        <i class="fas fa-user-circle fa-2x text-primary"></i>
                    </div>
                    <div>
                        <strong>${entry.user}</strong>
                        ${rank === 1 ? '<i class="fas fa-crown text-warning ms-1"></i>' : ''}
                    </div>
                </div>
            </td>
            <td>
                <span class="badge bg-${getSubjectColor(entry.subject)} fs-6">
                    ${entry.subject.toUpperCase()}
                </span>
            </td>
            <td class="text-center">
                <strong class="text-primary">${entry.score}/10</strong>
            </td>
            <td class="text-center">
                <div class="progress-wrapper">
                    <span class="percentage-text">${entry.percentage}%</span>
                    <div class="progress mt-1" style="height: 4px;">
                        <div class="progress-bar bg-${getPercentageColor(entry.percentage)}" 
                             style="width: ${entry.percentage}%"></div>
                    </div>
                </div>
            </td>
            <td class="text-center text-muted">
                <small>${entry.date}</small>
            </td>
        `;
        
        tbody.appendChild(row);
        
        // Add entrance animation
        setTimeout(() => {
            row.classList.add('slide-in');
        }, index * 100);
    });
}

// Filter leaderboard by subject
function filterLeaderboard() {
    const selectedSubject = document.getElementById('subjectFilter').value;
    
    if (selectedSubject === 'all') {
        filteredScores = [...allScores];
    } else {
        filteredScores = allScores.filter(score => score.subject === selectedSubject);
    }
    
    // Sort filtered scores
    filteredScores.sort((a, b) => {
        if (b.score !== a.score) {
            return b.score - a.score;
        }
        return b.percentage - a.percentage;
    });
    
    displayLeaderboard();
}

// Get rank badge
function getRankBadge(rank) {
    const badges = {
        1: '<i class="fas fa-trophy text-warning"></i>',
        2: '<i class="fas fa-medal text-secondary"></i>',
        3: '<i class="fas fa-award text-warning"></i>'
    };
    return badges[rank] || rank;
}

// Get rank class
function getRankClass(rank) {
    const classes = {
        1: 'rank-1',
        2: 'rank-2',
        3: 'rank-3'
    };
    return classes[rank] || 'rank-other';
}

// Get rank icon
function getRankIcon(rank) {
    const icons = {
        1: '<i class="fas fa-trophy"></i>',
        2: '<i class="fas fa-medal"></i>',
        3: '<i class="fas fa-award"></i>'
    };
    return icons[rank] || rank;
}

// Get subject color
function getSubjectColor(subject) {
    const colors = {
        'html': 'danger',
        'css': 'primary',
        'javascript': 'warning'
    };
    return colors[subject] || 'secondary';
}

// Get percentage color
function getPercentageColor(percentage) {
    if (percentage >= 90) return 'success';
    if (percentage >= 70) return 'info';
    if (percentage >= 50) return 'warning';
    return 'danger';
}

// Clear leaderboard
function clearLeaderboard() {
    // Show confirmation modal
    if (confirm('Are you sure you want to clear the entire leaderboard? This action cannot be undone.')) {
        localStorage.removeItem('quizLeaderboard');
        allScores = [];
        filteredScores = [];
        displayLeaderboard();
        showAlert('Leaderboard cleared successfully!', 'success');
    }
}

// Export leaderboard data
function exportLeaderboard() {
    if (allScores.length === 0) {
        showAlert('No data to export!', 'warning');
        return;
    }
    
    const dataStr = JSON.stringify(allScores, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `quiz-leaderboard-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    showAlert('Leaderboard exported successfully!', 'success');
}

// Import leaderboard data
function importLeaderboard() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const importedData = JSON.parse(e.target.result);
                
                if (Array.isArray(importedData)) {
                    // Merge with existing data
                    allScores = [...allScores, ...importedData];
                    
                    // Remove duplicates and sort
                    allScores = allScores.filter((score, index, self) => 
                        index === self.findIndex(s => 
                            s.user === score.user && 
                            s.subject === score.subject && 
                            s.timestamp === score.timestamp
                        )
                    );
                    
                    allScores.sort((a, b) => b.score - a.score || b.percentage - a.percentage);
                    
                    // Save to localStorage
                    localStorage.setItem('quizLeaderboard', JSON.stringify(allScores));
                    
                    // Refresh display
                    loadLeaderboard();
                    filterLeaderboard();
                    
                    showAlert('Leaderboard imported successfully!', 'success');
                } else {
                    throw new Error('Invalid format');
                }
            } catch (error) {
                showAlert('Invalid file format!', 'danger');
            }
        };
        reader.readAsText(file);
    };
    
    input.click();
}

// Show statistics
function showStatistics() {
    if (allScores.length === 0) {
        showAlert('No data available for statistics!', 'warning');
        return;
    }
    
    const stats = calculateStatistics();
    
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.innerHTML = `
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">
                        <i class="fas fa-chart-bar me-2"></i>Leaderboard Statistics
                    </h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div class="row">
                        <div class="col-md-4 text-center mb-3">
                            <h3 class="text-primary">${stats.totalQuizzes}</h3>
                            <p class="text-muted">Total Quizzes</p>
                        </div>
                        <div class="col-md-4 text-center mb-3">
                            <h3 class="text-success">${stats.averageScore.toFixed(1)}</h3>
                            <p class="text-muted">Average Score</p>
                        </div>
                        <div class="col-md-4 text-center mb-3">
                            <h3 class="text-info">${stats.averagePercentage.toFixed(1)}%</h3>
                            <p class="text-muted">Average Percentage</p>
                        </div>
                    </div>
                    <hr>
                    <h6>Subject Distribution:</h6>
                    <div class="subject-stats">
                        ${Object.entries(stats.subjectCounts).map(([subject, count]) => `
                            <div class="d-flex justify-content-between mb-2">
                                <span class="badge bg-${getSubjectColor(subject)} me-2">${subject.toUpperCase()}</span>
                                <span>${count} quizzes</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    const bootstrapModal = new bootstrap.Modal(modal);
    bootstrapModal.show();
    
    modal.addEventListener('hidden.bs.modal', () => {
        modal.remove();
    });
}

// Calculate statistics
function calculateStatistics() {
    const totalQuizzes = allScores.length;
    const totalScore = allScores.reduce((sum, score) => sum + score.score, 0);
    const totalPercentage = allScores.reduce((sum, score) => sum + score.percentage, 0);
    
    const subjectCounts = {};
    allScores.forEach(score => {
        subjectCounts[score.subject] = (subjectCounts[score.subject] || 0) + 1;
    });
    
    return {
        totalQuizzes,
        averageScore: totalScore / totalQuizzes,
        averagePercentage: totalPercentage / totalQuizzes,
        subjectCounts
    };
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

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    .leaderboard-row {
        opacity: 0;
        transform: translateX(-20px);
        transition: all 0.3s ease;
    }
    
    .leaderboard-row.slide-in {
        opacity: 1;
        transform: translateX(0);
    }
    
    .progress-wrapper {
        min-width: 80px;
    }
    
    .percentage-text {
        font-weight: bold;
        font-size: 0.9rem;
    }
    
    .user-avatar {
        opacity: 0.8;
    }
    
    .leaderboard-row:hover .user-avatar {
        opacity: 1;
    }
`;
document.head.appendChild(style);

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.key === 'c' || e.key === 'C') {
        if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            clearLeaderboard();
        }
    } else if (e.key === 's' || e.key === 'S') {
        if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            showStatistics();
        }
    }
});
