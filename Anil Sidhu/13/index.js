import express from 'express'
const app = express();

function checkRoute(req,res,next){
console.log(req.url)
next();
}

app.use(checkRoute); // middleware is vedio me badhiya samjhaaye hain bohot --> https://www.youtube.com/watch?v=zM9R6aioOuQ&list=PL8p2I9GklV47KZEsbFEfRcM0sUsOMe5Sp&index=33


//or we can do it like this too
//           |
//           |
//         \ | /
//          \ / 
//           -    
//     app.use((req,res,next)=>{
//         console.log(req.url)
//         next();
//         });


app.get("/",(req,res)=>{
    res.send("Home Page")
})

app.get("/users",(req,res)=>{
    res.send("Users Page")
})

app.get("/products",(req,res)=>{
    res.send("Products Page")
})

app.listen(400);