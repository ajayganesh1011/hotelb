import Contact from "../models/Contact.js";

// Submit contact message
export const submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const contact = await Contact.create({ name, email, message });
    res.status(201).json({ message: "Message submitted", contact });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err });
  }
};

// Get all messages (admin)
export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err });
  }
};
