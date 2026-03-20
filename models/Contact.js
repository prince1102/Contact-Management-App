// 🧠 Step 1: Mongoose import kar rahe hain
import mongoose from "mongoose";

// 🧩 Step 2: Contact Schema define kar rahe hain
const contactSchema = new mongoose.Schema({
  // 👇 Contact ka naam (required)
  name: {
    type: String,
    required: true,
  },

  // 👇 Contact ka email (required)
  email: {
    type: String,
    required: true,
  },

  // 👇 Contact ka phone number (required)
  phone: {
    type: String,
    required: true,
  },

  // 👇 Contact ka type — jaise "personal" ya "professional" (required)
  type: {
    type: String,
    required: true,
  },

  // 👇 Contact kab create hua (default current date)
  createdAt: {
    type: Date,
    default: Date.now,
  },

  // 👇 Ye contact kis user ka hai — relation banaya User collection ke sath
  // 'ref: "User"' ka matlab hai ye field ek User document ko refer karegi (Foreign Key jaisa)
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

// 🧱 Step 3: Model banana (mongoose.model se collection ready ho jaayega)
export const Contact = mongoose.model("Contact", contactSchema);

// ⚡ Ab database me 'contacts' collection banega, jisme har document ek contact store karega
// Example: name, email, phone, type, userId
