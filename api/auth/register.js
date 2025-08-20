import { connect } from "../_connect.js";
import { getModels } from "../../lib/models.js";
import bcrypt from "bcryptjs";
import { signToken } from "../../lib/auth.js";
import { parseBody } from "../_parseBody.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ message: "Method not allowed" });

  const body = await parseBody(req);
  const { name, email, password } = body;

  if (!email || !password) return res.status(400).json({ message: "Missing fields" });

  await connect();
  const { User } = getModels();

  const existing = await User.findOne({ email });
  if (existing) return res.status(409).json({ message: "Email already registered" });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash });

  const token = signToken({ sub: user._id, email: user.email });
  res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email } });
}