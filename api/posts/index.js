import { connect } from "../_connect.js";
import { getModels } from "../../lib/models.js";
import { parseBody } from "../_parseBody.js";

export default async function handler(req, res) {
  await connect();
  const { Post } = getModels();

  if (req.method === "GET") {
    const posts = await Post.find().populate("author", "name email").sort({ createdAt: -1 });
    return res.json({ posts });
  }

  if (req.method === "POST") {
    const body = await parseBody(req);
    const post = await Post.create(body);
    return res.status(201).json({ post });
  }

  return res.status(405).json({ message: "Method not allowed" });
}