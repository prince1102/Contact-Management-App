// express ko import kar rahe hain (server framework)
import express from "express";

// contactController.js se sab functions import kiye (CRUD operations)
import {
  deleteContactById,
  getAllContact,
  getContactById,
  getContactByUserId,
  getMyContacts,
  newContact,
  updateContactById,
} from "../controllers/contactController.js";

// authentication middleware import kiya
// ye check karega user logged in hai ya nahi
import { isAuthenticated } from "../middlewares/auth.js";

// express ka router object create kiya
const router = express.Router();

/* ----------------------------------------------------------------
   👇👇👇 ROUTES START — ye sab endpoints frontend/backend use karenge
------------------------------------------------------------------ */

/*
✅ POST /new
- Route: "/new"
- Access: Protected (sirf logged-in user)
- Work: Naya contact create karega aur uss user ke under save karega
- Middleware: isAuthenticated → check karega user login hai ya nahi
- Controller: newContact → actual create operation karega
*/
router.post("/new", isAuthenticated, newContact);

/*
✅ GET /me
- Route: "/me"
- Access: Protected (sirf logged-in user)
- Work: Logged-in user ke contacts hi fetch karega
- Middleware: isAuthenticated → user verify karega
- Controller: getMyContacts → uske contacts nikalta hai
*/
router.get("/me", isAuthenticated, getMyContacts);

/*
✅ GET /
- Route: "/"
- Access: Public (koi bhi dekh sakta hai)
- Work: Sab users ke saare contacts fetch karega
- Controller: getAllContact → sab contact return karega
- Optional route hai (agar public access nahi dena to hata sakte ho)
*/
router.get("/", getAllContact);

/*
✅ GET /:id
- Route: "/:id"
- Access: Public
- Work: Kisi ek contact ko id ke basis par fetch karega
- Example: /contacts/65b7a...123
- Controller: getContactById → wo ek specific contact return karega
*/
router.get("/:id", getContactById);

/*
✅ PUT /:id
- Route: "/:id"
- Access: Protected
- Work: Contact update karega id ke basis par
- Middleware: isAuthenticated → pehle user verify hoga
- Controller: updateContactById → contact update karega (ownership bhi check karta hai)
*/
router.put("/:id", isAuthenticated, updateContactById);

/*
✅ DELETE /:id
- Route: "/:id"
- Access: Protected
- Work: Contact delete karega id ke basis par
- Middleware: isAuthenticated → pehle check karega user login hai ya nahi
- Controller: deleteContactById → delete karega (aur ownership check karega)
*/
router.delete("/:id", isAuthenticated, deleteContactById);

/*
✅ GET /userid/:id
- Route: "/userid/:id"
- Access: Public
- Work: Kisi specific user ke saare contacts fetch karega (user id ke base par)
- Example: /contacts/userid/65b7a...321
- Controller: getContactByUserId → us user ke contacts return karega
*/
router.get("/userid/:id", getContactByUserId);

/* ----------------------------------------------------------------
   👆👆👆 ROUTES END
------------------------------------------------------------------ */

// router ko export kar rahe hain taaki app.js me use ho sake
export default router;
