import { Request, Response } from "express";
import outwardMapper from "./outwardmapper";
import serviceOutwardInsert from "../../../Services/Modules/Outward/serviceOutwardInsert";
import outwardtransmapper from "./outwardtransmapper";
import { dbClient } from "../../../DB_Connection";

export default async function outwardpostController(
  req: Request,
  res: Response
) 
{
  //@ts-ignore
  const data = await outwardMapper(req.body, req.user);
  console.log("data", data);
  const createdOutward = await serviceOutwardInsert(data);
  //@ts-ignore
  const outwardTransData = await outwardtransmapper(data, createdOutward, req.user);
  if (!outwardTransData) return;
  await dbClient.collection("Transactions").insertOne(outwardTransData);
  res.json({
    success: true,
    message: "data saved",
    data: outwardTransData,
  });
}
