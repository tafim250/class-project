// 1. Create Night Sky with Moving Stars and Shooting Stars
function createNightSkyBackground() {
    // Create shooting stars (উল্কাপিণ্ড)
    const shootingStarsContainer = document.querySelector('.shooting-stars');
    if (shootingStarsContainer) {
        for (let i = 1; i <= 5; i++) {
            const shootingStar = document.createElement('div');
            shootingStar.classList.add('shooting-star');
            shootingStarsContainer.appendChild(shootingStar);
        }
    }
    
    // Create stars in container
    const starsContainer = document.querySelector('.stars-container');
    if (starsContainer) {
        // Create 150 stars
        for (let i = 0; i < 150; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            
            // Random size
            const size = Math.random() * 3 + 1;
            star.style.width = size + 'px';
            star.style.height = size + 'px';
            
            // Random position
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            
            // Random brightness
            const brightness = Math.random() * 0.9 + 0.1;
            star.style.backgroundColor = `rgba(255, 255, 255, ${brightness})`;
            star.style.borderRadius = '50%';
            
            // Random glow
            const glowSize = Math.random() * 10 + 3;
            star.style.boxShadow = `0 0 ${glowSize}px rgba(255, 255, 255, ${brightness * 0.8})`;
            
            // Decide animation type
            const animType = Math.random();
            
            if (animType < 0.6) {
                // 60% stars will move fast (দ্রুত নড়বে)
                const duration = Math.random() * 5 + 3;
                star.style.animation = `starMove ${duration}s infinite ease-in-out`;
            } else if (animType < 0.8) {
                // 20% stars will twinkle (জ্বলজ্বল করবে)
                const duration = Math.random() * 2 + 1;
                star.style.animation = `starTwinkle ${duration}s infinite alternate`;
            } else {
                // 20% stars will travel across screen (এক প্রান্ত থেকে অন্য প্রান্তে যাবে)
                const duration = Math.random() * 20 + 15;
                star.style.animation = `starTravel ${duration}s linear infinite`;
            }
            
            // Random delay
            star.style.animationDelay = Math.random() * 5 + 's';
            
            starsContainer.appendChild(star);
        }
        
        // Create 4 traveling stars (যারা এক জায়গা থেকে অন্য জায়গায় সম্পূর্ণ যাবে)
        for (let i = 1; i <= 4; i++) {
            const travelStar = document.createElement('div');
            travelStar.classList.add('travel-star');
            travelStar.style.left = '-100px';
            travelStar.style.top = (Math.random() * 80 + 10) + '%';
            starsContainer.appendChild(travelStar);
        }
    }
    
    // Create extra shooting stars
    createExtraShootingStars();
}

// 2. Create more shooting stars
function createExtraShootingStars() {
    const nightSky = document.querySelector('.night-sky');
    if (!nightSky) return;
    
    for (let i = 0; i < 8; i++) {
        const shootingStar = document.createElement('div');
        shootingStar.style.position = 'absolute';
        shootingStar.style.width = '150px';
        shootingStar.style.height = '2px';
        shootingStar.style.background = 'linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.8) 50%, transparent 100%)';
        shootingStar.style.borderRadius = '50%';
        shootingStar.style.filter = 'drop-shadow(0 0 10px rgba(255,255,255,1))';
        
        // Random position and angle
        shootingStar.style.left = '-150px';
        shootingStar.style.top = Math.random() * 100 + '%';
        
        const angle = Math.random() * 30 + 20;
        shootingStar.style.transform = `rotate(-${angle}deg)`;
        
        // Random animation
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 20;
        
        shootingStar.style.animation = `shootingStar ${duration}s linear infinite ${delay}s`;
        
        nightSky.appendChild(shootingStar);
    }
}

// 2. Main Image Slider (6 images)
let currentSlide = 0;
const mainSlides = document.querySelectorAll('.slide');
const totalMainSlides = mainSlides.length;

function showSlide(index) {
    if (index >= totalMainSlides) currentSlide = 0;
    else if (index < 0) currentSlide = totalMainSlides - 1;
    else currentSlide = index;
    
    const slider = document.getElementById('main-slider');
    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

// Auto slide every 2 seconds
setInterval(nextSlide, 2000);

// 3. Small Image Slider (3 images)
let currentSmallSlide = 0;
const smallSlides = document.querySelectorAll('.small-slide');
const totalSmallSlides = smallSlides.length;

function showSmallSlide(index) {
    if (index >= totalSmallSlides) currentSmallSlide = 0;
    else if (index < 0) currentSmallSlide = totalSmallSlides - 1;
    else currentSmallSlide = index;
    
    const slider = document.getElementById('small-slider');
    slider.style.transform = `translateX(-${currentSmallSlide * 100}%)`;
}

function nextSmallSlide() {
    showSmallSlide(currentSmallSlide + 1);
}

function prevSmallSlide() {
    showSmallSlide(currentSmallSlide - 1);
}

// 4. Analog Clock
function updateClock() {
    const now = new Date();
    const hours = now.getHours() % 12;
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    
    const hourHand = document.getElementById('hour-hand');
    const minuteHand = document.getElementById('minute-hand');
    const secondHand = document.getElementById('second-hand');
    const digitalClock = document.getElementById('digital-clock');
    
    const hourDeg = (hours * 30) + (minutes * 0.5);
    const minuteDeg = (minutes * 6) + (seconds * 0.1);
    const secondDeg = seconds * 6;
    
    hourHand.style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
    minuteHand.style.transform = `translateX(-50%) rotate(${minuteDeg}deg)`;
    secondHand.style.transform = `translateX(-50%) rotate(${secondDeg}deg)`;
    
    // Digital clock
    const timeString = now.toLocaleTimeString();
    digitalClock.textContent = timeString;
}

setInterval(updateClock, 1000);
updateClock();

// 5. Tabs Functionality
const tabBtns = document.querySelectorAll('.tab-btn');
tabBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const tabId = this.getAttribute('data-tab');
        
        // Remove active class from all tabs
        tabBtns.forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        // Add active class to clicked tab
        this.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
});

// 6. Timer Functionality (30 minutes)
let timerInterval;
let timerSeconds = 30 * 60; // 30 minutes in seconds
let isTimerRunning = false;

const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start-timer');
const pauseBtn = document.getElementById('pause-timer');
const resetBtn = document.getElementById('reset-timer');

function updateTimerDisplay() {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;
    timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startTimer() {
    if (isTimerRunning) return;
    
    isTimerRunning = true;
    timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
            timerSeconds--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
            isTimerRunning = false;
            showPopup('success', 'Timer completed!');
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    isTimerRunning = false;
}

function resetTimer() {
    clearInterval(timerInterval);
    isTimerRunning = false;
    timerSeconds = 30 * 60;
    updateTimerDisplay();
}

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

updateTimerDisplay();

// 7. City List Functionality
const cities = [
    "New York", "London", "Tokyo", "Paris", "Sydney",
    "Cairo", "Rio de Janeiro", "Moscow", "Beijing", "Delhi"
];

const cityList = document.getElementById('city-list');
const citySelect = document.getElementById('city');

cities.forEach(city => {
    // For checkbox list
    const cityItem = document.createElement('div');
    cityItem.className = 'city-item';
    cityItem.innerHTML = `
        <input type="checkbox" id="city-${city}" value="${city}">
        <label for="city-${city}">${city}</label>
    `;
    cityList.appendChild(cityItem);
    
    // For dropdown in form
    const option = document.createElement('option');
    option.value = city.toLowerCase();
    option.textContent = city;
    citySelect.appendChild(option);
});

// City selection controls
document.getElementById('select-all').addEventListener('click', function() {
    document.querySelectorAll('#city-list input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = true;
    });
});

document.getElementById('deselect-all').addEventListener('click', function() {
    document.querySelectorAll('#city-list input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = false;
    });
});

document.getElementById('cancel-selection').addEventListener('click', function() {
    document.querySelectorAll('#city-list input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = false;
    });
    showPopup('success', 'Selection cancelled');
});

// 8. Character Counter
const notesInput = document.getElementById('notes-input');
const charCount = document.getElementById('char-count');
const wordCount = document.getElementById('word-count');

notesInput.addEventListener('input', function() {
    const text = this.value;
    const chars = text.length;
    const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
    
    charCount.textContent = chars;
    wordCount.textContent = words;
});

// 9. Location Detection
document.getElementById('detect-location').addEventListener('click', function() {
    if (navigator.geolocation) {
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Detecting...';
        
        navigator.geolocation.getCurrentPosition(
            position => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                document.getElementById('location').value = `Lat: ${lat.toFixed(4)}, Lon: ${lon.toFixed(4)}`;
                this.innerHTML = '<i class="fas fa-map-marker-alt"></i> Location Detected';
                showPopup('success', 'Location detected successfully!');
            },
            error => {
                document.getElementById('location').value = "Location detection failed";
                this.innerHTML = '<i class="fas fa-map-marker-alt"></i> Detect My Location';
                showPopup('error', 'Unable to detect location. Please enter manually.');
            }
        );
    } else {
        document.getElementById('location').value = "Geolocation not supported";
        showPopup('error', 'Geolocation is not supported by your browser.');
    }
});

// 10. Form Submission
document.getElementById('geology-form').addEventListener('submit', function(e) {
    e.preventDefault();
    showPopup('success', 'Form submitted successfully!');
    this.reset();
    document.getElementById('location').value = '';
});

// 11. Login/Signup Popups
document.querySelector('#login-link').addEventListener('click', function(e) {
    e.preventDefault();
    document.getElementById('login-popup').classList.add('active');
});

// ড্রপডাউনে থাকা সাইন আপ লিংকের জন্য:
document.querySelector('#signup-link').addEventListener('click', function(e) {
    e.preventDefault();
    document.getElementById('signup-popup').classList.add('active');
});

// নতুন: মোবাইলে ড্রপডাউন টগল করার জন্য
const dropdownToggle = document.querySelector('.dropdown-toggle');
if (dropdownToggle) {
    dropdownToggle.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            const dropdownMenu = this.nextElementSibling;
            dropdownMenu.classList.toggle('show');
        }
    });
}
// Close popup functions
document.getElementById('close-login').addEventListener('click', function() {
    document.getElementById('login-popup').classList.remove('active');
});

document.getElementById('close-signup').addEventListener('click', function() {
    document.getElementById('signup-popup').classList.remove('active');
});

document.getElementById('close-success').addEventListener('click', function() {
    document.getElementById('success-popup').classList.remove('active');
});

document.getElementById('close-error').addEventListener('click', function() {
    document.getElementById('error-popup').classList.remove('active');
});

// Login form submission
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('login-popup').classList.remove('active');
    showPopup('success', 'Login successful!');
});

// Signup form submission
document.getElementById('signup-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const password = this.querySelector('input[type="password"]').value;
    const confirmPassword = this.querySelectorAll('input[type="password"]')[1].value;
    
    if (password !== confirmPassword) {
        showPopup('error', 'Passwords do not match!');
        return;
    }
    
    document.getElementById('signup-popup').classList.remove('active');
    showPopup('success', 'Sign up successful!');
});

// 3. Show Blog Popup Automatically
function showBlogPopupAutomatically() {
    // Show popup after 3 seconds when page loads
    setTimeout(() => {
        const blogPopup = document.getElementById('blog-popup');
        if (blogPopup) {
            blogPopup.classList.add('active');
        }
    }, 3000); // 3 seconds delay
    
    // Also show when clicking blog link
    const blogLinks = document.querySelectorAll('a[href="#blog"]');
    blogLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const blogPopup = document.getElementById('blog-popup');
            if (blogPopup) {
                blogPopup.classList.add('active');
            }
            // Scroll to blog section
            const blogSection = document.querySelector('.blog-section');
            if (blogSection) {
                blogSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}
document.getElementById('blog-continue').addEventListener('click', function() {
    document.getElementById('blog-popup').classList.remove('active');
    showPopup('success', 'Welcome to the blog!');
    
    // Scroll to blog section after clicking continue
    setTimeout(() => {
        const blogSection = document.querySelector('.blog-section');
        if (blogSection) {
            blogSection.scrollIntoView({ behavior: 'smooth' });
        }
    }, 500);
});

document.getElementById('close-blog').addEventListener('click', function() {
    document.getElementById('blog-popup').classList.remove('active');
});

// 13. Show popup function
function showPopup(type, message) {
    const popup = type === 'success' ? 
        document.getElementById('success-popup') : 
        document.getElementById('error-popup');
    
    popup.querySelector('p').textContent = message;
    popup.classList.add('active');
    
    // Auto close after 3 seconds
    setTimeout(() => {
        popup.classList.remove('active');
    }, 3000);
}
// Add shooting star animation CSS
document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shootingStar {
            0% {
                transform: translateX(0) translateY(0) rotate(-45deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateX(2000px) translateY(1000px) rotate(-45deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});
// Initialize everything when page loads
window.addEventListener('DOMContentLoaded', function() {
    createNightSkyBackground();
    updateClock();
    updateTimerDisplay();
    
    // Set initial slide positions
    showSlide(0);
    showSmallSlide(0);
    
    // Show blog popup automatically ← এই লাইনটি যোগ করুন
    showBlogPopupAutomatically();
    
    // Navigation active state
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Setup dropdown menu
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    
    if (dropdownToggle && dropdownMenu) {
        dropdownToggle.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdownMenu.classList.toggle('show');
            }
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!dropdownToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
                dropdownMenu.classList.remove('show');
            }
        });
    }
    
    console.log('Website loaded successfully!');
});
    