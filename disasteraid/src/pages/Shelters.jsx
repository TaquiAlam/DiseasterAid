import React, { useEffect, useState } from "react";
import api from "../api";

function Shelters() {
  const [shelters, setShelters] = useState([]);

  useEffect(() => {
    api.get("/api/shelters") // ✅ Backend endpoint
      .then(res => setShelters(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Shelter Status</h1>
      {shelters.length === 0 ? (
        <p>No shelters available</p>
      ) : (
        <ul className="space-y-2">
          {shelters.map(s => (
            <li key={s._id} className="p-4 bg-white rounded shadow">
              <h2 className="font-semibold">{s.name}</h2>
              <p>Location: {s.location}</p>
              <p className="text-sm text-gray-500">
                Capacity: {s.capacity}, Occupied: {s.occupied}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Shelters;
