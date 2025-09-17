import mongoose from "mongoose";

const trainingResourceSchema = new mongoose.Schema({
  title: String,
  type: String, // pdf, video, doc
  link: String,
});

export default mongoose.model("TrainingResource", trainingResourceSchema);
