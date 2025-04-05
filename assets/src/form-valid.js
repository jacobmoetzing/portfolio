const form = document.querySelector("form");
const email = document.getElementById("email");
const message = document.getElementById("message");
const errorElement = document.querySelector("#error");
const regexMail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const regexMessage = /[#{}[]/g;

form.addEventListener("submit", (e)=>{
    e.preventDefault();

    
    const formData = new FormData(form);
    const data = new URLSearchParams(formData)
    
    



    let messages = [];
    if (email.value===""||email.value ===null){
       messages.push("E-mail is required!") 
    }
    if (message.value===""||message.value ===null){
        messages.push("Message is required!") 
     }


    if (email.value.length <=6){
        console.log(email.length)
        messages.push("Invalid E-mail");
    }

    else if (!regexMail.test(email.value)){
        messages.push("Invalid E-mail");
    }

    if (regexMessage.test(message.value)){
        messages.push("Invalid message");
    }
    


    if(messages.length>0){
        e.preventDefault();
        errorElement.style.display="block";
        errorElement.innerHTML= `<h3>${messages.join(", ")}</h3>`
    }
    
    else{
        let xhr = new XMLHttpRequest();
        xhr.open("POST", "/send");
        xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        xhr.onload = function() {
            if (xhr.status === 200) {
                console.log(xhr.responseText);
                const email = encodeURIComponent(document.querySelector("#email").value);
                const message = encodeURIComponent(document.querySelector("#message").value);
                console.log("E-mail:", email);
                console.log("Message:", message);
                window.location.href = `/success?email=${email}&message=${message}`;
            } else {
                console.error("Error:", xhr.statusText);
            }
        };
        xhr.onerror = function() {
            console.error("Request failed");
        };

        console.log("Daten gesendet:", data.toString());
        xhr.send(data);

        
        
    }
})