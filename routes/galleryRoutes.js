import express from "express";
import {
  getGallery,
  addGalleryImage,
  deleteGalleryImage,
} from "../controllers/galleryController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getGallery);
router.post("/", protect, addGalleryImage); // admin only
router.delete("/:id", protect, deleteGalleryImage); // admin only

export default router;
