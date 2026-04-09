import express from 'express'
import path from 'path'
const app = express();

app.get("/",(res,resp)=>{
    const absPath = path.resolve('home.html') // this path.resolve gets absolute(full) path of the mentioned file
    resp.sendFile(absPath)
})

app.use((req,res)=>{
    const absPath = path.resolve('404.html')
    res.status(404).sendFile(absPath);
})




// app.use((req,res)=>{
//     res.status(404).send("page not found");
// })

app.listen(3200);