import express from "express";
import mongoose from "mongoose";

const router = express.Router();

// Volunteer Schema
const volunteerSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  location: String,
  skills: String,
  availability: String,
  status: { type: String, default: "Pending Certification" }
});

const Volunteer = mongoose.model("Volunteer", volunteerSchema);

// Register a new volunteer
router.post("/register", async (req, res) => {
  try {
    const newVolunteer = new Volunteer(req.body);
    await newVolunteer.save();
    res.json({ success: true, message: "Volunteer registered successfully!" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get all volunteers (for admin view)
router.get("/", async (req, res) => {
  try {
    const volunteers = await Volunteer.find();
    res.json(volunteers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
