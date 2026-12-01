/**
 * M. Mohamed Asghan - Portfolio
 * Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize Animate On Scroll (AOS)
    AOS.init({
        duration: 800,         // Animation duration in milliseconds
        easing: 'ease-out-cubic', // Smooth easing function
        once: true,            // Whether animation should happen only once - while scrolling down
        offset: 50,            // Offset (in px) from the original trigger point
        delay: 50              // values from 0 to 3000, with step 50ms
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
