// Contact model ko import kar rahe hain jisse hum database (MongoDB) ke Contact collection pe kaam kar sakein
import { Contact } from "../models/Contact.js";

// ============================ GET ALL CONTACTS ============================
// Ye function sabhi contacts fetch karta hai (public bhi ho sakta hai)
export const getAllContact = async (req, res) => {
  try {
    // Database se saare contacts nikal rahe hain
    // populate("user", "name email") ka matlab hai -> "user" field ke andar jo reference (ObjectId) hai usse related user ka sirf "name" aur "email" laana
    const userContact = await Contact.find().populate("user", "name email");

    // Agar contact list empty hai ya null hai to 404 error bhej do
    if (!userContact || userContact.length === 0)
      return res
        .status(404)
        .json({ message: "No contacts exist", success: false });

    // Agar contacts mil gaye to unhe response me bhej do
    res.json({ message: "All contacts fetched", userContact, success: true });
  } catch (err) {
    // Agar koi error aata hai to console me print karo
    console.error(err);
    // Aur client ko 500 (Server error) bhejo
    res.status(500).json({ message: "Server error", success: false });
  }
};

// ============================ GET MY CONTACTS ============================
// Ye function sirf logged-in user ke contacts fetch karta hai
export const getMyContacts = async (req, res) => {
  try {
    // req.user._id middleware (auth middleware) se aata hai — ye logged-in user ka ID hota hai
    const userId = req.user._id;

    // Contact collection me search kar rahe hain jahan user field == logged-in userId ho
    const userContact = await Contact.find({ user: userId });

    // Agar user ke koi contacts nahi mile to error bhej do
    if (!userContact || userContact.length === 0)
      return res
        .status(404)
        .json({ message: "No contacts for this user", success: false });

    // Agar contacts mile to response bhej do
    res.json({ message: "User contacts fetched", userContact, success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", success: false });
  }
};

// ============================ CREATE NEW CONTACT ============================
// Ye function ek naya contact add karta hai
export const newContact = async (req, res) => {
  try {
    // Body se user ne jo data bheja usse destructure kar rahe hain
    const { name, email, phone, type } = req.body;

    // Validation: agar koi field missing ho to error bhej do
    if (!name || !email || !phone || !type)
      return res
        .status(400)
        .json({ message: "All fields are required", success: false });

    // Naya contact create kar rahe hain aur user field me current logged-in user ka ID store kar rahe hain
    const saveContact = await Contact.create({
      name, // contact ka naam
      email, // contact ka email
      phone, // contact ka phone number
      type, // contact ka type (e.g. personal / professional)
      user: req.user._id, // jiske account se ye contact belong karta hai
    });

    // Contact successfully create hone ke baad success response bhej do
    res.status(201).json({
      message: "Contact saved successfully...!",
      saveContact,
      success: true,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", success: false });
  }
};

// ============================ UPDATE CONTACT BY ID ============================
// Ye function existing contact ko update karta hai
export const updateContactById = async (req, res) => {
  try {
    // URL ke params se contact id nikal rahe hain (/:id)
    const id = req.params.id;

    // Body se updated values le rahe hain
    const { name, email, phone, type } = req.body;

    // Database me contact ko find kar rahe hain id ke base pe
    const contact = await Contact.findById(id);

    // Agar contact exist nahi karta to 404 bhej do
    if (!contact)
      return res
        .status(404)
        .json({ message: "No Contact exist", success: false });

    // Ownership check — agar current user ne ye contact nahi banaya to wo update nahi kar sakta
    // contact.user (DB me ObjectId) aur req.user._id dono ko string me convert kar ke compare karte hain
    if (contact.user.toString() !== req.user._id.toString())
      return res
        .status(403)
        .json({ message: "Not authorized", success: false });

    // Agar frontend ne koi field update nahi bheji to purani value rehne do
    contact.name = name || contact.name;
    contact.email = email || contact.email;
    contact.phone = phone || contact.phone;
    contact.type = type || contact.type;

    // Contact save kar ke DB me update kar rahe hain
    const updatedContact = await contact.save();

    // Success response bhejo
    res.json({
      message: "Contact updated Successfully...!",
      updatedContact,
      success: true,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", success: false });
  }
};

// ============================ DELETE CONTACT BY ID ============================
// Ye function contact ko delete karta hai id ke base par
export const deleteContactById = async (req, res) => {
  try {
    // URL ke params se id le rahe hain
    const id = req.params.id;

    // Contact ko find kar rahe hain
    const contact = await Contact.findById(id);

    // Agar contact nahi mila to 404 bhej do
    if (!contact)
      return res
        .status(404)
        .json({ message: "No Contact exist", success: false });

    // Ownership check: sirf jis user ne banaya wahi delete kar sakta hai
    if (contact.user.toString() !== req.user._id.toString())
      return res
        .status(403)
        .json({ message: "Not authorized", success: false });

    // Contact ko delete kar rahe hain
    await contact.deleteOne();

    // Success message bhejo
    res.json({ message: "Contact deleted Successfully...!", success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", success: false });
  }
};

// ============================ GET CONTACT BY ID ============================
// Ye function ek single contact ko fetch karta hai id ke base pe
export const getContactById = async (req, res) => {
  try {
    // URL params se id nikal rahe hain
    const id = req.params.id;

    // Contact find kar rahe hain aur uska user ka name & email bhi populate kar rahe hain
    const userContact = await Contact.findById(id).populate(
      "user",
      "name email"
    );

    // Agar contact nahi mila to 404
    if (!userContact)
      return res
        .status(404)
        .json({ message: "No Contact find", success: false });

    // Agar mila to success response bhej do
    res.json({ message: "Contact Fetched", userContact, success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", success: false });
  }
};

// ============================ GET CONTACT BY USER ID (PUBLIC) ============================
// Ye function kisi specific user ke saare contacts fetch karta hai (public route)
export const getContactByUserId = async (req, res) => {
  try {
    // URL params se user id le rahe hain
    const id = req.params.id;

    // Database me search kar rahe hain jahan contact.user == id ho
    const userContact = await Contact.find({ user: id });

    // Agar contacts nahi mile to error bhej do
    if (!userContact || userContact.length === 0)
      return res
        .status(404)
        .json({ message: "No Contact find", success: false });

    // Contacts mil gaye to response bhej do
    res.json({
      message: "User Specific Contact Fetched",
      userContact,
      success: true,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", success: false });
  }
};
