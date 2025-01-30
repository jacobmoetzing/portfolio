slider(".carousel-container", ".carousel-container .card");

function slider(myContainer, mySlides) {
    const slides = document.querySelectorAll(mySlides);
    const slideContainer = document.querySelector(myContainer);
    let slideIndex = 0;
    let repInterval = setInterval(increaseInterval, 5000);

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.style.display = (i === index) ? "flex" : "none";
        });
    }

    function increaseInterval() {
        if (slideIndex < slides.length - 1) {
            showSlide(slideIndex++);
        } else {
            slideIndex = 0;
            showSlide(slideIndex);
        }
    }

    document.querySelector(".prev").addEventListener("click", function () {
        slideIndex = (slideIndex > 0) ? slideIndex - 1 : slides.length - 1;
        clearInterval(repInterval);
        showSlide(slideIndex);
        repInterval = setInterval(increaseInterval, 5000); // Restart the interval
    });

    document.querySelector(".next").addEventListener("click", function () {
        slideIndex = (slideIndex < slides.length - 1) ? slideIndex + 1 : 0;
        clearInterval(repInterval);
        showSlide(slideIndex);
        repInterval = setInterval(increaseInterval, 5000); // Restart the interval
    });

    showSlide(slideIndex); // Initial slide display
}