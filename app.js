import express from "express"
import fs from "fs"
import path from "path"
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
    
const __dirname = dirname(fileURLToPath(import.meta.url));


const app = express(); 
const port = 3030;
const htmlPath = path.join(__dirname, "/assets/pages/index.html")
const staticPath = path.join(__dirname, "/assets")

app.use(express.static(staticPath));

app.get("/", (req,res)=>{
   res.sendFile(htmlPath); 
})

console.log(__dirname)












app.listen(port, ()=>{
    console.log(`Listening on port ${port}`);
})