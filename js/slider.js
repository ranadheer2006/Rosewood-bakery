// js/slider.js
document.addEventListener('DOMContentLoaded', () => {
    // --- Cinematic Hero Slider ---
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        const slideInterval = 6000; // 6 seconds per slide

        const nextSlide = () => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        };

        setInterval(nextSlide, slideInterval);
    }

    // --- Testimonial Carousel ---
    const carousel = document.querySelector('.testimonial-carousel');
    const tSlides = document.querySelectorAll('.testimonial-slide');
    
    if (carousel && tSlides.length > 0) {
        let currentTSlide = 0;
        const totalTSlides = tSlides.length;
        
        const nextTSlide = () => {
            currentTSlide = (currentTSlide + 1) % totalTSlides;
            const translateX = -(currentTSlide * (100 / totalTSlides));
            carousel.style.transform = `translateX(${translateX}%)`;
        };
        
        setInterval(nextTSlide, 5000); // Rotate every 5 seconds
    }
});
