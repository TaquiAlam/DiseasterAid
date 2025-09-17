import React, { useState } from "react";
import api from "../api";

function SOS() {
  const [form, setForm] = useState({ type: "", location: "", description: "" });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await api.post("/api/sos", form);
      alert("SOS alert sent!");
      console.log(res.data);
    } catch (err) {
      console.error(err);
      alert("Error sending SOS");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 max-w-md mx-auto bg-white rounded shadow">
      <h1 className="text-xl font-bold mb-4">Send SOS Alert</h1>
      <input
        type="text"
        name="type"
        placeholder="Disaster Type"
        value={form.type}
        onChange={handleChange}
        className="w-full p-2 border mb-2"
      />
      <input
        type="text"
        name="location"
        placeholder="Location"
        value={form.location}
        onChange={handleChange}
        className="w-full p-2 border mb-2"
      />
      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        className="w-full p-2 border mb-2"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Send Alert
      </button>
    </form>
  );
}

export default SOS;
