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


cards.forEach((card, index) => {
    card.addEventListener("click", function() {
        
        console.log(card);
        if (index>7)  card.style.background = `linear-gradient(rgba(4, 41, 64, 0.75), rgba(4, 41, 64, 0.75)), var(${images[index-8]}) center/cover no-repeat`;
        card.style.background = `linear-gradient(rgba(4, 41, 64, 0.75), rgba(4, 41, 64, 0.75)), var(${images[index]}) center/cover no-repeat`;
        console.log(images[index]);
        console.log(index);
        // Display the child elements of the clicked card
        card.childNodes.forEach(child => {
            if (child.style) {
                child.style.display = "block";
            }
        });

    });
    
});

document.addEventListener("click", function(event) {
    if (event.target.closest(".card")) {
        return;
    }

    cards.forEach((card,index) => {

        // Reset the background of the card
        if (index>7)  card.style.background = `var(${images[index-8]}) center/cover no-repeat`;
        card.style.background = `var(${images[index]}) center/cover no-repeat`;
        card.childNodes.forEach(child => {
            if (child.style) {
                child.style.display = "none";
            }
        });
    });
    
});

