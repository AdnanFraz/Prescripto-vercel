import { connect } from "../_connect.js";
import { getModels } from "../../lib/models.js";
import { parseBody } from "../_parseBody.js";

export default async function handler(req, res) {
  const id = req.query?.id;
  await connect();
  const { Post } = getModels();

  if (req.method === "GET") {
    const post = await Post.findById(id).populate("author", "name email");
    if (!post) return res.status(404).json({ message: "Not found" });
    return res.json({ post });
  }

  if (req.method === "PUT") {
    const body = await parseBody(req);
    const post = await Post.findByIdAndUpdate(id, body, { new: true });
    return res.json({ post });
  }

  if (req.method === "DELETE") {
    await Post.findByIdAndDelete(id);
    return res.status(204).end();
  }

  return res.status(405).json({ message: "Method not allowed" });
}