import React, { useEffect, useState } from "react";
import api from "../api";

function Resources() {
  const [resources, setResources] = useState([]);

  useEffect(() => {
    api.get("/api/resources") // ✅ Backend endpoint
      .then(res => setResources(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Resource Inventory</h1>
      {resources.length === 0 ? (
        <p>No resources available</p>
      ) : (
        <ul className="space-y-2">
          {resources.map(r => (
            <li key={r._id} className="p-4 bg-white rounded shadow">
              <h2 className="font-semibold">{r.item}</h2>
              <p>Quantity: {r.quantity}</p>
              <p className="text-sm text-gray-500">{r.status}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Resources;
