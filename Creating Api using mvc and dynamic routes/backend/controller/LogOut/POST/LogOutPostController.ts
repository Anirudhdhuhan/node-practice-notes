import { Request,Response } from "express";

export default function logOutPostController(req:Request,res:Response){
res.clearCookie("AuthId",{path: "/"})
res.status(200).json({message: "Logged out Successfully"})
}