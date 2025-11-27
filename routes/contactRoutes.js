import express from "express";
import { submitContact, getContacts } from "../controllers/contactController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getContacts); // admin only
router.post("/", submitContact); // public form submission

export default router;
