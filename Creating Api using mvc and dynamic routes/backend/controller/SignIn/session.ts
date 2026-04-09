import crypto from "crypto";

export const sessionStore: any = {};
const ENCRYPTION_KEY = crypto.randomBytes(32); // 32 bytes for AES-256
const IV_LENGTH = 16;

export function SessionEncrypt(data: any) {
  console.log("inside encryption", data);
  const iv = crypto.randomBytes(IV_LENGTH); // Generate a random IV
  const cipher = crypto.createCipheriv("aes-256-cbc", ENCRYPTION_KEY, iv);
  console.log("cipher", cipher);
  let encrypted = cipher.update(JSON.stringify(data), "utf8", "hex");
  console.log("after encryption", encrypted);
  encrypted += cipher.final("hex");
  return `${iv.toString("hex")}:${encrypted}`; // Combine IV and encrypted data
}

export function SessionDecrypt(encryptedData: any) {
  const [iv, encrypted] = encryptedData.split(":");
  const decipher = crypto.createDecipheriv(
    "aes-256-cbc",
    ENCRYPTION_KEY,
    Buffer.from(iv, "hex")
  );
  let decrypted = decipher.update(encrypted, "hex", "utf8");
  decrypted += decipher.final("utf8");
  return JSON.parse(decrypted);
}

const generateSessionId = () => {
  return crypto.randomBytes(16).toString("hex");
};

export function SessionCreate(userId: string) {
  const sessionId = generateSessionId();
  const sessionData = SessionEncrypt({ userId, createdAt: Date.now() });
  sessionStore[sessionId] = sessionData; // Store encrypted session data
  console.log("session store", sessionStore);
  return sessionId;
}

export function SessionGet(sessionId: string) {
  const encryptedData = sessionStore[sessionId];
  console.log("ecrypted data", encryptedData);

  if (!encryptedData) return null;
  return SessionDecrypt(encryptedData); // Decrypt session data
}

export function SessionDelete(sessionId: string) {  
  delete sessionStore[sessionId];
}
