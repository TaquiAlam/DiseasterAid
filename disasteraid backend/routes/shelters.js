import express from "express";
import Shelter from "../models/Shelter.js";
const router = express.Router();

router.get("/", async (req, res) => {
  const shelters = await Shelter.find();
  res.json(shelters);
});

router.post("/", async (req, res) => {
  const shelter = new Shelter(req.body);
  await shelter.save();
  res.json(shelter);
});

export default router;
