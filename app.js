const express = require('express');
const app = express();
const port = 4000;

app.get("/", (req, res)=>{
    res.send("Ho risposto")
    console.log("ho risposto")
})

app.listen(port, ()=>{
    console.log("AVVIATO")
})