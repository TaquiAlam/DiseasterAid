import express from "express";
const router = express.Router();

// Dummy SMS send function (simulate real SMS)
function sendSMS(to, message) {
  console.log(`📩 SMS sent to ${to}: ${message}`);
  return true;
}

// POST /api/notifications/sms
router.post("/sms", (req, res) => {
  const { phone, location } = req.body;

  if (!phone || !location) {
    return res.status(400).json({ error: "Phone and location are required" });
  }

  // Example disaster alert message
  const alertMessage = `⚠️ Disaster Alert: Stay safe at ${location}. Follow official safety instructions.`;

  // Simulate SMS sending
  const success = sendSMS(phone, alertMessage);

  if (success) {
    res.json({ success: true, message: "SMS sent successfully!" });
  } else {
    res.status(500).json({ success: false, message: "Failed to send SMS" });
  }
});

export default router;
