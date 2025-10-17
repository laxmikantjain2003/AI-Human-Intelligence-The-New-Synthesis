document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const slideCounter = document.getElementById('slide-counter');
    let currentSlide = 0;
    let isTransitioning = false;

    function showSlide(newIndex, direction) {
        if (isTransitioning) return;

        const oldIndex = currentSlide;
        
        // --- YEH HAI SAHI KIYA HUA LOGIC ---
        // Modulo operator (%) ka istemal karke index ko loop kiya gaya hai
        // Taaki aakhri slide ke baad pehli slide aa jaye.
        currentSlide = (newIndex + slides.length) % slides.length;

        if (oldIndex === currentSlide) return; // Agar slide change na ho to kuch na karein

        isTransitioning = true;

        const oldSlideEl = slides[oldIndex];
        const newSlideEl = slides[currentSlide];

        // Direction set karna agar na di gayi ho
        if (!direction) {
            direction = newIndex > oldIndex ? 'forward' : 'backward';
            // Edge case for looping from last to first
            if (oldIndex === slides.length - 1 && newIndex === 0) {
                direction = 'forward';
            }
            // Edge case for looping from first to last
            if (oldIndex === 0 && newIndex === slides.length - 1) {
                direction = 'backward';
            }
        }
        
        if (direction === 'forward') {
            oldSlideEl.classList.add('previous');
            newSlideEl.classList.remove('previous');
        } else { // backward
            oldSlideEl.classList.remove('previous');
            newSlideEl.classList.add('previous'); // Temporarily set to animate from left
            
            // Force reflow
            void newSlideEl.offsetWidth; 
            
            newSlideEl.classList.remove('previous');
        }

        // Activate new slide and deactivate old one
        newSlideEl.classList.add('active');
        setTimeout(() => {newSlideEl.scrollTo(0,0);}, 0);
        oldSlideEl.classList.remove('active');

        updateCounter();

        setTimeout(() => {
            isTransitioning = false;
            // Clean up previous class from non-visible slides
            if (direction === 'backward') {
                 oldSlideEl.classList.remove('previous');
            }
        }, 600); // Match CSS transition time
    }

    function updateCounter() {
        slideCounter.textContent = `${currentSlide + 1} / ${slides.length}`;
    }

    nextBtn.addEventListener('click', () => {
        showSlide(currentSlide + 1, 'forward');
    });

    prevBtn.addEventListener('click', () => {
        showSlide(currentSlide - 1, 'backward');
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            nextBtn.click();
        } else if (e.key === 'ArrowLeft') {
            prevBtn.click();
        }
    });

    // Initial setup
    slides[currentSlide].classList.add('active');
    updateCounter();
});