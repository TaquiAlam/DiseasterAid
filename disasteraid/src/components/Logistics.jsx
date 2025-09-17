import { useState } from "react";
import api from "../api";
import axios from "axios";

export default function Logistics() {
  const [optimized, setOptimized] = useState([]);

  const fetchRoutes = () => {
    api.get("/logistics")  // proxy ke saath sirf /logistics
      .then(res => {
        console.log("Backend Response:", res.data);
        setOptimized(res.data.safeRoutes);
      })
      .catch(err => console.error("API Error:", err));
  }
  
  
  
  
  
  const api = axios.create({
  baseURL: "http://localhost:5000"
})

;

  return (
    <div className="section">
      <h1>Smart Logistics</h1>
      <p>Suggested safe routes for relief delivery.</p>

      <button className="button" onClick={fetchRoutes}>
        Show Safe Routes
      </button>

      <ul>
        {optimized.map(route => (
          <li key={route.id}>{route.name}</li>
        ))}
      </ul>
    </div>
  );
}
