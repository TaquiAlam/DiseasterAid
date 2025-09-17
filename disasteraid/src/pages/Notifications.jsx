import React, { useEffect, useState } from "react";
import api from "../api";

function Notifications() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    api.get("/api/sos")
      .then(res => setAlerts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Emergency Alerts</h1>
      {alerts.length === 0 ? (
        <p>No alerts found</p>
      ) : (
        <ul className="space-y-2">
          {alerts.map(alert => (
            <li key={alert._id} className="p-4 bg-white rounded shadow">
              <h2 className="font-semibold">{alert.type}</h2>
              <p>{alert.location}</p>
              <p className="text-sm text-gray-500">{alert.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Notifications;
