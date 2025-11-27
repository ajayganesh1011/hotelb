import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import roomRoutes from "./routes/roomRoutes.js";
import galleryRoutes from "./routes/galleryRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";

import User from "./models/User.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Connect DB
connectDB();

// AUTO CREATE ADMIN
const createAdminUser = async () => {
  try {
    const adminExists = await User.findOne({ email: "admin@gmail.com" });
    if (!adminExists) {
      await User.create({
        name: "Admin",
        email: "admin@gmail.com",
        password: "123",
        role: "admin",
      });
      console.log("✅ Admin user created: admin@gmail.com / 123");
    } else {
      console.log("✔ Admin already exists");
    }
  } catch (err) {
    console.log("❌ Failed to create admin:", err);
  }
};

createAdminUser();

// REGISTER ALL ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/contact", contactRoutes);

// Default
app.get("/", (req, res) => res.send("Raynott Hotels API Running..."));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
