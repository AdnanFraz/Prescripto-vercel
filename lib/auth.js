import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "change_me";

export function signToken(payload, opts = { expiresIn: "7d" }) {
  return jwt.sign(payload, JWT_SECRET, opts);
}

export function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

export function getTokenFromHeader(req) {
  const auth = req.headers?.authorization || "";
  const parts = auth.split(" ");
  if (parts.length === 2 && parts[0] === "Bearer") return parts[1];
  return null;
}