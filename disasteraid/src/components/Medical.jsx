import { useState } from "react";

export default function Medical() {
  const [need, setNeed] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert(`Your medical request for "${need}" has been submitted!`);
    setNeed("");
  }

  return (
    <div className="section">
      <h1>Medical Assistance</h1>
      <div className="card">
        <h3>Nearest Medication Centers</h3>
        <ul>
          <li>🏥 City Hospital – 2 km away</li>
          <li>🏥 Relief Medical Camp – 5 km away</li>
          <li>🏥 Red Cross Mobile Unit – 7 km away</li>
        </ul>
      </div>

      <div className="card">
        <h3>Request Medical Help</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter required medicine/treatment"
            value={need}
            onChange={(e) => setNeed(e.target.value)}
            required
          />
          <br /><br />
          <button type="submit" className="button">Submit Request</button>
        </form>
      </div>
    </div>
  );
}
