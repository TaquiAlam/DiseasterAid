import mongoose from "mongoose";

const VolunteerSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  skills: [String],
}, { timestamps: true });

export default mongoose.model("Volunteer", VolunteerSchema);
