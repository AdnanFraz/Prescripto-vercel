import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  passwordHash: { type: String, required: true },
  role: { type: String, default: "user" }
}, { timestamps: true });

const PostSchema = new mongoose.Schema({
  title: String,
  body: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  published: { type: Boolean, default: false },
  attachments: [String]
}, { timestamps: true });

export function getModels() {
  const models = {};
  models.User = mongoose.models?.User || mongoose.model("User", UserSchema);
  models.Post = mongoose.models?.Post || mongoose.model("Post", PostSchema);
  return models;
}