import { Request, Response } from "express";
import { dbClient } from "../../../DB_Connection";
import signUpMapper from "./signupmapper";

export default async function signUpPostController(
  req: Request,
  res: Response
) {
  type SignUpCredentails = {
    Name: string;
    Email: string;
    Username: string;
    Password: string;
    ReType_Password: string;
    Role: {label:string, value:string};
  };
  const data: SignUpCredentails = req.body;
  const finaldata = await signUpMapper(data);
  console.log("data", finaldata);
  await dbClient.collection("Users").insertOne(finaldata);
  res.json({
    success: true,
    message: "Credentials Set",
    data: finaldata,
  });
}

