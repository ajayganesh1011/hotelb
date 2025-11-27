import express from "express";
import { getRooms, updateRoom } from "../controllers/roomController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getRooms);
router.patch("/:id", protect, updateRoom); // admin protected

export default router;
