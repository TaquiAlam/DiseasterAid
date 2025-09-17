import React, { useEffect, useState } from "react";
import api from "../api";

function Medical() {
  const [centers, setCenters] = useState([]);

  useEffect(() => {
    api.get("/api/medical") // ✅ Backend endpoint
      .then(res => setCenters(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Medical Assistance</h1>
      {centers.length === 0 ? (
        <p>No medical centers found</p>
      ) : (
        <ul className="space-y-2">
          {centers.map(c => (
            <li key={c._id} className="p-4 bg-white rounded shadow">
              <h2 className="font-semibold">{c.name}</h2>
              <p>Location: {c.location}</p>
              <p className="text-sm text-gray-500">{c.services}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Medical;
