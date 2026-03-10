// js/tilt.js
// Custom Vanilla JS 3D Tilt Effect
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.glass-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', handleHover);
        card.addEventListener('mouseleave', handleLeave);
    });

    function handleHover(e) {
        const card = this;
        const cardRect = card.getBoundingClientRect();
        
        // Calculate mouse position relative to card center
        const x = e.clientX - cardRect.left - cardRect.width / 2;
        const y = e.clientY - cardRect.top - cardRect.height / 2;
        
        // Calculate rotation (max 15 degrees)
        const xAxis = -(y / (cardRect.height / 2)) * 15;
        const yAxis = (x / (cardRect.width / 2)) * 15;
        
        // Apply transform
        card.style.transform = `translateY(-12px) scale(1.02) perspective(1000px) rotateX(${xAxis}deg) rotateY(${yAxis}deg)`;
        
        // Add a subtle glare effect update
        const glare = card.querySelector('.glare');
        if (glare) {
            glare.style.transform = `translate(${x}px, ${y}px)`;
        }
    }

    function handleLeave() {
        this.style.transform = `translateY(0) scale(1) perspective(1000px) rotateX(0deg) rotateY(0deg)`;
        // The CSS transition will smoothly bring it back
    }
});
