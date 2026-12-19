const cards = document.querySelectorAll('.card');
const images = [
    "--img-about1",
    "--img-about2",
    "--img-about3",
    "--img-about4",
    "--img-about5",
    "--img-about6",
    "--img-about7",
    "--img-about8",
];

// Helper to get the correct image index (handles both grid and carousel cards)
function getImageIndex(index) {
    return index % 8;
}

cards.forEach((card, index) => {
    card.addEventListener("click", function() {
        const imgIndex = getImageIndex(index);
        card.style.background = `linear-gradient(rgba(4, 41, 64, 0.75), rgba(4, 41, 64, 0.75)), var(${images[imgIndex]}) center/cover no-repeat`;

        // Display the child elements of the clicked card
        card.childNodes.forEach(child => {
            if (child.style) {
                child.style.display = "block";
            }
        });

        card.setAttribute('aria-expanded', 'true');
    });

});

// Close cards when clicking outside
document.addEventListener("click", function(event) {
    if (event.target.closest(".card")) {
        return;
    }

    cards.forEach((card, index) => {
        const imgIndex = getImageIndex(index);
        // Reset the background of the card
        card.style.background = `var(${images[imgIndex]}) center/cover no-repeat`;
        card.childNodes.forEach(child => {
            if (child.style) {
                child.style.display = "none";
            }
        });
        card.setAttribute('aria-expanded', 'false');
    });
});

// Keyboard support for accessibility
cards.forEach((card, index) => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-expanded', 'false');
    card.addEventListener('keydown', (e) => {
        if (e.target !== card) return; // let the link inside the card work
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            card.click();
        }
    });
});

