import express from "express";
const router = express.Router();

// Dummy human counselor list
const counselors = [
  { id: 1, name: "Dr. Asha Sharma", specialization: "Trauma Counseling", available: true },
  { id: 2, name: "Dr. Rajesh Verma", specialization: "Stress Management", available: true },
  { id: 3, name: "Dr. Neha Kapoor", specialization: "Post-Disaster Support", available: false }
];

// ✅ Get human counselors
router.get("/counselors", (req, res) => {
  res.json({ counselors });
});

// ✅ Simple AI counselor chatbot (dummy reply)
router.post("/ai", (req, res) => {
  const { message } = req.body;

  let reply = "I understand. Please take deep breaths and stay calm.";
  if (message?.toLowerCase().includes("stress")) {
    reply = "Stress is natural after a disaster. Try relaxation exercises and talk to loved ones.";
  } else if (message?.toLowerCase().includes("fear")) {
    reply = "Fear can be overwhelming. You are not alone, stay connected with people around you.";
  }

  res.json({ reply });
});

export default router;
