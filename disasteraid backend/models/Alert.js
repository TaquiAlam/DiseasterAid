import mongoose from "mongoose";

const AlertSchema = new mongoose.Schema({
  type: String,
  location: String,
  description: String,
}, { timestamps: true });

export default mongoose.model("Alert", AlertSchema);
