import express from "express"
import fs from "fs"
import path from "path"
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import "dotenv/config";
    
const __dirname = dirname(fileURLToPath(import.meta.url));


const app = express(); 
const port = process.env.PORT || 3000;
const htmlPath = path.join(__dirname, "/assets/pages/index.html")
const staticPath = path.join(__dirname, "/assets")

app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "/assets/pages/ejs"))

app.use(express.static(staticPath));


app.get("/", (req,res)=>{
   res.sendFile(htmlPath); 
})
app.get("/success", (req,res)=>{
    res.render("success")
})
app.use(function(req, res, next) {
    res.status(404).render("error", {title: "404"});
});

console.log(__dirname)












app.listen(port, ()=>{
    console.log(`Listening on port ${port}`);
})