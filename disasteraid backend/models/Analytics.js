import mongoose from "mongoose";

const AnalyticsSchema = new mongoose.Schema({
  region: String,
  riskLevel: String,
  predictedDisaster: String,
}, { timestamps: true });

export default mongoose.model("Analytics", AnalyticsSchema);
