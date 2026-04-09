import { Request, Response, NextFunction } from "express";
import { SessionGet } from "./SignIn/session";

export default function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.log(req, "req before setting req.user");
  const cookie = req.signedCookies["AuthId"];
  console.log("cookie", cookie);
  const decryptedSession = SessionGet(cookie);

  if (!decryptedSession) {
    console.log("Session failed");
    res.status(401).json({
      success: false,
      message: "Unauthorized!!",
      isAuthorized: false,
    });
  } else {
    console.log("decryption passed");
    console.log(decryptedSession, "decryptedSession");
    //@ts-ignore
    req.user = decryptedSession.userId;
    console.log(req, "req after setting req.user");
    next();
  }
}
