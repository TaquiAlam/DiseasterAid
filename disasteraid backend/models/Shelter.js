import mongoose from "mongoose";

const ShelterSchema = new mongoose.Schema({
  name: String,
  location: String,
  capacity: Number,
  occupied: Number,
}, { timestamps: true });

export default mongoose.model("Shelter", ShelterSchema);
