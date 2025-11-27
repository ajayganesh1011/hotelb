import Booking from "../models/Booking.js";
import Room from "../models/Room.js";

// Get all bookings (admin) or user bookings
export const getBookings = async (req, res) => {
  try {
    let bookings;
    if (req.user.role === "admin") {
      bookings = await Booking.find().populate("room").populate("user");
    } else {
      bookings = await Booking.find({ user: req.user.id }).populate("room");
    }
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err });
  }
};

// Create booking
export const createBooking = async (req, res) => {
  try {
    const { roomId, checkIn, checkOut } = req.body;
    const booking = await Booking.create({
      room: roomId,
      user: req.user.id,
      checkIn,
      checkOut,
    });
    res.status(201).json({ message: "Booking created", booking });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err });
  }
};
