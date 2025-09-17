import { useState } from "react";
import api from "../api";

export default function Volunteers() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    skills: "",
    availability: ""
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    api.post("/volunteers/register", form)
      .then(_res => {
        setStatus("✅ Registered successfully! Pending certification.");
        setShowForm(false);
      })
      .catch(err => {
        console.error(err);
        setStatus("❌ Failed to register.");
      });
  };

  return (
    <div className="section">
      <h1>Volunteer Certification Dashboard</h1>
      <p>Register, complete training, and get certified.</p>

      {!showForm ? (
        <button className="button" onClick={() => setShowForm(true)}>
          Register Now
        </button>
      ) : (
        <form className="form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={form.location}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="skills"
            placeholder="Skills (e.g., First Aid, Driving)"
            value={form.skills}
            onChange={handleChange}
          />
          <input
            type="text"
            name="availability"
            placeholder="Availability (Weekdays/Weekends)"
            value={form.availability}
            onChange={handleChange}
          />

          <button className="button" type="submit">Submit</button>
        </form>
      )}

      <br />
      {status && <p>{status}</p>}
      <p>Status: <b>Pending Certification</b></p>
    </div>
  );
}
