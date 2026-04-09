const express = require('express');
const app = express();
import {Request, Response} from 'express'
require('dotenv').config();

const PORT = process.env.PORT || 8080;

app.get("/",(req:Request,res:Response)=>{
res.send("hi")
})

app.listen(PORT, ()=>{
    console.log(`Server is running on ${PORT}`)
})