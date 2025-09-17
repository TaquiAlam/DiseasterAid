import express from "express";
import Analytics from "../models/Analytics.js";
const router = express.Router();

router.get("/", async (req, res) => {
  const analytics = await Analytics.find();
  res.json(analytics);
});

router.post("/", async (req, res) => {
  const analytics = new Analytics(req.body);
  await analytics.save();
  res.json(analytics);
});

export default router;
