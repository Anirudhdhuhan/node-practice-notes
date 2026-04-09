import { Request, Response } from "express";
import { dbClient } from "../../../DB_Connection";

export async function populateUserController(req: Request, res: Response) {
  const id = req.params.id;
  const data = await dbClient.collection("Users").findOne({ Username: id });
  console.log(data,"data")
  res.send(data);
}
