import { Request,Response } from "express";
import { dbClient } from "../../../DB_Connection";

export default async function usersController(req:Request,res:Response){
const users = await dbClient.collection("Users").find().toArray()
res.json({
    success: true,
    message: "",
    data: users
})
}