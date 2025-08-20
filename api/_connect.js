import mongoose from "mongoose";

const MONGO_URI = process.env.MONGODB_URI;
if (!MONGO_URI) {
  throw new Error("MONGODB_URI is not defined in environment variables.");
}

// Use a global cache to reuse Mongoose connection across invocations
if (!globalThis._mongoose) {
  globalThis._mongoose = { conn: null, promise: null };
}

export async function connect() {
  if (globalThis._mongoose.conn) {
    return globalThis._mongoose.conn;
  }
  if (!globalThis._mongoose.promise) {
    globalThis._mongoose.promise = mongoose.connect(MONGO_URI).then((m) => m);
  }
  globalThis._mongoose.conn = await globalThis._mongoose.promise;
  return globalThis._mongoose.conn;
}