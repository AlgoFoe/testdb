import mongoose, { Mongoose } from "mongoose";

const MONGODB_URL = process.env.MONGO_URI!;
const DB_NAME = process.env.DB_NAME!;

declare global {
  var mongoose: {
    conn: Mongoose | null;
    promise: Promise<Mongoose> | null;
  } | undefined;
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export const connectToDatabase = async (): Promise<Mongoose> => {
  if (cached!.conn) return cached!.conn;

  if (!MONGODB_URL) {
    throw new Error("Missing MONGO_URI environment variable");
  }

  if (!cached!.promise) {
    cached!.promise = mongoose.connect(MONGODB_URL, {
      dbName: DB_NAME,
      bufferCommands: false,
    });
  }

  cached!.conn = await cached!.promise;
  console.log("✅ Connected to MongoDB:", DB_NAME);
  return cached!.conn;
};
