import mongoose from "mongoose";

const MedicalSchema = new mongoose.Schema({
  centerName: String,
  location: String,
  availableMedicines: [String],
  contact: String,
}, { timestamps: true });

export default mongoose.model("Medical", MedicalSchema);
