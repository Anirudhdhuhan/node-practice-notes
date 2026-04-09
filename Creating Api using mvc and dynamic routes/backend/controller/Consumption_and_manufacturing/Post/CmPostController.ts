import { Request, Response } from "express";
import cmMapper from "./cmmapper";
import serviceConsManfInsert from "../../../Services/Modules/Cons_Manf/serviceConsManfInsert";
import cmTransmapper from "./cmTransmapper";
import { dbClient } from "../../../DB_Connection";

export default async function cmpostController(req: Request, res: Response) {
  console.log(req.body, "cmpostcontroller");
  const data = await cmMapper(req.body);
  const createdCM = await serviceConsManfInsert(data);
  if(!req.user) return;
  const cmTransData = await cmTransmapper(data, createdCM, req.user);
  if (!cmTransData) return;
  for(let i = 0; i< cmTransData.length ; i++){
    await dbClient.collection("Transactions").insertOne(cmTransData[i]);
  }
  res.json({
    success: true,
    message: "data saved",
    data: cmTransData,
  });
  // cmTransmapper(createdCM);
}
