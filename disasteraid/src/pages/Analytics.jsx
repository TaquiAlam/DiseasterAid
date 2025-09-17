import React, { useEffect, useState } from "react";
import api from "../api";

function Analytics() {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    api.get("/api/analytics") // ✅ Backend endpoint
      .then(res => setStats(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Analytics</h1>
      {stats.length === 0 ? (
        <p>No analytics available</p>
      ) : (
        <ul className="space-y-2">
          {stats.map((stat, idx) => (
            <li key={idx} className="p-4 bg-white rounded shadow">
              <h2 className="font-semibold">{stat.metric}</h2>
              <p>{stat.value}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Analytics;
