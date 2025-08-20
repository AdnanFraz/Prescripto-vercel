import crypto from "crypto";
import { parseBody } from "../_parseBody.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ message: "Method not allowed" });
  const body = await parseBody(req);
  const folder = body?.folder || "prescripto_uploads";
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  if (!apiKey || !apiSecret || !cloudName) return res.status(500).json({ message: "Cloudinary not configured" });

  const timestamp = Math.floor(Date.now() / 1000);
  const paramsToSign = `folder=${folder}&timestamp=${timestamp}`;
  const signature = crypto.createHash("sha1").update(paramsToSign + apiSecret).digest("hex");

  res.json({
    signature,
    apiKey,
    timestamp,
    folder,
    cloudName
  });
}