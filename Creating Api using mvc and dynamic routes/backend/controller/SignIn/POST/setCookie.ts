// setCookie.ts
import { Response } from "express";

export default function setCookie(res: Response, sessionId: string) {
  res.cookie("AuthId", sessionId, {
    // maxAge: 900000,
    httpOnly: false,
    signed: true,
    // secure: false,
  });
}
