import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Donations() {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    // Generate random transaction ID
    const token = "TXN" + Math.floor(100000 + Math.random() * 900000);

    // Simple points system: 1 point per 100 rupees
    const points = Math.floor(amount / 100);

    // Save transaction details to pass to next page
    const donationData = { name, amount, token, points, date: new Date().toLocaleString() };
    navigate("/donation-success", { state: donationData });
  }

  return (
    <div className="section">
      <h1>Donations & Resource Tracking</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        /> <br /><br />
        <input
          type="number"
          placeholder="Donation Amount (₹)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        /> <br /><br />
        <button type="submit" className="button">Donate</button>
      </form>
    </div>
  );
}
