import { Request, Response } from "express";
import { dbClient } from "../../../DB_Connection";

export async function signInGetController(req: Request, res: Response) {
  const userData = await dbClient
    .collection("Users")
    .findOne({ Username: req.body.Username });
  res.json({
    succcess: true,
    message: "",
    data: userData,
  });
}
