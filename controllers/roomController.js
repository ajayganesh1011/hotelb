import Room from "../models/Room.js";

// Get all rooms
export const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find();
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err });
  }
};

// Update room (activate/deactivate)
export const updateRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ message: "Room not found" });

    room.active = req.body.active;
    await room.save();

    res.json({ message: "Room updated", room });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err });
  }
};
