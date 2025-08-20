import { connect } from "../_connect.js";
import { getModels } from "../../lib/models.js";
import bcrypt from "bcryptjs";
import { signToken } from "../../lib/auth.js";
import { parseBody } from "../_parseBody.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ message: "Method not allowed" });
  const body = await parseBody(req);
  const { email, password } = body;

  if (!email || !password) return res.status(400).json({ message: "Missing fields" });

  await connect();
  const { User } = getModels();

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ message: "Invalid credentials" });

  const token = signToken({ sub: user._id, email: user.email });
  res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
}