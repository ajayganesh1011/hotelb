import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getBookings, createBooking } from "../controllers/bookingController.js";

const router = express.Router();

router.get("/", protect, getBookings); // admin or user
router.get("/my", protect, getBookings); // user specific
router.post("/", protect, createBooking);

export default router;
