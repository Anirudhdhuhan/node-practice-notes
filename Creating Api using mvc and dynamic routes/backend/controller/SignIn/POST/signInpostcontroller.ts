import { Request, Response } from "express";
import { dbClient } from "../../../DB_Connection";
import { SessionCreate } from "../session";
import bcrypt from "bcrypt";

export async function signInPostController(req: Request, res: Response) {
  const { Username, Password } = req.body;
  console.log("sign in data", req.body);

  // Check if username exists
  const found = await dbClient.collection("Users").findOne({ Username });
  console.log("found", found);

  if (!found) {
    return res.status(404).json({
      success: false,
      message: "Username not found",
    });
  }
  const isMatch = await bcrypt.compare(Password, found.Password);
  // Check if password matches
  if (!isMatch) {
    return res.status(401).json({
      success: false,
      message: "Incorrect password",
    });
  }

  if (found.isActive === false) {
    res.json({
      success: false,
      message: "User is disabled",
    });
  }

  // Create session
  const sessionId = SessionCreate(found._id.toString());

  res
    .cookie("AuthId", sessionId, {
      maxAge: 9000000,
      httpOnly: false,
      signed: true,
      // secure: false,
    })
    .json({
      success: true,
      message: "Login Succesful",
      isAuthorized: true,
      data: {
        email: found.Email,
        username: found.UserName,
        name: found.Name,
        Role: found.Role,
      },
    });

  return;
}
