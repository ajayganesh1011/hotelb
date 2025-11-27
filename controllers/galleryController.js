import Gallery from "../models/Gallery.js";

// Get all gallery images
export const getGallery = async (req, res) => {
  try {
    const gallery = await Gallery.find();
    res.json(gallery);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err });
  }
};

// Add new image
export const addGalleryImage = async (req, res) => {
  try {
    const { url, description } = req.body;
    const image = await Gallery.create({ url, description });
    res.status(201).json({ message: "Image added", image });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err });
  }
};

// Delete image
export const deleteGalleryImage = async (req, res) => {
  try {
    await Gallery.findByIdAndDelete(req.params.id);
    res.json({ message: "Image deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err });
  }
};
