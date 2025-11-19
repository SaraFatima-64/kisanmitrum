// Analysis page specific functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeAnalysisPage();
});

function initializeAnalysisPage() {
    // Initialize charts
    initializeCharts();
    
    // Initialize language switcher
    initializeLanguageSwitcher();
    
    // Initialize real-time data updates
    initializeRealTimeUpdates();
    
    // Initialize AI recommendations
    initializeAIRecommendations();
}

function initializeCharts() {
    // Soil pH Chart
    const phCtx = document.getElementById('phChart');
    if (phCtx) {
        const phChart = new Chart(phCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Soil pH',
                    data: [6.3, 6.4, 6.6, 6.5, 6.7, 6.8, 6.6],
                    borderColor: '#2e7d32',
                    backgroundColor: 'rgba(46,125,50,0.1)',
                    fill: true,
                    tension: 0.3
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    y: {
                        min: 6.0,
                        max: 7.0,
                        title: {
                            display: true,
                            text: 'pH Level'
                        }
                    }
                }
            }
        });
        
        window.phChart = phChart;
    }
    
    // Soil Moisture Chart
    const moistureCtx = document.getElementById('moistureChart');
    if (moistureCtx) {
        const moistureChart = new Chart(moistureCtx, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Soil Moisture',
                    data: [40, 45, 47, 43, 46, 44, 48],
                    backgroundColor: 'rgba(102,187,106,0.7)',
                    borderColor: 'rgba(102,187,106,1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Moisture (%)'
                        }
                    }
                }
            }
        });
        
        window.moistureChart = moistureChart;
    }
    
    // Temperature Chart
    const tempCtx = document.getElementById('temperatureChart');
    if (tempCtx) {
        const tempChart = new Chart(tempCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Temperature (°C)',
                    data: [27, 28, 29, 30, 31, 29, 28],
                    borderColor: '#43a047',
                    backgroundColor: 'rgba(67,160,71,0.1)',
                    fill: true,
                    tension: 0.3
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        title: {
                            display: true,
                            text: 'Temperature (°C)'
                        }
                    }
                }
            }
        });
        
        window.tempChart = tempChart;
    }
}

function initializeLanguageSwitcher() {
    const translations = {
        en: {
            headerTitle: "Kisanmitrum Farm Dashboard",
            headerSubtitle: "Empowering Smart Agriculture through AI & IoT",
            overview: ["Crop Health", "Soil Fertility", "Water Availability"],
            status: ["Good", "Moderate", "Low"],
            metrics: [
                {title: "Soil pH Trend (Last 7 Days)", text: "Maintaining a pH around 6.5 ensures optimal nutrient absorption."},
                {title: "Soil Moisture (%)", text: "Daily soil moisture levels help manage irrigation efficiently."},
                {title: "Temperature (°C)", text: "Tracking temperatures prevents heat stress and optimizes planting."}
            ],
            multiCropTitle: "Multi-Crop System Benefits",
            pesticideTitle: "Pesticide Suggestion",
            smartRecomTitle: "Smart Recommendations",
            recommendations: ["Irrigate field 2 in the next 4 hours.", "Apply organic fertilizer for Nitrogen boost.", "Monitor humidity to prevent fungal infection."]
        },
        hi: {
            headerTitle: "किसानमित्र फ़ार्म डैशबोर्ड",
            headerSubtitle: "एआई और आईओटी के माध्यम से स्मार्ट कृषि को सशक्त बनाना",
            overview: ["फसल स्वास्थ्य", "मिट्टी की उर्वरता", "पानी की उपलब्धता"],
            status: ["अच्छा", "मध्यम", "कम"],
            metrics: [
                {title: "मिट्टी का pH रुझान (पिछले 7 दिन)", text: "6.5 के आसपास pH बनाए रखना फसलों के लिए पोषक तत्वों के अवशोषण को सुनिश्चित करता है।"},
                {title: "मिट्टी की नमी (%)", text: "दैनिक मिट्टी की नमी स्तर को ट्रैक किया जाता है।"},
                {title: "तापमान (°C)", text: "दैनिक तापमान को ट्रैक करना सिंचाई और बुवाई योजना में मदद करता है।"}
            ],
            multiCropTitle: "मल्टी-क्रॉप सिस्टम के लाभ",
            pesticideTitle: "कीटनाशक सुझाव",
            smartRecomTitle: "स्मार्ट सिफारिशें",
            recommendations: ["अगले 4 घंटे में फ़ील्ड 2 में सिंचाई करें।", "नाइट्रोजन बढ़ाने के लिए जैविक उर्वरक लागू करें।", "आर्द्रता पर निगरानी रखें।"]
        },
        ml: {
            headerTitle: "കിസാൻമിത്ര ഫാർം ഡാഷ്ബോർഡ്",
            headerSubtitle: "എഐ & ഐഒടി വഴി സ്മാർട്ട് കർഷക സഹായം",
            overview: ["ഫസൽ ആരോഗ്യ്യം", "മണ്ണിന്റെ ഉർവരത്വം", "ജല ലഭ്യത"],
            status: ["നല്ലത്", "മധ്യമം", "കുറവ്"],
            metrics: [
                {title: "മണ്ണിന്റെ pH പ്രവണത (കഴിഞ്ഞ 7 ദിവസം)", text: "6.5 നെ സമീപിക്കുന്ന pH നില പാലിക്കുന്നത് optimal പോഷക ആഗിരണം ഉറപ്പാക്കുന്നു."},
                {title: "മണ്ണ് നമിപ്പിക്കുന്നില്ല (%)", text: "ദൈനംദിന മണ്ണിന്റെ നമിപ്പിക്കുന്നില്ല നിരക്ക് irrigation മനേജ്മെന്റിന് സഹായിക്കുന്നു."},
                {title: "താപനില (°C)", text: "ദൈനംദിന താപനില നിരീക്ഷണം ചൂട് സ്ട്രെസ്സ് തടയും."}
            ],
            multiCropTitle: "മൾട്ടി-ക്രോപ്പ് സിസ്റ്റം ഫലങ്ങൾ",
            pesticideTitle: "പെസ്റ്റിസൈഡ് നിർദ്ദേശങ്ങൾ",
            smartRecomTitle: "സ്മാർട്ട് ശുപാർശകൾ",
            recommendations: ["അടുത്ത 4 മണിക്കൂറിനുള്ളിൽ ഫീൽഡ് 2 നിർവാഹം.", "നൈറ്റ്രജൻ വർദ്ധനയ്ക്കായി ഓർഗാനിക് ഫർട്ടിലൈസർ ഉപയോഗിക്കുക.", "ഫംഗസ് തടയാൻ ജലനിരക്ക് നിരീക്ഷിക്കുക."]
        }
    };

    const langSelect = document.getElementById('lang');
    if (langSelect) {
        langSelect.addEventListener('change', function() {
            applyTranslations(this.value);
        });
    }

    function applyTranslations(lang) {
        const t = translations[lang];
        if (!t) return;

        // Update header
        const headerTitle = document.querySelector('.dashboard-header h1');
        const headerSubtitle = document.querySelector('.dashboard-header p');
        if (headerTitle) headerTitle.textContent = t.headerTitle;
        if (headerSubtitle) headerSubtitle.textContent = t.headerSubtitle;

        // Update overview cards
        document.querySelectorAll('.overview .card h2').forEach((el, i) => {
            if (t.overview[i]) el.textContent = t.overview[i];
        });
        
        document.querySelectorAll('.overview .card .status').forEach((el, i) => {
            if (t.status[i]) el.textContent = t.status[i];
        });

        // Update metric info
        document.querySelectorAll('.metric-info h3').forEach((el, i) => {
            if (t.metrics[i]) el.textContent = t.metrics[i].title;
        });
        
        document.querySelectorAll('.metric-info p').forEach((el, i) => {
            if (t.metrics[i]) el.textContent = t.metrics[i].text;
        });

        // Update detail boxes
        const detailBoxes = document.querySelectorAll('.detail-box h2');
        if (detailBoxes[0] && t.multiCropTitle) detailBoxes[0].textContent = t.multiCropTitle;
        if (detailBoxes[1] && t.pesticideTitle) detailBoxes[1].textContent = t.pesticideTitle;
        if (detailBoxes[2] && t.smartRecomTitle) detailBoxes[2].textContent = t.smartRecomTitle;

        // Update recommendations
        const recList = document.querySelector('.detail-box:nth-child(3) ul');
        if (recList && t.recommendations) {
            recList.innerHTML = '';
            t.recommendations.forEach(r => {
                const li = document.createElement('li');
                li.textContent = r;
                recList.appendChild(li);
            });
        }
    }

    // Apply default language
    applyTranslations('en');
}

function initializeRealTimeUpdates() {
    // Simulate real-time data updates for charts
    setInterval(() => {
        if (window.phChart) {
            const newData = window.phChart.data.datasets[0].data.map(value => {
                return Math.max(6.0, Math.min(7.0, value + (Math.random() * 0.2 - 0.1)));
            });
            window.phChart.data.datasets[0].data = newData;
            window.phChart.update('none');
        }

        if (window.moistureChart) {
            const newData = window.moistureChart.data.datasets[0].data.map(value => {
                return Math.max(35, Math.min(60, value + (Math.random() * 6 - 3)));
            });
            window.moistureChart.data.datasets[0].data = newData;
            window.moistureChart.update('none');
        }

        if (window.tempChart) {
            const newData = window.tempChart.data.datasets[0].data.map(value => {
                return value + (Math.random() * 2 - 1);
            });
            window.tempChart.data.datasets[0].data = newData;
            window.tempChart.update('none');
        }
    }, 10000); // Update every 10 seconds
}

function initializeAIRecommendations() {
    // Generate AI-based recommendations
    const recommendations = [
        "Based on soil analysis, consider intercropping with legumes to improve nitrogen levels",
        "Current moisture levels suggest optimal irrigation timing is between 6-8 AM",
        "pH levels are ideal for rice cultivation - maintain current soil conditions",
        "Weather forecast indicates perfect conditions for fertilizer application tomorrow"
    ];

    // Display random recommendation
    setInterval(() => {
        const randomRec = recommendations[Math.floor(Math.random() * recommendations.length)];
        CommonUtils.showNotification(`🤖 AI Suggestion: ${randomRec}`, 'info');
    }, 30000); // Show new recommendation every 30 seconds
}