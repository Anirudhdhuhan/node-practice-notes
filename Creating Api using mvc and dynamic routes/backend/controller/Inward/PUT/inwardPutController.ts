import { Request, Response } from "express";
import { ObjectId } from "mongodb";
import SelectOptionType from "../../../Type/SelectOptionType";
import serviceInwardUpdate from "../../../Services/Modules/Inward/serviceInwardUpdate";

type InwardType = {
  Item: SelectOptionType;
  Party: SelectOptionType;
  Quantity: number;
  Cost_Center: SelectOptionType;
  Transaction_Code: string;
  CreatedAt: Date;
  CreatedBy: ObjectId;
  UpdatedAt: Date;
  UpdatedBy: ObjectId;
};

export default async function inwardputcontroller(req: Request, res: Response) {
  const data: InwardType = req.body;
  const id = req.params.id;
  const user= req.user;
  if(!user){ 
    res.json({
      success: false,
      message: "User not found",
    });
    return; }
  const updatedData = await serviceInwardUpdate(data, id, user);

  res.json({
    success: true,
    message: "Updated Successfully",
    data: updatedData,
  });
}
