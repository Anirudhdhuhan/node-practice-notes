import express from 'express'
import morgan from 'morgan'
const app = express();


app.use(morgan('dev')) // it shows logs in console whenever a user access any page even if the page doesn't exist 
app.get("/", (req,res)=>{
    res.send("hi")
})

app.get("/users",(req,res)=>{
    res.send("Users page")
})

app.get("/wait",(req,res)=>{
    setTimeout(()=>{
        res.send("Users page")
    },1000)
})

app.listen(400)