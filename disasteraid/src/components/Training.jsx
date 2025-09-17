import { useNavigate } from "react-router-dom";

export default function Training() {
  const navigate = useNavigate();

  return (
    <div className="section">
      <h1>Tutorial Notes & Training</h1>
      <p>Awareness and preparedness resources for communities & volunteers.</p>
      <ul>
        <li>📘 Disaster Preparedness Handbook</li>
        <li>🎥 Volunteer Guidelines Video</li>
        <li>⛑️ First Aid Training Module</li>
      </ul>
      <button className="button" onClick={() => navigate("/TutorialNotes")}>
        Download Resources
      </button>
      <button className="button" onClick={() => navigate("/volunteer-form")}>
        Training
      </button>
    </div>
  );
}
