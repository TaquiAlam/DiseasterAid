import mongoose from "mongoose";

const ResourceSchema = new mongoose.Schema({
  name: String,
  quantity: Number,
  status: String, // available / requested / dispatched
}, { timestamps: true });

export default mongoose.model("Resource", ResourceSchema);
