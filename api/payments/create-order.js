import Razorpay from "razorpay";
import { parseBody } from "../_parseBody.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ message: "Method not allowed" });
  const body = await parseBody(req);
  const { amount, currency = "INR", receipt } = body;
  if (!amount) return res.status(400).json({ message: "Missing amount" });

  const razor = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
  });

  const options = {
    amount: Math.round(amount * 100),
    currency,
    receipt: receipt || `rcpt_${Date.now()}`
  };

  try {
    const order = await razor.orders.create(options);
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Razorpay error", error: err.message });
  }
}