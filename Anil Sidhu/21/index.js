import express from 'express'
import { handleUsers } from './controller/usercontroller.js'; // yaha alag se .js lagaana padta hai
const app = express();

app.set("view engine","ejs")
app.get("/users",handleUsers)

app.listen(400)