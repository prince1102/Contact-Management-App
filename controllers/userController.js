// User model ko import kar rahe hain (MongoDB collection ke structure ke liye)
import { User } from "../models/User.js";

// bcrypt password ko encrypt (hash) karne ke liye use hota hai
import bcrypt from "bcryptjs";

// jwt (JSON Web Token) authentication ke liye use hota hai
import jwt from "jsonwebtoken";

// ================= REGISTER FUNCTION ===================
export const register = async (req, res) => {
  try {
    // Client (frontend) se aaye data ko destructure kar rahe hain
    const { name, email, password } = req.body;

    // Agar koi field missing ho to error return kar do
    if (!name || !email || !password)
      return res
        .status(400) // Bad request
        .json({ message: "All fields are required", success: false });

    // Check kar rahe hain ki user already exist to nahi karta (email ke basis pe)
    const existing = await User.findOne({ email });
    if (existing)
      return res
        .status(409) // Conflict - user already exist
        .json({ message: "User already exists", success: false });

    // Password ko hash (encrypt) kar rahe hain taaki plain text store na ho
    const hash = await bcrypt.hash(password, 10); // 10 is salt rounds

    // Naya user database me create kar rahe hain
    const user = await User.create({ name, email, password: hash });

    // Success response bhej rahe hain frontend ko
    res.status(201).json({
      message: "User created", // Success message
      success: true,
      // User ke basic details bhej rahe hain (password nahi)
      user: { _id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    // Agar koi error aaye to console me print karo aur server error bhejo
    console.error(err);
    res.status(500).json({ message: "Server error", success: false });
  }
};

// ================= LOGIN FUNCTION ===================
export const login = async (req, res) => {
  try {
    // Login ke liye user se email aur password le rahe hain
    const { email, password } = req.body;

    // Agar email ya password missing ho to error bhej do
    if (!email || !password)
      return res
        .status(400)
        .json({ message: "All fields are required", success: false });

    // Database me check kar rahe hain user exist karta hai ya nahi
    const user = await User.findOne({ email });
    if (!user)
      return res
        .status(404)
        .json({ message: "User not exist", success: false });

    // Password verify kar rahe hain (plain password vs hashed password)
    const valid = await bcrypt.compare(password, user.password);
    if (!valid)
      return res
        .status(401) // Unauthorized
        .json({ message: "Invalid password", success: false });

    // JWT Token generate kar rahe hain authentication ke liye
    // process.env.JWT me secret key rakhi hoti hai .env file me
    const token = jwt.sign({ userId: user._id }, process.env.JWT, {
      expiresIn: "1d", // Token 1 din me expire hoga
    });

    // Success response ke sath token aur user details bhej rahe hain
    res.json({
      message: `Welcome ${user.name}`, // Greeting message
      token, // Token frontend ko bheja ja raha hai
      success: true,
      // Password ke bina basic user info bhej rahe hain
      user: { _id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    // Server error handle
    console.error(err);
    res.status(500).json({ message: "Server error", success: false });
  }
};
