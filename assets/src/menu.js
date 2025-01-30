const menuButton = document.querySelector(".menu")
const offScreenMenu = document.querySelector(".off-screen-menu")

menuButton.addEventListener("click", display )


function display (){
    document.querySelector("main").classList.add("blur")
    offScreenMenu.classList.add("display")
    setTimeout(removeDisplay, 5000);


}

function removeDisplay (){
    document.querySelector("main").classList.remove("blur")
    offScreenMenu.classList.remove("display")
}