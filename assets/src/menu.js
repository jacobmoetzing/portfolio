const menuButton = document.querySelector(".menu");
const offScreenMenu = document.querySelector(".off-screen-menu");
const mainContent = document.querySelector("main");

menuButton.addEventListener("click", toggleMenu);

// Close menu when clicking on a link
offScreenMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!menuButton.contains(e.target) && !offScreenMenu.contains(e.target)) {
        closeMenu();
    }
});

// Close menu on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeMenu();
    }
});

function toggleMenu() {
    const isOpen = offScreenMenu.classList.toggle("display");
    mainContent.classList.toggle("blur", isOpen);
    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');

    // Move focus into the menu when it opens
    if (isOpen) {
        offScreenMenu.querySelector('a').focus();
    }
}

function closeMenu() {
    // Runs on every click outside the menu, so do not take focus if it is closed
    if (!offScreenMenu.classList.contains("display")) return;

    offScreenMenu.classList.remove("display");
    mainContent.classList.remove("blur");
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
    menuButton.focus({ preventScroll: true });
}