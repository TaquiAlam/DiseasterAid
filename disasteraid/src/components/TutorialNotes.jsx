import { useEffect, useState } from "react";
import api from "../api";

export default function TutorialNotes() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    api.get("/api/training/resources")
      .then(res => setNotes(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Disaster Safety Tutorial Notes</h1>
      {notes.length === 0 ? (
        <p>No notes available</p>
      ) : (
        notes.map((note, i) => (
          <div key={i} className="p-4 mb-3 bg-white rounded shadow">
            <h2 className="font-semibold">{note.title}</h2>
            <p>{note.content}</p>
          </div>
        ))
      )}
    </div>
  );
}
