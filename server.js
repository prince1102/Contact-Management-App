// 🧠 Step 1: Required imports (modules ko import karna)
import express from "express"; // Express framework (server banane ke liye)
import mongoose from "mongoose"; // MongoDB se connect hone ke liye
import userRouter from "./routes/user.js"; // User-related API routes
import contactRouter from "./routes/contact.js"; // Contact-related API routes
import { config } from "dotenv"; // .env file ke variables load karne ke liye
import path from "path"; // File path handle karne ke liye (OS independent)

// Express app create kar rahe hain
const app = express();

// 🔧 Step 2: Environment variables (.env file load karne ke liye)
config({ path: ".env" }); // .env file ko load karega (example: PORT, MONGO_URI, JWT)

// ⚙️ Step 3: Middlewares (jo request ko process karte hain)
app.use(express.json()); // JSON body ko parse karega (API requests ke liye)
app.use(express.urlencoded({ extended: true }));
// form data ko handle karne ke liye (login/register form ke liye useful)

// 🎨 Step 4: View Engine setup (EJS pages ko render karne ke liye)
app.set("view engine", "ejs");
// batata hai ki hum EJS templating engine use kar rahe hain

app.set("views", path.join(process.cwd(), "views"));
// Express ko batata hai ki 'views' folder kahan hai jahan .ejs files rakhi hain

// 🖼 Step 5: Static files setup (CSS, JS, Images ke liye)
app.use(express.static(path.join(process.cwd(), "public")));
// 'public' folder ke andar ka content browser me directly accessible hoga

// 🚀 Step 6: API Routes (backend logic ke liye)
app.use("/api/user", userRouter); // /api/user se start hone wale route (register/login)
app.use("/api/contact", contactRouter); // /api/contact se start hone wale route (CRUD)

// 🏠 Step 7: Frontend Pages (EJS pages render karne ke liye)
app.get("/", (req, res) => res.render("pages/home"));
// jab user '/' par aayega to 'home.ejs' render hoga

app.get("/register", (req, res) => res.render("pages/register"));
// jab user '/register' par aayega to register page khulega

app.get("/login", (req, res) => res.render("pages/login"));
// jab user '/login' par aayega to login page render hoga

app.get("/contacts", (req, res) => res.render("pages/contacts"));
// jab user '/contacts' par aayega to contacts page khulega (CRUD interface)

// 🧩 Step 8: MongoDB Connection + Server Start
const PORT = process.env.PORT || 5000;
// agar .env me PORT hai to use karega, warna 5000 default hoga

mongoose
  .connect(process.env.MONGO_URI, { dbName: "NodeJs_AUTH_PROJECT" })
  // MongoDB se connect hone ki koshish karega (Database name specify kiya hai)
  .then(() => {
    console.log("✅ MongoDB connected"); // Connection successful
    app.listen(PORT, () =>
      console.log(`⚡ Server running at http://localhost:${PORT}`)
    ); // Server start ho jayega
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));
// agar MongoDB connection me error aaya to console me show karega
