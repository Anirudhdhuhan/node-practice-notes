import { Request, Response } from "express";
import { dbClient } from "../../../DB_Connection";

export async function userisActiveController(req: Request, res: Response) {
  const data = req.body;

  const updatedData = {
    isActive: data.isActive,
  };
  const id = req.params.id;
  const filter = { Username: id };
  const update = { $set: updatedData };
  console.log("isActive data", data, filter);
  const result = await dbClient
    .collection("Users")
    .updateOne(filter, { $set: { isActive: data.isActive } });
  console.log(result);
  res.send({ message: "data updated", success: true, result: result });
}
