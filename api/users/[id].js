import { connect } from "../_connect.js";
import { getModels } from "../../lib/models.js";

export default async function handler(req, res) {
  const id = req.query?.id || (req.url && new URL(req.url, `http://${req.headers.host}`).searchParams.get("id"));
  await connect();
  const { User } = getModels();

  if (req.method === "GET") {
    const user = await User.findById(id).select("-passwordHash");
    if (!user) return res.status(404).json({ message: "Not found" });
    return res.json({ user });
  }

  return res.status(405).json({ message: "Method not implemented" });
}