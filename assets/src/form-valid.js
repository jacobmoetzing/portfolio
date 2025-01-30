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

    if (!regexMail.test(email.value)){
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
        fetch("https://reqres.in/api/users",{//dummy, replace later!
            method: "POST",
            headers: {
                "Content-Type":"application/x-www-form-urlencoded"
            },
            body: data,
        }).then(res=> res.json())
        .then(data=>console.log(data))
        .catch(error=>console.log(error))

        
    }
})