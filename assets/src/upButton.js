let upButton = document.querySelector(".btn-to-top");

function scrollFunction() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (scrollTop > 20) {
        upButton.classList.add("display-btn");
    } else {
        upButton.classList.remove("display-btn");
    }
}

// Use passive listener for better scroll performance
window.addEventListener('scroll', scrollFunction, { passive: true });

upButton.addEventListener("click", function(e) {
    e.preventDefault(); // "#" would jump to the top without scrolling
    // Modern smooth scroll API
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Also support keyboard activation
upButton.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        upButton.click();
    }
});