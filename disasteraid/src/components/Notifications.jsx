import { useState } from "react";
import api from "../api";

export default function Notifications() {
  const [step, setStep] = useState("main");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("");

  const handleEnable = () => {
    setStep("form");
  };

  const handleSend = () => {
    api.post("/notifications/sms", { phone, location })
      .then(res => {
        setStatus(res.data.message);
        setStep("done");
      })
      .catch(err => {
        console.error(err);
        setStatus("Failed to send SMS.");
      });
  };

  return (
    <div className="section">
      <h1>Real-time Disaster Alerts</h1>
      <ul>
        <li>🌪️ Cyclone Warning in Coastal Areas</li>
        <li>🌊 Flood Alert in River Belt</li>
        <li>🔥 Fire Risk in Dry Forest Zone</li>
      </ul>

      {step === "main" && (
        <button className="button" onClick={handleEnable}>
          Enable SMS Alerts
        </button>
      )}

      {step === "form" && (
        <div>
          <h2>Enter Your Details</h2>
          <input
            type="text"
            placeholder="Enter phone number"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            className="input"
          />
          <input
            type="text"
            placeholder="Enter your location"
            value={location}
            onChange={e => setLocation(e.target.value)}
            className="input"
          />
          <button className="button" onClick={handleSend}>
            Send SMS
          </button>
        </div>
      )}

      {step === "done" && <p>{status}</p>}
    </div>
  );
}
