import mongoose from 'mongoose';
import dotenv from "dotenv";
dotenv.config();
export const connectDB = async (URL) => {
  return mongoose.connect(process.env.URL);
};
