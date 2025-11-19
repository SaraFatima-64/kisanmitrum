// Schemes page specific functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeSchemesPage();
});

function initializeSchemesPage() {
    // Initialize scheme filters
    initializeSchemeFilters();
    
    // Initialize scheme applications
    initializeSchemeApplications();
    
    // Initialize AI crop recommendations
    initializeCropRecommendations();
}

function initializeSchemeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const schemeCards = document.querySelectorAll('.scheme-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active filter
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            // Filter schemes
            schemeCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

function initializeSchemeApplications() {
    const applyButtons = document.querySelectorAll('.scheme-card .btn-primary');
    
    applyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const schemeCard = this.closest('.scheme-card');
            const schemeName = schemeCard.querySelector('h4').textContent;
            
            // Simulate application process
            CommonUtils.showNotification(`Applying for ${schemeName}...`, 'info');
            
            setTimeout(() => {
                // Check eligibility (simulated)
                const isEligible = Math.random() > 0.3; // 70% success rate
                
                if (isEligible) {
                    CommonUtils.showNotification(`Successfully applied for ${schemeName}!`, 'success');
                    this.textContent = 'Applied ✓';
                    this.disabled = true;
                    this.style.background = '#95a5a6';
                } else {
                    CommonUtils.showNotification(`Eligibility check failed for ${schemeName}. Please contact support.`, 'error');
                }
            }, 2000);
        });
    });
}

function initializeCropRecommendations() {
    // AI-based crop recommendations based on season and region
    const season = getCurrentSeason();
    const recommendations = getCropRecommendations(season);
    
    // Display recommendations in the crops section
    const cropsGrid = document.querySelector('.crops-grid');
    if (cropsGrid) {
        cropsGrid.innerHTML = '';
        
        recommendations.forEach(crop => {
            const cropCard = document.createElement('div');
            cropCard.className = 'crop-card';
            cropCard.innerHTML = `
                <h4>${crop.name}</h4>
                <p><strong>Season:</strong> ${crop.season}</p>
                <p><strong>Benefit:</strong> ${crop.benefit}</p>
                <p><strong>Yield Increase:</strong> ${crop.yieldIncrease}</p>
                <p><strong>AI Score:</strong> ${crop.aiScore}/10</p>
            `;
            cropsGrid.appendChild(cropCard);
        });
    }
}

function getCurrentSeason() {
    const month = new Date().getMonth();
    if (month >= 2 && month <= 4) return 'spring';
    if (month >= 5 && month <= 7) return 'summer';
    if (month >= 8 && month <= 10) return 'autumn';
    return 'winter';
}

function getCropRecommendations(season) {
    const recommendations = {
        spring: [
            {
                name: "Rice + Black Gram",
                season: "Spring-Summer",
                benefit: "Natural nitrogen fixation, pest control",
                yieldIncrease: "+15%",
                aiScore: "9.2"
            },
            {
                name: "Maize + Soybean",
                season: "Spring",
                benefit: "Soil enrichment, efficient space usage",
                yieldIncrease: "+12%",
                aiScore: "8.7"
            }
        ],
        summer: [
            {
                name: "Cotton + Green Gram",
                season: "Summer",
                benefit: "Disease resistance, water efficiency",
                yieldIncrease: "+18%",
                aiScore: "8.9"
            },
            {
                name: "Sugarcane + Potato",
                season: "Summer-Monsoon",
                benefit: "Maximizes land use, complementary growth",
                yieldIncrease: "+14%",
                aiScore: "8.4"
            }
        ],
        autumn: [
            {
                name: "Wheat + Chickpea",
                season: "Autumn-Winter",
                benefit: "Soil nitrogen balance, weed suppression",
                yieldIncrease: "+16%",
                aiScore: "9.1"
            },
            {
                name: "Mustard + Lentil",
                season: "Winter",
                benefit: "Pest control, soil health improvement",
                yieldIncrease: "+13%",
                aiScore: "8.6"
            }
        ],
        winter: [
            {
                name: "Barley + Peas",
                season: "Winter",
                benefit: "Frost resistance, soil structure",
                yieldIncrease: "+11%",
                aiScore: "8.3"
            },
            {
                name: "Cabbage + Carrot",
                season: "Winter-Spring",
                benefit: "Space optimization, continuous harvest",
                yieldIncrease: "+17%",
                aiScore: "8.8"
            }
        ]
    };
    
    return recommendations[season] || recommendations.spring;
}

// Scheme status updates
function updateSchemeStatuses() {
    // Simulate real-time status updates
    setInterval(() => {
        const statusElements = document.querySelectorAll('.status');
        statusElements.forEach(status => {
            if (status.textContent === 'Pending' && Math.random() > 0.8) {
                status.textContent = 'Active';
                status.className = 'status active';
                CommonUtils.showNotification('A scheme application has been approved!', 'success');
            }
        });
    }, 15000); // Check every 15 seconds
}

// Initialize status updates
setTimeout(updateSchemeStatuses, 5000);