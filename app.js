import express from "express"
import fs from "fs"
import path from "path"
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import "dotenv/config";
import nodemailer from "nodemailer"
import ejs from "ejs"
import "dotenv/config"
    
const __dirname = dirname(fileURLToPath(import.meta.url));


const app = express(); 
const port = process.env.PORT || 3000;
const htmlPath = path.join(__dirname, "/assets/pages/index.html")
const staticPath = path.join(__dirname, "/assets")

app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "/assets/pages/ejs"))

app.use(express.static(staticPath));
app.use(express.urlencoded({extended: true}));

app.get("/", (req,res)=>{
   res.sendFile(htmlPath); 
})
app.get("/success", (req, res) => {
    const { email, message } = req.query;
    res.render("success", { email, message });
    
});

app.post("/send", (req,res)=>{  
    const formData = req.body;
   console.log(formData);
   //res.json({status: "success", message: "Message sent!"});


    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        secure: false, // false für Port 587 (STARTTLS), true für 465
        auth: {
          user: process.env.SMTP_BREVO,
          pass: process.env.SMTP_PASS,
        }
          

    });
    //console.log(process.env.SMTP_PASS);
    const mailOptions = {
        from: process.env.SMTP_USER,
        to: process.env.RECIPIENT_EMAIL,
        subject: `New message from ${formData.email}`,
        text: `E-mail: ${formData.email}\nMessage: ${formData.message}`,
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error("Error sending email:", error);
            return res.status(500).json({status: "error", message: "Failed to send email"});
        } else {
            console.log("Email sent:", info.response);
            console.log("formData.email:", formData.email);
            console.log("formData.message:", formData.message);
            //return res.redirect(`/success?email=${encodeURIComponent(formData.email)}&message=${encodeURIComponent(formData.message)}`);
            return res.json({status: "success", message: "Message sent!"}).status(200);
        }
    });
    
    
});



app.use(function(req, res, next) {
    res.status(404).render("error", {title: "404"});
});

console.log(__dirname)












app.listen(port, ()=>{
    console.log(`Listening on port ${port}`);
})

