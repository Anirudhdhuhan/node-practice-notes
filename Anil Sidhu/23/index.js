import express from'express'
import userData from './users.json' with {type:'json'}
const app = express();

app.get("/",(req,res)=>{
    console.log(userData)
    res.send(userData)
})

app.get("/user/:id",(req,res)=>{ // jab aise karke:id daal dete hain toh yaha ham kuch bhi likhe voh redirect ho jaata hai 
    const id = req.params.id // joh bhi ham uspar manually type karre hain ye uski value nikaalta hai yaani ki jaise upar :id ki jagah joh bhi likha ho url me bande ne
    let filteredData = userData.filter((user)=>user.id == id)
    res.send(filteredData)
})

app.listen(400);