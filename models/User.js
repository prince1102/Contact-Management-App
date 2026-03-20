// 🧠 Step 1: Mongoose import kar rahe hain (MongoDB se kaam karne ke liye)
import mongoose from "mongoose";

// 🧩 Step 2: User Schema define kar rahe hain
const userSchema = new mongoose.Schema(
  {
    // 👇 'name' field (String type) — required hai
    name: {
      type: String,
      required: true,
    },

    // 👇 'email' field (String type) — required + unique hona chahiye
    email: {
      type: String,
      required: true,
      unique: true,
    },

    // 👇 'password' field (String type) — required hai
    password: {
      type: String,
      required: true,
    },
  },
  {
    // 📅 timestamps: true ka matlab 'createdAt' aur 'updatedAt' fields auto add ho jaayengi
    timestamps: true,
  }
);

// 🧱 Step 3: Model banana (mongoose.model se collection banata hai)
export const User = mongoose.model("User", userSchema);

// ⛳ Ab database me 'users' naam ka collection create ho jaayega automatically
// aur tu isko import karke CRUD operations kar sakta hai, jaise:
// import { User } from './models/User.js'
// User.find(), User.create(), User.updateOne(), etc.
