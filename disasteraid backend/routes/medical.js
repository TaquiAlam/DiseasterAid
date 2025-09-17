import express from "express";
import Medical from "../models/Medical.js";
const router = express.Router();

router.get("/", async (req, res) => {
  const medicals = await Medical.find();
  res.json(medicals);
});

router.post("/", async (req, res) => {
  const medical = new Medical(req.body);
  await medical.save();
  res.json(medical);
});

export default router;
