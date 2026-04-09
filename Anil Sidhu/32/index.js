import express from 'express'
import session from 'express-session'

const app = express();

app.use(session({
    secret:'apple', // this is a secret key which is used by session to identify which data is of which user on server
    resave: false, // referesh k baad data ko save karwaana hai ya nahi
    saveUninitialized: false , // don't create empty session
    cookie: { secure: true} // data ko secure rakhna hai ki nahi rakhna aur kitne time k liye secure rakhna hai
}))

app.get("/login",(req,res)=>{
res.send("working")
})

app.post("/profile",(req,res)=>{
    req.session.data= req.body;
    console.log(req.session.data)
})

app.get("/",(req,res)=>{
    const data = req.session.data
    console.log(data,"data")
})

app.listen(301);




