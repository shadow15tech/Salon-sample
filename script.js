const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
});

// Close the mobile menu automatically if a user clicks a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
    })
});


// --- Advanced Hero Slider Logic ---
const sliderContainer = document.querySelector('.slider-container');
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev-arrow');
const nextBtn = document.querySelector('.next-arrow');

let currentIndex = 0;
const totalSlides = slides.length;

// Function to update the slider UI
function updateSlider(index) {
    // 1. Move the container
    sliderContainer.style.transform = `translateX(-${index * 100}%)`;
    
    // 2. Remove active class from all slides & dots
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // 3. Add active class to the current slide & dot
    slides[index].classList.add('active');
    dots[index].classList.add('active');
}

function nextSlide() {
    currentIndex = (currentIndex === totalSlides - 1) ? 0 : currentIndex + 1;
    updateSlider(currentIndex);
}

function prevSlide() {
    currentIndex = (currentIndex === 0) ? totalSlides - 1 : currentIndex - 1;
    updateSlider(currentIndex);
}

// Button Listeners
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// Dot Listeners
dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
        currentIndex = parseInt(e.target.getAttribute('data-index'));
        updateSlider(currentIndex);
    });
});

// Mobile Swipe Logic
let startX = 0;
let endX = 0;

sliderContainer.addEventListener('touchstart', (e) => {
    startX = e.changedTouches[0].screenX;
}, {passive: true});

sliderContainer.addEventListener('touchend', (e) => {
    endX = e.changedTouches[0].screenX;
    handleSwipe();
}, {passive: true});

function handleSwipe() {
    const threshold = 50; 
    
    if (startX - endX > threshold) {
        nextSlide(); // Swiped Left
    } else if (endX - startX > threshold) {
        prevSlide(); // Swiped Right
    }
}

// Optional: Auto-play functionality
let autoSlideInterval = setInterval(nextSlide, 7000); // Changes slide every 7 seconds

// Pause auto-play when user interacts with slider
const pauseSlider = () => {
    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(nextSlide, 7000);
};

sliderContainer.addEventListener('touchstart', pauseSlider, {passive: true});
nextBtn.addEventListener('click', pauseSlider);
prevBtn.addEventListener('click', pauseSlider);


// --- Testimonial Auto-Slider Logic ---
const reviewSlides = document.querySelectorAll('.review-slide');
const reviewDots = document.querySelectorAll('.r-dot');
let currentReview = 0;
let reviewInterval;

function showReview(index) {
    // Remove active class from all
    reviewSlides.forEach(slide => slide.classList.remove('active'));
    reviewDots.forEach(dot => dot.classList.remove('active'));
    
    // Add active class to current
    reviewSlides[index].classList.add('active');
    reviewDots[index].classList.add('active');
}

function nextReview() {
    currentReview = (currentReview === reviewSlides.length - 1) ? 0 : currentReview + 1;
    showReview(currentReview);
}

// Start auto-slide
function startReviewSlider() {
    reviewInterval = setInterval(nextReview, 6000); // Changes every 6 seconds
}

// Allow manual dot clicking and pause auto-slide
reviewDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        clearInterval(reviewInterval); // Stop auto-rotation when user interacts
        currentReview = index;
        showReview(currentReview);
        startReviewSlider(); // Restart timer
    });
});

// Initialize
startReviewSlider();