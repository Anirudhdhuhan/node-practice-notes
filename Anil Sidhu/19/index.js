import express from 'express'
const app = express();

app.set('view engine', 'ejs') // here view engine is a special Express setting that specifies which template engine to use for rendering dynamic views., app.set is used to configure settings for the Express app.
app.get("/",(req,res)=>{
    res.render("home",{name:"Anirudh", age:25})
})

app.listen(400)