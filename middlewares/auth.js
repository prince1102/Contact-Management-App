// 🔐 JWT (JSON Web Token) library import kar rahe hain
import jwt from "jsonwebtoken";
// 🧍‍♂️ User model import — taaki hum user verify kar sake
import { User } from "../models/User.js";

// 🧠 Middleware function: isAuthenticated
export const isAuthenticated = async (req, res, next) => {
  try {
    // 🪪 Step 1: Header se token nikal rahe hain (custom header "Auth" me bhej rahe hain)
    const token = req.header("Auth");

    // 🛑 Agar token missing hai
    if (!token)
      return res.status(401).json({ message: "Login first", success: false });

    // 🧩 Step 2: Token verify karna
    let decoded;
    try {
      // JWT verify karta hai token ko secret key se (env me rakha hota hai)
      decoded = jwt.verify(token, process.env.JWT);
    } catch (err) {
      // Agar token galat ya expire hai
      return res.status(401).json({ message: "Invalid token", success: false });
    }

    // 🧾 Step 3: Token ke andar se userId nikal ke database me user find karte hain
    //select("-password");Ye line isliye likhi gayi hai taaki user verify ho jaaye,
    // par uska password kabhi frontend ya API response me na bheja jaaye —
    // security ke liye 🔐

    const user = await User.findById(decoded.userId).select("-password");

    // Agar user exist hi nahi karta
    if (!user)
      return res
        .status(401)
        .json({ message: "User not found", success: false });

    // ✅ Step 4: User ko req me attach kar diya
    // Taaki next route me req.user se access kar sake
    req.user = user; // _id, name, email available honge (password exclude hai)

    // 🚀 Step 5: Next middleware ya route handler pe move karna
    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", success: false });
  }
};
