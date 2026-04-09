import express from 'express';
const app = express();


function checkAgeRouteMiddleware(req,res,next){
    console.log(req.query.age)
    if(!req.query.age || req.query.age<18){
        res.send("You are not allowed to use this website")
    }
    else {
        next();
    }
}

function checkURLRouteMiddleware(req,res,next){
    console.log("this is req. url ",req.url)
   next();
}

app.get('/',(req,res)=>{
    res.send("<h1>Home Page</h1>")
})

app.get('/login',checkURLRouteMiddleware,(req,res)=>{ // using first route middleware
    res.send("<h1>Login Page</h1>")
})

app.get('/users',checkAgeRouteMiddleware,(req,res)=>{ // using second route midddleware
    res.send("<h1>Users Page</h1>")
})

app.get('/products',checkAgeRouteMiddleware,checkURLRouteMiddleware,(req,res)=>{ // using both middlewares together also we can use as many middleware here like this may it be 3,4,5 ... etc.
    res.send("<h1>Products Page</h1>")
})

app.listen(400)