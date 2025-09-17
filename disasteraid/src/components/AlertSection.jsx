import React, { useState } from "react";

export default function AlertSection() {
  const [alerts, setAlerts] = useState([
    { id: 1, message: "Flood warning in your area" },
    { id: 2, message: "Severe heat alert today" },
    { id: 3, message: "Road closure due to maintenance" },
  ]);

  const dismissAlert = (id) => {
    setAlerts(alerts.filter((alert) => alert.id !== id));
  };

  return (
    <div className="alert-section" style={{ padding: "20px" }}>
      <h1>Alerts</h1>
      {alerts.length === 0 ? (
        <p>No active alerts</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {alerts.map((alert) => (
            <li
              key={alert.id}
              style={{
                marginBottom: "10px",
                padding: "10px",
                background: "#ffe5e5",
                border: "1px solid #ff0000",
                borderRadius: "5px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>{alert.message}</span>
              <button
                onClick={() => dismissAlert(alert.id)}
                style={{
                  background: "#ff0000",
                  color: "#fff",
                  border: "none",
                  padding: "5px 10px",
                  borderRadius: "3px",
                  cursor: "pointer",
                }}
              >
                Dismiss
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
