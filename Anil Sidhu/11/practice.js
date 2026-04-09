import express from "express"
// const express = require("express");
const app = express();

const users = [
    { id: 1, name: "Anirudh", age: 25, city: "Panipat" },
    { id: 2, name: "Riya", age: 23, city: "Delhi" },
    { id: 3, name: "Kabir", age: 28, city: "Mumbai" },
    { id: 4, name: "Sara", age: 25, city: "Panchkula" },
    { id: 5, name: "Arjun", age: 30, city: "Pune" }
  ];
  

app.get("/",(req,res)=>{
    // res.setHeader("Content-Type", "application/json"); // this line is a must for pretty print to show 
    res.json(users);
    // res.send(JSON.stringify(users));
});

app.listen(345);
