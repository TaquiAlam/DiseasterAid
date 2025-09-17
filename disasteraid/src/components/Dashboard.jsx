import React from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="dashboard pro-dashboard">

      <div className="card">
        <h3>🚨 Emergency Alerts</h3>
        <p>View latest disaster warnings</p>
        <Link to="/notifications" className="button">View</Link>
      </div>

      <div className="card">
        <h3>👥 Volunteer Management</h3>
        <p>Register, track, and certify volunteers</p>
        <Link to="/volunteers" className="button">View</Link>
      </div>

      <div className="card">
        <h3>📦 Resource Inventory</h3>
        <p>Track NGO resources & supply-demand</p>
        <Link to="/resources" className="button">View</Link>
      </div>

      <div className="card">
        <h3>🏠 Shelter Status</h3>
        <p>Check available shelters & occupancy</p>
        <Link to="/shelters" className="button">View</Link>
      </div>

      <div className="card">
        <h3>📊 Analytics</h3>
        <p>Predictive risk & disaster insights</p>
        <Link to="/analytics" className="button">View</Link>
      </div>

      <div className="card">
        <h3>💊 Medical Assistance</h3>
        <p>Track nearest medication centers and request help</p>
        <Link to="/medical" className="button">View</Link>
      </div>

    </div>
  );
}

export default Dashboard;
