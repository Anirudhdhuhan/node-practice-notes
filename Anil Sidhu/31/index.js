import express from 'express'
const app = express();

app.post("/post",(req,res)=>{
    res.setHeader('Set-Cookie','login=true')
    res.setHeader('Set-Cookie','name'=+req.body.name)
    res.json("post api")
})

app.use(express.urlencoded({extended:true})) //ye ek middleware hota hai jisse ham joh bhi req. ki body me aa raha hai use extract kake dekh ya use kar sakte hain
app.get("/get",(req,res)=>{
 let cookiesdata = req.get('cookie');

 // cookiesdata = cookiesdata.split(";")
 // cookiesdata = cookiesdata[1].split("=")
 // console.log(cookiesdata[1])
 console.log(cookiesdata)



    res.json("get api")
})

app.listen(300);







// This code has a small bug — when you use res.setHeader() twice, the second one overwrites the first one.
// To fix that, you should send cookies as an array like this:
// res.setHeader('Set-Cookie', ['login=true', `name=${req.body.name}`])




