import React, { useEffect, useState } from "react";
import api from "../api";

function Volunteers() {
  const [volunteers, setVolunteers] = useState([]);

  useEffect(() => {
    api.get("/api/volunteers") // ✅ Backend endpoint
      .then(res => setVolunteers(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Volunteer Management</h1>
      {volunteers.length === 0 ? (
        <p>No volunteers registered</p>
      ) : (
        <ul className="space-y-2">
          {volunteers.map(v => (
            <li key={v._id} className="p-4 bg-white rounded shadow">
              <h2 className="font-semibold">{v.name}</h2>
              <p>{v.contact}</p>
              <p className="text-sm text-gray-500">{v.skills}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Volunteers;
