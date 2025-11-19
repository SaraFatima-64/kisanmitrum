// Booking page specific functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeBookingPage();
});

function initializeBookingPage() {
    // Initialize booking form
    initializeBookingForm();
    
    // Initialize date restrictions
    initializeDateRestrictions();
    
    // Initialize price calculator
    initializePriceCalculator();
}

function initializeBookingForm() {
    const bookingForm = document.querySelector('.booking-form');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const bookingData = {
                location: formData.get('location') || this.querySelector('input[type="text"]').value,
                date: formData.get('date') || this.querySelector('input[type="date"]').value,
                farmSize: formData.get('farmSize') || this.querySelector('select').value,
                crops: formData.get('crops') || this.querySelectorAll('input[type="text"]')[1].value,
                timestamp: new Date().toISOString(),
                bookingId: 'KSR-' + Date.now()
            };
            
            // Validate form
            if (!bookingData.location || !bookingData.date || !bookingData.farmSize) {
                CommonUtils.showNotification('Please fill in all required fields', 'error');
                return;
            }
            
            // Save booking to local storage (in real app, this would go to backend)
            let bookings = JSON.parse(localStorage.getItem('rover_bookings')) || [];
            bookings.push(bookingData);
            localStorage.setItem('rover_bookings', JSON.stringify(bookings));
            
            // Show confirmation
            showBookingConfirmation(bookingData);
        });
    }
}

function initializeDateRestrictions() {
    const dateInput = document.querySelector('input[type="date"]');
    
    if (dateInput) {
        // Set min date to tomorrow
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        dateInput.min = tomorrow.toISOString().split('T')[0];
        
        // Set max date to 30 days from now
        const maxDate = new Date();
        maxDate.setDate(maxDate.getDate() + 30);
        dateInput.max = maxDate.toISOString().split('T')[0];
    }
}

function initializePriceCalculator() {
    const farmSizeSelect = document.querySelector('select');
    const bookingButton = document.querySelector('.booking-form .btn-primary');
    
    if (farmSizeSelect && bookingButton) {
        farmSizeSelect.addEventListener('change', updateBookingPrice);
        updateBookingPrice(); // Initial price update
    }
    
    function updateBookingPrice() {
        const prices = {
            '1': 500,      // Less than 1 acre
            '1-5': 800,    // 1-5 acres
            '5+': 1200     // 5+ acres
        };
        
        const selectedSize = farmSizeSelect.value;
        const price = prices[selectedSize] || 500;
        
        bookingButton.textContent = `Book Now (₹${price})`;
    }
}

function showBookingConfirmation(bookingData) {
    // Create confirmation modal
    const modal = document.createElement('div');
    modal.className = 'confirmation-modal';
    modal.innerHTML = `
        <div class="confirmation-icon">✅</div>
        <h3>Booking Confirmed!</h3>
        <p>Your Kisan Sakhi Rover has been scheduled successfully.</p>
        <div class="booking-details">
            <p><strong>Booking ID:</strong> ${bookingData.bookingId}</p>
            <p><strong>Date:</strong> ${new Date(bookingData.date).toLocaleDateString()}</p>
            <p><strong>Location:</strong> ${bookingData.location}</p>
            <p><strong>Farm Size:</strong> ${getFarmSizeLabel(bookingData.farmSize)}</p>
        </div>
        <p>Our team will contact you within 24 hours to confirm the visit.</p>
        <button class="btn btn-primary close-modal">Done</button>
    `;
    
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    
    document.body.appendChild(modal);
    document.body.appendChild(overlay);
    
    // Show modal and overlay
    setTimeout(() => {
        modal.classList.add('active');
        overlay.classList.add('active');
    }, 100);
    
    // Close modal functionality
    const closeButton = modal.querySelector('.close-modal');
    closeButton.addEventListener('click', function() {
        modal.classList.remove('active');
        overlay.classList.remove('active');
        setTimeout(() => {
            modal.remove();
            overlay.remove();
        }, 300);
        
        // Reset form
        const bookingForm = document.querySelector('.booking-form');
        if (bookingForm) {
            bookingForm.reset();
            updateBookingPrice(); // Update price after reset
        }
    });
    
    overlay.addEventListener('click', function() {
        closeButton.click();
    });
}

function getFarmSizeLabel(size) {
    const sizes = {
        '1': 'Less than 1 acre',
        '1-5': '1-5 acres',
        '5+': '5+ acres'
    };
    return sizes[size] || size;
}

// Initialize booking availability check
function initializeAvailabilityCheck() {
    const dateInput = document.querySelector('input[type="date"]');
    
    if (dateInput) {
        dateInput.addEventListener('change', function() {
            const selectedDate = new Date(this.value);
            const today = new Date();
            
            if (selectedDate <= today) {
                CommonUtils.showNotification('Please select a future date', 'error');
                this.value = '';
                return;
            }
            
            // Simulate availability check
            const isAvailable = Math.random() > 0.2; // 80% availability
            
            if (!isAvailable) {
                CommonUtils.showNotification('Selected date is not available. Please choose another date.', 'error');
                this.value = '';
            } else {
                CommonUtils.showNotification('Date available! Proceed with booking.', 'success');
            }
        });
    }
}

// Initialize availability check
setTimeout(initializeAvailabilityCheck, 1000);

// Add booking management for admin (simulated)
function initializeBookingManagement() {
    // This would typically be in an admin panel
    setInterval(() => {
        const bookings = JSON.parse(localStorage.getItem('rover_bookings')) || [];
        const now = new Date();
        
        bookings.forEach((booking, index) => {
            const bookingDate = new Date(booking.date);
            const timeDiff = bookingDate.getTime() - now.getTime();
            const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
            
            // Send reminder 2 days before booking
            if (daysDiff === 2 && !booking.reminderSent) {
                console.log(`Reminder: Rover booking for ${booking.location} in 2 days`);
                booking.reminderSent = true;
                localStorage.setItem('rover_bookings', JSON.stringify(bookings));
            }
        });
    }, 60000); // Check every minute
}

// Initialize booking management
initializeBookingManagement();