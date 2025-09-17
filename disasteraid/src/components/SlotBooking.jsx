import { useLocation } from "react-router-dom";
import { useState } from "react";
import api from "../api";

export default function SlotBooking() {
  const { state } = useLocation();
  const volunteerId = state?.volunteerId;
  const [slot, setSlot] = useState({ date: "", time: "", place: "" });
  const [message, setMessage] = useState("");

  const handleBook = async () => {
    const res = await api.post("/api/training/book-slot", { volunteerId, slot });
    setMessage(res.data.message);


    const { state } = useLocation();
const volunteerId = state?.volunteerId;

if (!volunteerId) {
  return <p className="text-red-500">Volunteer details missing! Please register again.</p>;
}


  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">Choose Your Slot</h2>
      <input placeholder="Date" onChange={(e) => setSlot({ ...slot, date: e.target.value })} />
      <input placeholder="Time" onChange={(e) => setSlot({ ...slot, time: e.target.value })} />
      <input placeholder="Place" onChange={(e) => setSlot({ ...slot, place: e.target.value })} />
      <button onClick={handleBook} className="button">Book Slot</button>
      {message && <p className="mt-4 text-green-600">{message}</p>}
    </div>
  );
}
