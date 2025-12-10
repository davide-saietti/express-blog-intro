const express = require('express');
const app = express();
const port = 4000;
const post = require("./data/element.json")
app.get("/", (req, res)=>{
    res.send("Ho Server del mio blog")
    console.log("ho risposto")
})

app.get("/post", (req, res)=>{
    res.json({
    count: post.length, post
    })
})

app.listen(port, ()=>{
    console.log("AVVIATO")
})