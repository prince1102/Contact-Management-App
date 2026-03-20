// express ko import kar rahe hain (Node.js framework)
import express from "express";

// userController.js se register aur login functions import kiye
// Ye dono functions actual me database me user create aur login karne ka kaam karte hain
import { register, login } from "../controllers/userController.js";

// Router object create kiya taaki hum alag-alag routes define kar sake
const router = express.Router();

/*
✅ POST /register
- Route: "/register"
- Access: Public (koi bhi user is route ko call kar sakta hai)
- Work: Naya user register karega (name, email, password)
- Controller: register → DB me user save karega aur hashed password store karega
*/
router.post("/register", register);

/*
✅ POST /login
- Route: "/login"
- Access: Public
- Work: Existing user login karega
- Controller: login → user ka email/password check karega aur JWT token generate karega
*/
router.post("/login", login);

// Router ko export kar rahe hain taaki app.js me use ho sake
export default router;
