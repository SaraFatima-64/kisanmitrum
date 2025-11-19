// About page specific functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeAboutPage();
});

function initializeAboutPage() {
    // Initialize team member interactions
    initializeTeamInteractions();
    
    // Initialize solution image animations
    initializeSolutionAnimations();
    
    // Initialize mission/vision cards
    initializeMissionVisionCards();
}

function initializeTeamInteractions() {
    const teamMembers = document.querySelectorAll('.team-member');
    
    teamMembers.forEach(member => {
        member.addEventListener('click', function() {
            // Toggle expanded view
            this.classList.toggle('expanded');
            
            if (this.classList.contains('expanded')) {
                const memberName = this.querySelector('h3').textContent;
                CommonUtils.showNotification(`Viewing ${memberName}'s profile`, 'info');
            }
        });
        
        // Add hover effects
        member.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        member.addEventListener('mouseleave', function() {
            if (!this.classList.contains('expanded')) {
                this.style.transform = 'translateY(0)';
            }
        });
    });
}

function initializeSolutionAnimations() {
    const solutionImage = document.querySelector('.solution-image');
    
    if (solutionImage) {
        // Add intersection observer for animation
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 1s ease-out';
                }
            });
        });
        
        observer.observe(solutionImage);
    }
}

function initializeMissionVisionCards() {
    const missionCards = document.querySelectorAll('.mission-card, .vision-card');
    
    missionCards.forEach(card => {
        card.addEventListener('click', function() {
            // Add pulse animation
            this.style.animation = 'pulse 0.6s ease';
            setTimeout(() => {
                this.style.animation = '';
            }, 600);
        });
    });
}

// Add some CSS animations via JavaScript
const aboutStyles = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    .team-member.expanded {
        transform: scale(1.05) !important;
        z-index: 10;
        box-shadow: 0 15px 35px rgba(0,0,0,0.2);
    }
    
    .team-member.expanded .member-bio {
        max-height: 500px;
        opacity: 1;
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = aboutStyles;
document.head.appendChild(styleSheet);