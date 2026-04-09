import { Request, Response } from "express";
import { dbClient } from "../../../DB_Connection";
import inwardMapper from "./inwardmapper";
import inwardTransMapper from "./inwardTransMapper";
import { serviceInwardInsert } from "../../../Services/Modules/Inward/serviceInwardInsert";
                                                                    
export default async function inwardpostcontroller(
  req: Request,                                               
  res: Response,                                               
) {                                                                                                                
  //@ts-ignore                                        
  const newData = await inwardMapper(req.body, req.user);
  const createdInward = await serviceInwardInsert(newData);
  res.json("data saved");                                             
  //@ts-ignore                                                    
  const inwardTransData = await inwardTransMapper(newData, createdInward, req.user);
  dbClient.collection("Transactions").insertOne(inwardTransData);
}                                                                  
