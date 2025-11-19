// Home page specific functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeHomePage();
});

function initializeHomePage() {
    // Initialize search functionality
    const searchBox = document.querySelector('.search-box');
    const searchButton = document.querySelector('.btn-secondary');
    
    if (searchBox && searchButton) {
        searchButton.addEventListener('click', performSearch);
        searchBox.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    // Initialize voice search
    initializeVoiceSearch();
    
    // Update farm overview data
    updateFarmOverview();
    
    // Initialize weather alerts
    initializeWeatherAlerts();
}

function performSearch() {
    const searchTerm = document.querySelector('.search-box').value.trim();
    if (searchTerm) {
        // Simulate search - in real app, this would call an API
        CommonUtils.showNotification(`Searching for: ${searchTerm}`, 'info');
        
        // Example search results based on common terms
        const searchResults = {
            'rice': 'Rice cultivation guide loaded',
            'weather': 'Weather forecast updated',
            'soil': 'Soil health analysis displayed',
            'pest': 'Pest management tips shown'
        };
        
        const result = searchResults[searchTerm.toLowerCase()];
        if (result) {
            setTimeout(() => {
                CommonUtils.showNotification(result, 'success');
            }, 1000);
        }
    }
}

function initializeVoiceSearch() {
    const voiceButton = document.querySelector('.btn-secondary');
    
    if (voiceButton && 'webkitSpeechRecognition' in window) {
        const recognition = new webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'ml-IN'; // Malayalam
        
        voiceButton.addEventListener('click', function() {
            recognition.start();
            CommonUtils.showNotification('Listening... Speak now', 'info');
        });
        
        recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            document.querySelector('.search-box').value = transcript;
            performSearch();
        };
        
        recognition.onerror = function(event) {
            CommonUtils.showNotification('Voice recognition error', 'error');
        };
    }
}

function updateFarmOverview() {
    // Simulate real-time data updates
    setInterval(() => {
        const overviewCards = document.querySelectorAll('.overview-card');
        
        overviewCards.forEach(card => {
            const valueElement = card.querySelector('.overview-value');
            if (valueElement) {
                const currentValue = parseInt(valueElement.textContent);
                const variation = Math.random() * 4 - 2; // Random variation between -2 and +2
                const newValue = Math.max(0, currentValue + variation);
                
                // Animate value change
                valueElement.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    valueElement.textContent = newValue.toFixed(1);
                    valueElement.style.transform = 'scale(1)';
                }, 300);
            }
        });
    }, 5000); // Update every 5 seconds
}

function initializeWeatherAlerts() {
    // Simulate weather alert updates
    const weatherAlerts = [
        "Light rainfall expected tomorrow - perfect for irrigation",
        "Optimal growing conditions for the next 3 days",
        "High humidity detected - monitor for fungal infections",
        "Temperature rising - ensure proper crop hydration"
    ];
    
    setInterval(() => {
        const alertElement = document.querySelector('.weather-alert');
        if (alertElement) {
            const randomAlert = weatherAlerts[Math.floor(Math.random() * weatherAlerts.length)];
            alertElement.querySelector('.alert-content p').textContent = randomAlert;
            
            // Add highlight animation
            alertElement.style.animation = 'pulse 2s';
            setTimeout(() => {
                alertElement.style.animation = '';
            }, 2000);
        }
    }, 15000); // Change alert every 15 seconds
}

// Animation for value changes
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.02); }
        100% { transform: scale(1); }
    }
    
    .animate-on-scroll {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .animate-on-scroll.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);