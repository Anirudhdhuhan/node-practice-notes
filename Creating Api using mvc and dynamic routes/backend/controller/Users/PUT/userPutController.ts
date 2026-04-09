import bcrypt from "bcrypt";
import { Request, Response } from "express";
import { dbClient } from "../../../DB_Connection";

export default async function userPutController(req: Request, res: Response) {
  const data = req.body;
  console.log(req.body);
  const salt = await bcrypt.genSalt(10); // 10 = rounds (strength)
  const hashedPassword = await bcrypt.hash(data.Password, salt); // Hash password with salt
  const updatedData = {
    Name: data.Name,
    Email: data.Email,
    Username: data.Username,
    Password: hashedPassword,
    Role: data.Role.value,
  };
  const id = req.params.id;
  const filter = { Username: id };
  const update = { $set: updatedData };
  const result = dbClient.collection("Users").updateOne(filter, update);
  console.log(result);
  res.send({ message: "data updated", success: true, result: result });
}
